import { tracks } from '../data/tracks';
import type { PlayerState } from '../types';

interface TrackInfoProps {
  state: PlayerState;
}

export default function TrackInfo({ state }: TrackInfoProps) {
  const track = tracks[state.currentTrackIndex];
  const thumbUrl = track.coverUrl
    ? track.coverUrl
    : `https://img.youtube.com/vi/${track.videoId}/mqdefault.jpg`;

  return (
    <div className="flex items-center gap-4">
      {/* Album art */}
      <div className="relative w-20 h-20 rounded-lg overflow-hidden shadow-lg shadow-black/40 flex-shrink-0 group">
        <img
          src={thumbUrl}
          alt={`${track.title} cover`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {state.playing && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <Equalizer />
          </div>
        )}
        {state.error && (
          <div className="absolute inset-0 bg-red-900/60 flex items-center justify-center">
            <span className="text-xs text-white font-mono">!</span>
          </div>
        )}
      </div>

      {/* Track metadata */}
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-semibold text-ut-text truncate leading-tight">
          {track.title}
        </h2>
        <p className="text-sm text-ut-text-muted truncate mt-0.5">
          {track.artist}
        </p>
        <p className="text-xs text-ut-text-muted/60 truncate mt-0.5 font-mono">
          {track.album}
        </p>
        {state.error && (
          <p className="text-xs text-ut-danger mt-1 font-mono">
            {state.error}
          </p>
        )}
      </div>
    </div>
  );
}

/* ---- Mini equalizer inside album art ---- */
function Equalizer() {
  const bars = [
    { h: '16px', speed: '0.45s', delay: '0s' },
    { h: '24px', speed: '0.55s', delay: '0.1s' },
    { h: '20px', speed: '0.4s', delay: '0.2s' },
    { h: '28px', speed: '0.5s', delay: '0.05s' },
    { h: '18px', speed: '0.6s', delay: '0.15s' },
  ];

  return (
    <div className="flex items-end gap-[2px] h-7">
      {bars.map((b, i) => (
        <span
          key={i}
          className="eq-bar"
          style={
            {
              '--eq-h': b.h,
              '--eq-speed': b.speed,
              animationDelay: b.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
