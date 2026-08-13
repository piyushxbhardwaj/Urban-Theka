import { useMemo, useState } from 'react';
import type { Category, Language, Track } from '../types';
import CassetteArt from './CassetteArt';

type LanguageFilter = 'ALL' | Language;
type CategoryFilter = 'ALL' | Category;

interface TrackListProps {
  tracks: Track[];
  currentTrackId: string | null;
  playing: boolean;
  onSelectTrack: (track: Track) => void;
}

const LANGUAGE_FILTERS: LanguageFilter[] = ['ALL', 'Punjabi', 'Haryanvi'];
const CATEGORY_FILTERS: CategoryFilter[] = [
  'ALL',
  'Punjabi Classics',
  'Punjabi Folk',
  'Punjabi Bhangra',
  'Punjabi Love',
  'Punjabi Party',
  'Punjabi Hip-Hop',
  'Haryanvi Classics',
  'Haryanvi Folk',
  'Haryanvi Dance',
  'Haryanvi Party',
  'Haryanvi Desi',
];

export default function TrackList({ tracks, currentTrackId, playing, onSelectTrack }: TrackListProps) {
  const [query, setQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tracks.filter((track) => {
      if (languageFilter !== 'ALL' && track.language !== languageFilter) return false;
      if (categoryFilter !== 'ALL' && track.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        track.title.toLowerCase().includes(q) ||
        track.artist.toLowerCase().includes(q) ||
        track.category.toLowerCase().includes(q) ||
        track.language.toLowerCase().includes(q)
      );
    });
  }, [tracks, query, languageFilter, categoryFilter]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-ut-border px-3 pb-2 pt-1">
        <input
          id="search-tracks"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs, artists, categories..."
          className="w-full rounded-md border border-ut-border bg-black/50 px-3 py-2 text-sm text-ut-text placeholder:text-ut-text-muted/60 focus:border-ut-gold/60 focus:outline-none"
          aria-label="Search songs, artists, and categories"
        />
        <div className="mt-2 flex gap-1.5">
          {LANGUAGE_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setLanguageFilter(f)}
              className={`rounded-full border px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-all ${
                languageFilter === f
                  ? 'border-ut-gold/70 bg-ut-gold/15 text-ut-gold shadow-[0_0_12px_rgba(232,164,74,0.2)]'
                  : 'border-ut-border bg-black/40 text-ut-text-muted hover:text-ut-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {CATEGORY_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoryFilter(c)}
              className={`rounded-full border px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] transition-all ${
                categoryFilter === c
                  ? 'border-ut-accent/70 bg-ut-accent/15 text-ut-accent shadow-[0_0_12px_rgba(255,107,43,0.2)]'
                  : 'border-ut-border bg-black/40 text-ut-text-muted hover:text-ut-text'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className="flex-1 overflow-y-auto px-2 py-2">
        {filtered.length === 0 && (
          <li className="px-3 py-6 text-center text-xs uppercase tracking-[0.2em] text-ut-text-muted">
            No tracks found
          </li>
        )}

        {filtered.map((track) => {
          const isActive = currentTrackId === track.id;

          return (
            <li key={track.id}>
              <button
                id={`track-${track.id}`}
                type="button"
                onClick={() => onSelectTrack(track)}
                className={`group mb-1 w-full rounded-lg border px-3 py-2 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-ut-gold/60 bg-ut-gold/10 shadow-[0_0_20px_rgba(232,164,74,0.12)]'
                    : 'border-transparent bg-black/25 hover:border-ut-border hover:bg-white/3'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded shadow-md shadow-black/40">
                    {track.artwork ? (
                      <img src={track.artwork} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <CassetteArt category={track.category} label={track.title} size="sm" />
                    )}
                    {isActive && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        {playing ? (
                          <span className="flex h-3.5 items-end gap-[2px]">
                            <span className="eq-bar" style={{ '--eq-h': '10px', '--eq-speed': '0.45s' } as React.CSSProperties} />
                            <span className="eq-bar" style={{ '--eq-h': '13px', '--eq-speed': '0.55s', animationDelay: '0.12s' } as React.CSSProperties} />
                            <span className="eq-bar" style={{ '--eq-h': '9px', '--eq-speed': '0.48s', animationDelay: '0.2s' } as React.CSSProperties} />
                          </span>
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="#ffe6c2">
                            <path d="M8 5v14l11-7L8 5z" />
                          </svg>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-sm leading-tight ${isActive ? 'font-semibold text-ut-gold' : 'text-ut-text'}`}>
                      {track.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-ut-text-muted">
                      {track.artist}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span
                        className={`rounded border px-1 py-px text-[0.52rem] uppercase tracking-[0.14em] ${
                          track.language === 'Punjabi'
                            ? 'border-ut-accent/50 bg-ut-accent/10 text-ut-accent'
                            : 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                        }`}
                      >
                        {track.language}
                      </span>
                      <span className="truncate text-[0.52rem] uppercase tracking-[0.1em] text-ut-text-muted">
                        {track.category}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
