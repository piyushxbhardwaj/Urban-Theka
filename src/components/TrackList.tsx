import type { CSSProperties } from 'react';
import type { PlayerState, Track } from '../types';

interface TrackListProps {
  tracks: Track[];
  state: PlayerState;
  onSelectTrack: (index: number) => void | Promise<void>;
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export default function TrackList({ tracks, state, onSelectTrack }: TrackListProps) {
  return (
    <div className="flex h-full flex-col">
      <ul className="flex-1 overflow-y-auto px-2 py-2">
        {tracks.map((track, index) => {
          const isActive = state.currentTrackIndex === index;

          return (
            <li key={`${track.id}-${index}`}>
              <button
                id={`track-${index}`}
                type="button"
                onClick={() => {
                  void onSelectTrack(index);
                }}
                className={`group mb-1 w-full rounded-lg border px-3 py-2 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-ut-accent/60 bg-ut-accent/12 shadow-[0_0_20px_rgba(255,107,43,0.15)]'
                    : 'border-transparent bg-black/25 hover:border-ut-border hover:bg-white/3'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 shrink-0 text-center">
                    {isActive && state.playing ? (
                      <span className="flex h-4 items-end justify-center gap-[2px]">
                        <span
                          className="eq-bar"
                          style={{ '--eq-h': '11px', '--eq-speed': '0.45s' } as CSSProperties}
                        />
                        <span
                          className="eq-bar"
                          style={
                            {
                              '--eq-h': '15px',
                              '--eq-speed': '0.55s',
                              animationDelay: '0.12s',
                            } as CSSProperties
                          }
                        />
                        <span
                          className="eq-bar"
                          style={
                            {
                              '--eq-h': '10px',
                              '--eq-speed': '0.48s',
                              animationDelay: '0.2s',
                            } as CSSProperties
                          }
                        />
                      </span>
                    ) : (
                      <span
                        className={`text-[0.64rem] font-semibold tracking-[0.16em] ${
                          isActive
                            ? 'text-ut-accent'
                            : 'text-ut-text-muted group-hover:text-ut-text'
                        }`}
                      >
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                    )}
                  </span>

                  {track.artwork ? (
                    <img
                      src={track.artwork}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded object-cover shadow-md shadow-black/40"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-black/45 text-[0.58rem] uppercase tracking-[0.15em] text-ut-text-muted">
                      No Art
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-sm leading-tight ${
                        isActive ? 'font-semibold text-ut-accent' : 'text-ut-text'
                      }`}
                    >
                      {track.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-ut-text-muted">
                      {track.artist}
                    </p>
                    {isActive && (
                      <p className="text-[0.58rem] uppercase tracking-[0.14em] text-ut-accent/90">
                        NOW PLAYING
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 text-[0.62rem] uppercase tracking-[0.12em] text-ut-text-muted">
                    {formatDuration(track.durationMs)}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
