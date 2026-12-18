import { useLayoutEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { EditorialResume } from './EditorialResume';
import { TechnicalResume } from './TechnicalResume';

export type DataModule = typeof import('./data-raw');

export function InlineToggle({ onToggle }: { isTechnical: false; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      title="View in 3D"
      className="inline-flex items-center gap-1 transition-all hover:scale-105 active:scale-95 print:hidden border-b border-dashed border-[#1A2321]/40 text-[#1A2321] hover:border-[#1A2321] pb-0.5"
    >
      <span className="font-medium">dollars</span>
    </button>
  );
}

export default function Resume({ data }: { data: DataModule }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const view = new URLSearchParams(search).get('view');
  const technical = pathname.startsWith('/3d') || view === '3d'
    || (view !== '2d' && 'ethereum' in window && Boolean(window.ethereum));

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [technical]);

  return technical
    ? <TechnicalResume data={data} onToggle={() => navigate('/?view=2d')} />
    : <EditorialResume data={data} onToggle={() => navigate('/3d')} />;
}
