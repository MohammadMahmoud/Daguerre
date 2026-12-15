export type CaptureMode =
  'visible' | 'full' | 'selection' | 'tabs' | 'screen' | 'window' | 'upload';

/** Live capture state shared via chrome.storage.session. `value` is 0..1. */
export interface Progress {
  mode: CaptureMode;
  value: number;
  detail: string;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Shape {
  id: string;
  kind:
    | 'arrow'
    | 'rect'
    | 'ellipse'
    | 'line'
    | 'pen'
    | 'highlight'
    | 'text'
    | 'step'
    | 'blur';
  color: string;
  size: number;
  /** Flat [x, y, x, y, ...] list in original image pixels. */
  pts: number[];
  text?: string;
}

export interface Edits {
  shapes: Shape[];
  crop: Rect | null;
}

export interface Shot {
  id: string;
  createdAt: number;
  updatedAt: number;
  title: string;
  url: string;
  mode: CaptureMode;
  width: number;
  height: number;
  size: number;
  /** Rendered PNG (edits applied). */
  blob: Blob;
  thumb: Blob;
  /** Unedited capture, kept so edits stay re-editable. */
  original?: Blob;
  edits?: Edits;
}

const STORE = 'shots';
let dbPromise: Promise<IDBDatabase> | undefined;

function openDb() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('daguerre', 1);
    req.onupgradeneeded = () =>
      req.result.createObjectStore(STORE, { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function run<T>(
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T> | void,
): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req?.result as T);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () =>
      reject(tx.error ?? new Error('Storage transaction aborted'));
  });
}

interface ThumbCanvas {
  ctx: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;
  toBlob: (type: string, quality?: number) => Promise<Blob>;
}

const BLANK_JPEG_BYTE_LIMIT = 16_384;

function createThumbCanvas(w: number, h: number): ThumbCanvas {
  if (typeof OffscreenCanvas !== 'undefined') {
    const offscreen = new OffscreenCanvas(w, h);
    const ctx = offscreen.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      return {
        ctx,
        toBlob: (type, quality) =>
          offscreen.convertToBlob(
            quality === undefined ? { type } : { type, quality },
          ),
      };
    }
  }
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      return {
        ctx,
        toBlob: (type, quality) =>
          new Promise<Blob>((resolve, reject) =>
            canvas.toBlob(
              (b) =>
                b
                  ? resolve(b)
                  : reject(new Error('Could not encode thumbnail.')),
              type,
              quality,
            ),
          ),
      };
    }
  }
  throw new Error('Canvas context unavailable.');
}

function inspectAlpha(data: Uint8ClampedArray) {
  let hasVisible = false;
  let hasTransparency = false;
  for (let i = 3; i < data.length; i += 4) {
    const a = data[i];
    if (a > 0) hasVisible = true;
    if (a < 255) hasTransparency = true;
    if (hasVisible && hasTransparency) break;
  }
  return { hasVisible, hasTransparency };
}

