import type { TECHNICAL_WORK } from './data-raw';

type Project = (typeof TECHNICAL_WORK)[number]['id'];

// Each drawing is assembled from planes in the same isometric projection.
function Drawing({ id }: { id: Project }) {
  switch (id) {
    case 'openwork':
      return (
        <g transform="matrix(.87 -.5 0 1 0 0)">
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={-45 + i * 2.6} y={-53 + i * 2.6} width="68" height="84" rx="14" />
          ))}
          <g className="bs-plane">
            <rect x="-11" y="-18" width="42" height="56" rx="9" />
            <path d="M-11 8h42" />
          </g>
        </g>
      );
    case '0finance':
      return (
        <g transform="rotate(-22)">
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx={i * 1.75 - 10} rx="36" ry="52" />
          ))}
          <g className="bs-plane">
            <ellipse cx="9.25" rx="30" ry="44" strokeDasharray="2 3" />
            <ellipse cx="9.25" rx="14" ry="24" strokeWidth="4" />
          </g>
        </g>
      );
    case 'notecompanion':
      return (
        <g transform="matrix(.87 .5 -.87 .5 0 0)">
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x={-20 - i * 6} y={-24 - i * 6} width="64" height="72" rx="3" />
          ))}
          <g className="bs-plane">
            <path d="M-32-34h17m-17 13H8m-40 10H8m-40 10H8M-32 9h24" />
          </g>
        </g>
      );
    case 'gnosis':
      return (
        <g transform="matrix(.9 -.46 0 1 0 0)">
          <rect x="-54" y="-37" width="102" height="65" rx="7" />
          <rect x="-51" y="-34" width="102" height="65" rx="7" />
          <rect x="-48" y="-31" width="102" height="65" rx="7" />
          <g className="bs-plane">
            <rect x="-36" y="-13" width="18" height="14" rx="3" />
            <path d="M-30-13V1m6-14V1m-12-7h6m6 0h6m-18 20h54M-36 21h28" />
            <path d="M31-17q4 5 0 10m5-13q7 8 0 16m5-19q10 11 0 22" />
          </g>
        </g>
      );
    case 'request':
      return (
        <>
          <path d="M-40 20V-8L0-31 40-8V20L0 43Z" fill="none" strokeDasharray="3 4" />
          {['0 -31', '-36 11', '36 11', '0 33'].map(offset => (
            <g key={offset} transform={`translate(${offset})`}>
              <path d="m0-23 20 11.5v23L0 23l-20-11.5v-23Z" />
              <path className="bs-plane" d="M-20-11.5 0 0l20-11.5M0 0v23" fill="none" />
            </g>
          ))}
        </>
      );
  }
}

export function Blueprint({ id }: { id: Project }) {
  return (
    <svg className="bs-blueprint" viewBox="-68 -68 136 136" fill="var(--paper)" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
      <Drawing id={id} />
    </svg>
  );
}
