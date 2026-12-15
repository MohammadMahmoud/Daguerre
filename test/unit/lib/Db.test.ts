import { beforeEach, expect, test, vi } from 'vitest';
import {
  addShot,
  clearShots,
  deleteShots,
  getShot,
  isBlankThumb,
  listShots,
  makeThumb,
  putShots,
  repairThumbIfNeeded,
} from '../../../src/lib/Db';
import { imageBlob } from '../../Setup';

beforeEach(() => clearShots());

test('makeThumb keeps the top of tall captures and never upscales', async () => {
  const tall = await makeThumb(imageBlob(1000, 5000));
  expect([tall.width, tall.height]).toEqual([1000, 5000]);
  expect(await createImageBitmap(tall.thumb)).toMatchObject({
    width: 480,
    height: 300,
  });
  const small = await makeThumb(imageBlob(200, 50));
  expect(await createImageBitmap(small.thumb)).toMatchObject({
    width: 200,
    height: 50,
  });
});

test('addShot stores the capture with metadata and a thumbnail', async () => {
  const blob = imageBlob(640, 480);
  const id = await addShot(blob, {
    title: 'Docs',
    url: 'https://a.dev',
    mode: 'visible',
  });
  const shot = await getShot(id);
  expect(shot).toMatchObject({
    id,
    title: 'Docs',
    url: 'https://a.dev',
    mode: 'visible',
    width: 640,
    height: 480,
    size: blob.size,
  });
  expect(shot?.thumb).toBeInstanceOf(Blob);
  expect(await getShot('missing')).toBeUndefined();
});

test('list, update, delete and clear', async () => {
  const a = await addShot(imageBlob(10, 10), {
    title: 'A',
    url: '',
    mode: 'full',
  });
  const b = await addShot(imageBlob(10, 10), {
    title: 'B',
    url: '',
    mode: 'tabs',
  });
  const shotA = (await getShot(a))!;
  await putShots([
    { ...shotA, createdAt: shotA.createdAt + 10_000, title: 'A2' },
  ]);
  expect((await listShots()).map((s) => s.title)).toEqual(['A2', 'B']);
  await deleteShots([a]);
  expect((await listShots()).map((s) => s.id)).toEqual([b]);
  await clearShots();
  expect(await listShots()).toEqual([]);
});

test('handles openDb error', async () => {
  vi.resetModules();
  const openSpy = vi.spyOn(indexedDB, 'open').mockImplementationOnce(() => {
    const req = {} as any;
    setTimeout(() => {
      req.error = new Error('IndexedDB open failure');
      req.onerror?.();
    }, 0);
    return req;
  });
  const { getShot: freshGetShot } = await import('../../../src/lib/Db');
  await expect(freshGetShot('id')).rejects.toThrow('IndexedDB open failure');
  openSpy.mockRestore();
});

test('handles transaction onabort and onerror in run', async () => {
  vi.resetModules();
  const mockTx = {
    objectStore: vi.fn(() => ({
      get: vi.fn(),
    })),
    oncomplete: null as any,
    onerror: null as any,
    onabort: null as any,
    error: new Error('Transaction aborted by user'),
  };
  const mockDb = {
    transaction: vi.fn(() => {
      setTimeout(() => mockTx.onabort?.(), 0);
      return mockTx;
    }),
  };
  vi.spyOn(indexedDB, 'open').mockImplementationOnce(() => {
    const req = {} as any;
    setTimeout(() => {
      req.result = mockDb;
      req.onsuccess?.();
    }, 0);
    return req;
  });
  const { getShot: abortGetShot } = await import('../../../src/lib/Db');
  await expect(abortGetShot('id')).rejects.toThrow(
    'Transaction aborted by user',
  );

  vi.resetModules();
  const mockTxError = {
    objectStore: vi.fn(() => ({
      get: vi.fn(),
    })),
    oncomplete: null as any,
    onerror: null as any,
    onabort: null as any,
    error: new Error('Database transaction failed'),
  };
  const mockDbError = {
    transaction: vi.fn(() => {
      setTimeout(() => mockTxError.onerror?.(), 0);
      return mockTxError;
    }),
  };
  vi.spyOn(indexedDB, 'open').mockImplementationOnce(() => {
    const req = {} as any;
    setTimeout(() => {
      req.result = mockDbError;
      req.onsuccess?.();
    }, 0);
    return req;
  });
  const { getShot: errorGetShot } = await import('../../../src/lib/Db');
  await expect(errorGetShot('id')).rejects.toThrow(
    'Database transaction failed',
  );
});

