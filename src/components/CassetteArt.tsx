import type { Category } from '../types';

const CATEGORY_HUE: Record<Category, string> = {
  'Punjabi Classics': '#c46a2e',
  'Punjabi Folk': '#8a7a3a',
  'Punjabi Bhangra': '#b3561f',
  'Punjabi Love': '#a34a5a',
  'Punjabi Party': '#d4471f',
  'Punjabi Hip-Hop': '#5c3d22',
  'Haryanvi Classics': '#9a6a2c',
  'Haryanvi Folk': '#7a6a2a',
  'Haryanvi Dance': '#c05a28',
  'Haryanvi Party': '#b54a1c',
  'Haryanvi Desi': '#6a4a26',
};

interface CassetteArtProps {
  category: Category;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

function initials(label: string): string {
  const words = label.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function CassetteArt({ category, label, size = 'md' }: CassetteArtProps) {
  const hue = CATEGORY_HUE[category];
  const pad = size === 'sm' ? 'p-1' : size === 'lg' ? 'p-1.5' : 'p-1.5';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
      style={{
        background: `linear-gradient(160deg, ${hue} 0%, #1c120a 85%)`,
      }}
    >
      <div className="absolute inset-0 opacity-40" style={{ background: 'repeating-linear-gradient(to bottom, transparent 0 2px, rgba(0,0,0,0.28) 2px 3px)' }} />
      <span className="relative z-10 text-[0.5rem] font-bold uppercase tracking-[0.18em] text-[#ffe6c2]">
        PANCHAYAT
      </span>
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="flex h-[38%] min-h-4 w-full items-center justify-center rounded-[3px] border border-black/50 bg-[#17110b]/85 shadow-inner">
          <span
            className="text-[0.6rem] font-bold uppercase tracking-[0.12em]"
            style={{ color: '#ffe6c2' }}
          >
            {initials(label)}
          </span>
        </div>
        <div className="mt-1 h-2 w-16 rounded-sm border border-black/40 bg-black/40" />
      </div>
      <span className="relative z-10 text-[0.45rem] uppercase tracking-[0.1em] text-[#ffd9a0]/80">
        VOL&nbsp;1&nbsp;•&nbsp;{category}
      </span>
    </div>
  );
}
