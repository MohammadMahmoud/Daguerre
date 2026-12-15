import { useId, useMemo } from 'react';
import type { Shot } from '../lib/Db';
import type { Action } from '../platform/Desktop';
import { Icon, MODE_LABEL, useThumbUrls, type IconName } from '../Ui';
import { formatShortcut, type Shortcuts } from './Shortcuts';

const MODES: {
  action: Action;
  label: string;
  description: string;
  waylandDescription: string;
  icon: IconName;
}[] = [
  {
    action: 'selection',
    label: 'Select area',
    description: 'Drag across any part of the screen.',
    waylandDescription: 'Desktop screenshot picker.',
    icon: 'selection',
  },
  {
    action: 'window',
    label: 'Window',
    description: 'Click a window to capture just that window.',
    waylandDescription: 'Not available in Wayland sessions.',
    icon: 'window',
  },
  {
    action: 'screen',
    label: 'Screen',
    description: 'The whole display under the pointer.',
    waylandDescription: 'The whole desktop.',
    icon: 'visible',
  },
];
const DELAYS = [0, 3, 5, 10];
const RECENT = 8;

const when = (ts: number) =>
  new Date(ts).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export function CapturePage({
  shortcuts,
  mac,
  wayland,
  delay,
  onDelay,
  onCapture,
  shots,
  onOpen,
  onCopy,
  onViewAll,
  previewMode,
}: {
  shortcuts: Shortcuts;
  mac: boolean;
  wayland: boolean;
  delay: number;
  onDelay: (seconds: number) => void;
  onCapture: (action: Action, delay: number) => void;
  shots: Shot[];
  onOpen: (id: string) => void;
  onCopy: (shot: Shot) => void;
  onViewAll: () => void;
  previewMode?: Action;
}) {
  const id = useId();
  const recent = useMemo(() => shots.slice(0, RECENT), [shots]);
  const [thumbs, recoverThumb] = useThumbUrls(recent);

  const kbd = (action: Action) =>
    !wayland && shortcuts[action] ? (
      <kbd>{formatShortcut(shortcuts[action], mac)}</kbd>
    ) : (
      <span className='meta'>
        {wayland ? 'Desktop settings' : 'No shortcut'}
      </span>
    );

  return (
    <div className='page'>
      <header className='page-head' data-tauri-drag-region>
        <div className='page-head-title'>
          <h1>Capture</h1>
          <p>Screenshots open in the editor and are kept in History.</p>
        </div>
        <div className='delay-field'>
          <span className='field-label' id={`${id}-delay-label`}>
            <Icon name='timer' size={15} />
            Delay
          </span>
          <div
            className='segmented'
            role='radiogroup'
            aria-labelledby={`${id}-delay-label`}
            aria-describedby={`${id}-delay-hint`}
          >
            {DELAYS.map((d) => (
              <button
                key={d}
                role='radio'
                aria-checked={delay === d}
                onClick={() => onDelay(d)}
              >
                {d ? `${d}s` : 'Off'}
              </button>
            ))}
          </div>
          <p className='field-hint' id={`${id}-delay-hint`}>
            For these buttons, so you can open menus first.
          </p>
        </div>
      </header>

      <div className='mode-grid' data-tour='capture-controls'>
        {MODES.map((m) => (
          <button
            key={m.action}
            type='button'
            className='mode-card'
            data-tour={`capture-${m.action}`}
            aria-pressed={previewMode ? previewMode === m.action : undefined}
            disabled={wayland && m.action === 'window'}
            aria-disabled={
              wayland && m.action === 'window' ? 'true' : undefined
            }
            title={
              wayland && m.action === 'window'
                ? 'Window picking requires X11.'
                : undefined
            }
            onClick={() => onCapture(m.action, delay)}
          >
            <span className='mode-icon'>
              <Icon name={m.icon} size={22} />
            </span>
            <span className='mode-label'>{m.label}</span>
            <span className='mode-desc'>
              {wayland ? m.waylandDescription : m.description}
            </span>
            <span className='mode-key'>
              {wayland && m.action === 'window'
                ? 'Requires X11'
                : kbd(m.action)}
            </span>
          </button>
        ))}
      </div>

      <button
        className='quick-action'
        data-tour='capture-copy-selection'
        aria-pressed={
          previewMode ? previewMode === 'copy-selection' : undefined
        }
        onClick={() => onCapture('copy-selection', delay)}
      >
        <span className='mode-icon'>
          <Icon name='copy' size={20} />
        </span>
        <span className='quick-text'>
          <span className='mode-label'>Copy selected area</span>
          <span className='mode-desc'>
            Straight to the clipboard, without the editor. Also kept in History.
          </span>
        </span>
        {kbd('copy-selection')}
      </button>

      <section aria-labelledby={`${id}-recent-title`}>
        <div className='section-head'>
          <h2 id={`${id}-recent-title`}>Recent</h2>
          {shots.length > 0 && (
            <button className='link' onClick={onViewAll}>
              View all {shots.length}
            </button>
          )}
        </div>
        {recent.length === 0 ? (
          <div className='recent-empty'>
            <Icon name='image' size={22} />
            <p>Your screenshots will appear here.</p>
          </div>
        ) : (
          <ul className='recent-shots'>
            {recent.map((s) => (
              <li key={s.id} className='shot'>
                <button
                  className='shot-open'
                  onClick={() => onOpen(s.id)}
                  aria-label={`Edit ${s.title}`}
                >
                  {thumbs.get(s.id) && (
                    <img
                      src={thumbs.get(s.id)}
                      alt=''
                      decoding='async'
                      onError={() => recoverThumb(s)}
                    />
                  )}
                </button>
                <div className='shot-meta'>
                  <span className='shot-title truncate' title={s.title}>
                    {s.title}
                  </span>
                  <span className='meta'>
                    {MODE_LABEL[s.mode]} · {when(s.createdAt)}
                  </span>
                </div>
                <button
                  className='icon-btn sm shot-copy'
                  onClick={() => onCopy(s)}
                  aria-label={`Copy ${s.title}`}
                  title='Copy image'
                >
                  <Icon name='copy' size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
