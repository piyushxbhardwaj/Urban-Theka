import { tracks } from '../data/tracks';
import type { PlayerState } from '../types';

interface TrackListProps {
  state: PlayerState;
  onSelectTrack: (index: number) => void;
}

export default function TrackList({ state, onSelectTrack }: TrackListProps) {
  return (
    <div className="flex flex-col">
      <h3 className="text-sm font-semibold text-ut-text-muted uppercase tracking-wider px-4 py-3 border-b border-ut-border font-mono">
        Tracklist
      </h3>
      <ul className="flex-1 overflow-y-auto max-h-[360px] divide-y divide-ut-border/50">
        {tracks.map((track, index) => {
          const isActive = state.currentTrackIndex === index;
          return (
            <li key={track.id}>
              <button
                id={`track-${index}`}
                type="button"
                onClick={() => onSelectTrack(index)}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-all duration-200 group hover:bg-ut-surface-2 ${
                  isActive
                    ? 'bg-ut-accent/10 border-l-2 border-ut-accent'
                    : 'border-l-2 border-transparent'
                }`}
              >
                {/* Track number / playing indicator */}
                <span className="w-6 text-center flex-shrink-0">
                  {isActive && state.playing ? (
                    <span className="flex items-end justify-center gap-[1px] h-4">
                      <span
                        className="eq-bar"
                        style={{ '--eq-h': '12px', '--eq-speed': '0.4s' } as React.CSSProperties}
                      />
                      <span
                        className="eq-bar"
                        style={{ '--eq-h': '16px', '--eq-speed': '0.55s', animationDelay: '0.1s' } as React.CSSProperties}
                      />
                      <span
                        className="eq-bar"
                        style={{ '--eq-h': '10px', '--eq-speed': '0.5s', animationDelay: '0.2s' } as React.CSSProperties}
                      />
                    </span>
                  ) : (
                    <span
                      className={`text-xs font-mono ${
                        isActive ? 'text-ut-accent' : 'text-ut-text-muted group-hover:text-ut-text'
                      }`}
                    >
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                  )}
                </span>

                {/* Thumbnail */}
                <img
                  src={track.coverUrl || `https://img.youtube.com/vi/${track.videoId}/default.jpg`}
                  alt=""
                  className="w-10 h-10 rounded object-cover flex-shrink-0 shadow-sm"
                />

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm truncate leading-tight ${
                      isActive ? 'text-ut-accent font-semibold' : 'text-ut-text'
                    }`}
                  >
                    {track.title}
                  </p>
                  <p className="text-xs text-ut-text-muted truncate mt-0.5">
                    {track.artist}
                  </p>
                </div>

                {/* Duration */}
                <span className="text-xs font-mono text-ut-text-muted flex-shrink-0">
                  {track.durationLabel}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
