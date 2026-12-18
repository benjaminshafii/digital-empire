import { useEffect, useRef, useState } from 'react';
import type { Viewer } from './portraitScene';

const modes = ['Particles', 'Wireframe', 'Color'] as const;
export type Mode = (typeof modes)[number];

function ModeIcon({ mode }: { mode: Mode }) {
  return (
    <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      {mode === 'Particles' && Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={4 + i % 3 * 5} cy={4 + Math.floor(i / 3) * 5} r="1.16" fill="currentColor" stroke="none" />
      ))}
      {mode === 'Wireframe' && <path d="m9 1.5 6.7 3.8v7.4L9 16.5l-6.7-3.8V5.3L9 1.5ZM2.3 5.3 9 9l6.7-3.7M9 9v7.5" />}
      {mode === 'Color' && <><circle cx="9" cy="9" r="7" /><path d="M9 2v14a7 7 0 0 0 0-14Z" fill="currentColor" /></>}
    </svg>
  );
}

function Reticle() {
  return (
    <svg viewBox="-300 -300 600 600" className="bs-reticle" fill="none" stroke="currentColor" aria-hidden="true">
      <circle r="249" strokeOpacity=".15" />
      <circle r="279" strokeOpacity=".28" pathLength="720" strokeDasharray="1 5" />
      {Array.from({ length: 72 }, (_, i) => (
        <path key={i} transform={`rotate(${5 * i})`} strokeOpacity={i % 9 ? '.31' : '.9'} d={`M0 -255v${i % 9 ? 3 : 11}`} />
      ))}
      <path d="M-256 0h14M242 0h14M0-256v14M0 242v14" strokeWidth="1.5" />
    </svg>
  );
}

export function Portrait() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [mode, setMode] = useState<Mode>('Particles');
  const [status, setStatus] = useState<'loading' | 'ready' | 'static'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const fallback = () => {
      if (!signal.aborted) setStatus('static');
    };
    async function start() {
      const { createPortrait } = await import('./portraitScene');
      if (!canvas.current || signal.aborted) return;
      viewer.current = await createPortrait(canvas.current, signal, fallback);
      if (!signal.aborted) setStatus('ready');
    }
    start().catch(fallback);
    return () => {
      controller.abort();
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, []);

  const ready = status === 'ready';
  return (
    <>
      <div className="bs-stage" data-status={status}>
        <Reticle />
        <img className="bs-poster" alt="" src="/portrait.webp" fetchPriority="high" />
        <canvas
          ref={canvas} tabIndex={ready ? 0 : -1} role="img"
          aria-label={ready ? '3D portrait of Benjamin Shafii. Drag or use the arrow keys to rotate. Click or press Space to scatter the points. Home resets the view.' : 'Portrait of Benjamin Shafii'}
        />
        {ready && (
          <div className="bs-hint" aria-hidden="true">
            <svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor">
              <path d="M1 6h24M6 1 1 6l5 5M20 1l5 5-5 5" />
            </svg>
            Drag to rotate
          </div>
        )}
      </div>
      <div className="bs-controls" role="group" aria-label="Portrait rendering">
        {status === 'static' ? <span>3D portrait / Benjamin Shafii</span> : (
          <>
            {modes.map(option => (
              <button key={option} disabled={!ready} aria-pressed={mode === option} onClick={() => {
                viewer.current?.setMode(option);
                setMode(option);
              }}>
                <ModeIcon mode={option} />{option}
              </button>
            ))}
            <button disabled={!ready} aria-label="Reset rotation" title="Reset rotation" onClick={() => viewer.current?.reset()}>
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
                <path d="M3 3v5h5M3.5 8a6.8 6.8 0 1 1 .7 6" />
              </svg>
            </button>
          </>
        )}
      </div>
    </>
  );
}