test('makeThumb clamps source height to bitmap bounds when aspect ratio rounds up', async () => {
  const drawSpy = vi.spyOn(CanvasRenderingContext2D.prototype, 'drawImage');
  await makeThumb(imageBlob(700, 351));
  expect(drawSpy).toHaveBeenCalled();
  const call = drawSpy.mock.calls.at(-1)!;
  expect(Number(call[4])).toBeLessThanOrEqual(351);
  expect(Number(call[4])).toBe(351);
});

test('makeThumb pre-crops tall captures above 8192px and falls back if sub-crop throws', async () => {
  const realCreateBitmap = globalThis.createImageBitmap;
  const drawSpy = vi.spyOn(CanvasRenderingContext2D.prototype, 'drawImage');
  const tall = imageBlob(1000, 20000);

  vi.stubGlobal(
    'createImageBitmap',
    vi.fn(
      async (
        src: any,
        _sx?: number,
        _sy?: number,
        sw?: number,
        sh?: number,
      ) => {
        if (typeof sw === 'number' && typeof sh === 'number') {
          return realCreateBitmap({ width: sw, height: sh } as ImageBitmap);
        }
        return realCreateBitmap(src);
      },
    ),
  );
  try {
    const cropped = await makeThumb(tall);
    expect([cropped.width, cropped.height]).toEqual([1000, 20000]);
    expect(Number(drawSpy.mock.calls.at(-1)![4])).toBe(625);

    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async (src: any, _sx?: number, _sy?: number, sw?: number) => {
        if (typeof sw === 'number') throw new Error('Sub-crop unsupported');
        return realCreateBitmap(src);
      }),
    );
    const fallback = await makeThumb(tall);
    expect([fallback.width, fallback.height]).toEqual([1000, 20000]);
  } finally {
    vi.unstubAllGlobals();
  }
});

test('makeThumb encodes transparent pixels as PNG, opaque as JPEG, and falls back to DOM canvas and Image.decode', async () => {
  const pixels = new Uint8ClampedArray(480 * 300 * 4);
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i] = 120;
    pixels[i + 1] = 140;
    pixels[i + 2] = 160;
    pixels[i + 3] = i === 0 ? 128 : 255;
  }
  const getImageDataSpy = vi
    .spyOn(CanvasRenderingContext2D.prototype, 'getImageData')
    .mockImplementation(
      (_x, _y, w, h) => ({ data: pixels.subarray(0, w * h * 4) }) as ImageData,
    );

  const transparentThumb = await makeThumb(imageBlob(960, 600));
  expect(transparentThumb.thumb.type).toBe('image/png');

  pixels[3] = 255;
  const realOffscreen = globalThis.OffscreenCanvas;
  vi.stubGlobal('OffscreenCanvas', undefined);
  try {
    const domFallbackThumb = await makeThumb(imageBlob(960, 600));
    expect(domFallbackThumb.thumb.type).toBe('image/jpeg');
  } finally {
    vi.stubGlobal('OffscreenCanvas', realOffscreen);
  }

  getImageDataSpy.mockRestore();

  const blankPixels = new Uint8ClampedArray(480 * 300 * 4);
  const opaquePixels = new Uint8ClampedArray(480 * 300 * 4);
  for (let i = 0; i < opaquePixels.length; i += 4) {
    opaquePixels[i] = 200;
    opaquePixels[i + 1] = 200;
    opaquePixels[i + 2] = 200;
    opaquePixels[i + 3] = 255;
  }
  let calls = 0;
  vi.spyOn(
    CanvasRenderingContext2D.prototype,
    'getImageData',
  ).mockImplementation((_x, _y, w, h) => {
    calls += 1;
    return {
      data: (calls === 1 ? blankPixels : opaquePixels).subarray(0, w * h * 4),
    } as ImageData;
  });

  const originalDecode = Object.getOwnPropertyDescriptor(
    Image.prototype,
    'decode',
  );
  Object.defineProperty(Image.prototype, 'decode', {
    configurable: true,
    value: vi.fn(async () => undefined),
  });
  try {
    const recovered = await makeThumb(imageBlob(960, 600));
    expect(recovered.thumb.type).toBe('image/jpeg');
    expect(calls).toBe(2);
  } finally {
    if (originalDecode) {
      Object.defineProperty(Image.prototype, 'decode', originalDecode);
    } else {
      delete (Image.prototype as any).decode;
    }
  }
});