async function drawViaImageElement(
  source: Blob,
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
): Promise<ThumbCanvas | null> {
  if (
    typeof document === 'undefined' ||
    typeof Image !== 'function' ||
    typeof Image.prototype?.decode !== 'function'
  ) {
    return null;
  }
  const url = URL.createObjectURL(source);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = dstW;
    canvas.height = dstH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, srcW, srcH, 0, 0, dstW, dstH);
    return {
      ctx,
      toBlob: (type, quality) =>
        new Promise<Blob>((resolve, reject) =>
          canvas.toBlob(
            (b) =>
              b ? resolve(b) : reject(new Error('Could not encode thumbnail.')),
            type,
            quality,
          ),
        ),
    };
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Generates a bounded thumbnail blob (PNG when transparent, JPEG otherwise) and reports original dimensions. */
export async function makeThumb(source: Blob) {
  const bmp = await createImageBitmap(source);
  let slice: ImageBitmap | undefined;
  try {
    const width = bmp.width;
    const height = bmp.height;
    const w = Math.max(1, Math.min(480, width));
    const maxH = Math.round(w * 0.625);
    const naturalH = Math.max(1, Math.round((height * w) / width));
    /** Tall full-page shots get a top crop instead of a sliver, clamped to source height. */
    const h = Math.max(1, Math.min(maxH, naturalH));
    const sh =
      naturalH > maxH
        ? Math.max(1, Math.min(height, Math.round((h * width) / w)))
        : height;

    let drawSource: CanvasImageSource = bmp;
    let sourceH = sh;
    if (sh < height && height > 8192) {
      try {
        slice = await createImageBitmap(bmp, 0, 0, width, sh);
        if (slice.height === sh) {
          drawSource = slice;
          sourceH = slice.height;
        }
      } catch {
        /** Fall back to drawing directly from the full bitmap when sub-cropping is unsupported. */
      }
    }

    let surface = createThumbCanvas(w, h);
    surface.ctx.imageSmoothingQuality = 'high';
    surface.ctx.drawImage(drawSource, 0, 0, width, sourceH, 0, 0, w, h);

    let alpha = inspectAlpha(surface.ctx.getImageData(0, 0, w, h).data);
    if (!alpha.hasVisible) {
      const domSurface = await drawViaImageElement(source, width, sh, w, h);
      if (domSurface) {
        const domAlpha = inspectAlpha(
          domSurface.ctx.getImageData(0, 0, w, h).data,
        );
        if (domAlpha.hasVisible) {
          surface = domSurface;
          alpha = domAlpha;
        }
      }
    }

    const usePng = alpha.hasVisible && alpha.hasTransparency;
    return {
      thumb: usePng
        ? await surface.toBlob('image/png')
        : await surface.toBlob('image/jpeg', 0.85),
      width,
      height,
    };
  } finally {
    slice?.close();
    bmp.close();
  }
}

/** Returns true when a stored thumbnail is empty, undecodable, or an opaque pure-black JPEG artifact. */
export async function isBlankThumb(thumb: Blob): Promise<boolean> {
  if (!thumb || thumb.size === 0) return true;
  if (
    (thumb.type && thumb.type !== 'image/jpeg') ||
    thumb.size >= BLANK_JPEG_BYTE_LIMIT
  ) {
    return false;
  }
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(thumb);
  } catch {
    return true;
  }
  try {
    if (bmp.width <= 0 || bmp.height <= 0) return true;
    const sw = Math.max(1, Math.min(32, bmp.width));
    const sh = Math.max(1, Math.min(20, bmp.height));
    const surface = createThumbCanvas(sw, sh);
    surface.ctx.drawImage(bmp, 0, 0, sw, sh);
    const data = surface.ctx.getImageData(0, 0, sw, sh).data;
    if (data.length === 0) return false;
    for (let i = 0; i < data.length; i += 4) {
      if (
        data[i + 3] !== 255 ||
        data[i] > 2 ||
        data[i + 1] > 2 ||
        data[i + 2] > 2
      ) {
        return false;
      }
    }
    return true;
  } finally {
    bmp.close();
  }
}

/** Regenerates and persists a thumbnail from `shot.blob` when the stored thumbnail is blank or corrupted. */
export async function repairThumbIfNeeded(shot: Shot): Promise<Shot | null> {
  if (!(await isBlankThumb(shot.thumb))) return null;
  const { thumb, width, height } = await makeThumb(shot.blob);
  if (shot.thumb.size > 0 && (await isBlankThumb(thumb))) return null;
  const repaired: Shot = { ...shot, thumb, width, height };
  await putShots([repaired]);
  return repaired;
}

export async function addShot(
  blob: Blob,
  meta: Pick<Shot, 'title' | 'url' | 'mode'>,
) {
  const { thumb, width, height } = await makeThumb(blob);
  const now = Date.now();
  const shot: Shot = {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    ...meta,
    width,
    height,
    size: blob.size,
    blob,
    thumb,
  };
  await run('readwrite', (s) => s.put(shot));
  return shot.id;
}

export const getShot = (id: string) =>
  run<Shot | undefined>('readonly', (s) => s.get(id));

export const listShots = async () =>
  (await run<Shot[]>('readonly', (s) => s.getAll())).sort(
    (a, b) => b.createdAt - a.createdAt,
  );

export const putShots = (shots: Shot[]) =>
  run('readwrite', (s) => {
    for (const shot of shots) s.put(shot);
  });

export const deleteShots = (ids: string[]) =>
  run('readwrite', (s) => {
    for (const id of ids) s.delete(id);
  });

export const clearShots = () => run('readwrite', (s) => s.clear());