test('isBlankThumb and repairThumbIfNeeded heal empty, undecodable, and black JPEGs without false positives', async () => {
  expect(await isBlankThumb(new Blob([], { type: 'image/jpeg' }))).toBe(true);

  const createSpy = vi.spyOn(globalThis, 'createImageBitmap');
  const bigHealthy = new Blob([new Uint8Array(17_000)], { type: 'image/jpeg' });
  expect(await isBlankThumb(bigHealthy)).toBe(false);
  expect(createSpy).not.toHaveBeenCalled();

  const realCreateBitmap = globalThis.createImageBitmap;
  vi.stubGlobal(
    'createImageBitmap',
    vi.fn(async () => {
      throw new Error('corrupt');
    }),
  );
  try {
    expect(await isBlankThumb(new Blob(['bad'], { type: 'image/jpeg' }))).toBe(
      true,
    );
  } finally {
    vi.stubGlobal('createImageBitmap', realCreateBitmap);
  }

  const blackThumb = new Blob(['black-jpeg'], { type: 'image/jpeg' });
  const healthyBlob = imageBlob(960, 600);
  const blackPixels = new Uint8ClampedArray(32 * 20 * 4);
  for (let i = 0; i < blackPixels.length; i += 4) {
    blackPixels[i] = 1;
    blackPixels[i + 1] = 0;
    blackPixels[i + 2] = 2;
    blackPixels[i + 3] = 255;
  }
  const whitePixels = new Uint8ClampedArray(480 * 300 * 4);
  for (let i = 0; i < whitePixels.length; i += 4) {
    whitePixels[i] = 240;
    whitePixels[i + 1] = 240;
    whitePixels[i + 2] = 240;
    whitePixels[i + 3] = 255;
  }

  const id = await addShot(healthyBlob, {
    title: 'Black thumb shot',
    url: 'https://example.com',
    mode: 'visible',
  });
  const stored = (await getShot(id))!;
  await putShots([{ ...stored, thumb: blackThumb }]);

  let sampleCall = 0;
  vi.spyOn(
    CanvasRenderingContext2D.prototype,
    'getImageData',
  ).mockImplementation((_x, _y, w, h) => {
    sampleCall += 1;
    const buf = sampleCall === 1 ? blackPixels : whitePixels;
    return { data: buf.subarray(0, w * h * 4) } as ImageData;
  });

  const repaired = await repairThumbIfNeeded((await getShot(id))!);
  expect(repaired).not.toBeNull();
  expect(repaired!.thumb).not.toBe(blackThumb);
  expect((await getShot(id))!.thumb.size).toBe(repaired!.thumb.size);

  vi.spyOn(
    CanvasRenderingContext2D.prototype,
    'getImageData',
  ).mockImplementation(
    (_x, _y, w, h) =>
      ({ data: blackPixels.subarray(0, w * h * 4) }) as ImageData,
  );
  await putShots([{ ...(await getShot(id))!, thumb: blackThumb }]);
  const genuinelyBlack = await repairThumbIfNeeded((await getShot(id))!);
  expect(genuinelyBlack).toBeNull();
});
