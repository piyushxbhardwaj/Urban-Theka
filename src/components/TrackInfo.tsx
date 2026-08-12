import type { CSSProperties } from 'react';
import type { PlayerState, Track } from '../types';

interface TrackInfoProps {
  state: PlayerState;
  currentTrack: Track | null;
}

export default function TrackInfo({
  state,
  currentTrack,
}: TrackInfoProps) {
  if (!currentTrack) {
    return (
      <div className="flex min-h-[86px] flex-col justify-center">
        <h2 className="font-display text-2xl uppercase leading-none tracking-[0.08em] text-ut-text sm:text-[1.75rem]">
          URBAN THEKA
        </h2>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ut-accent">
          YOUR DIGITAL DESI ADDA
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="group relative h-[4.5rem] w-[4.5rem] flex-shrink-0 overflow-hidden rounded-md border border-ut-border shadow-lg shadow-black/45 sm:h-20 sm:w-20">
        {currentTrack.artwork ? (
          <img
            src={currentTrack.artwork}
            alt={`${currentTrack.title} artwork`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-black/55 text-[0.6rem] uppercase tracking-[0.16em] text-ut-text-muted">
            No Art
          </div>
        )}

        {state.playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <Equalizer />
          </div>
        )}

        {state.error && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-900/60">
            <span className="text-xs text-white">!</span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="truncate font-display text-2xl uppercase leading-none tracking-[0.08em] text-ut-text sm:text-[1.75rem]">
          {currentTrack.title}
        </h2>
        <p className="mt-1 truncate text-xs uppercase tracking-[0.18em] text-ut-accent">
          {currentTrack.artist}
        </p>
        <p className="mt-0.5 truncate text-[0.62rem] uppercase tracking-[0.18em] text-ut-text-muted">
          {currentTrack.album}
        </p>
        {state.error && <p className="mt-1 text-xs text-ut-danger">{state.error}</p>}
      </div>
    </div>
  );
}

function Equalizer() {
  const bars = [
    { h: '16px', speed: '0.45s', delay: '0s' },
    { h: '24px', speed: '0.55s', delay: '0.1s' },
    { h: '20px', speed: '0.4s', delay: '0.2s' },
    { h: '28px', speed: '0.5s', delay: '0.05s' },
    { h: '18px', speed: '0.6s', delay: '0.15s' },
  ];

  return (
    <div className="flex h-7 items-end gap-[2px]">
      {bars.map((b, i) => (
        <span
          key={i}
          className="eq-bar"
          style={
            {
              '--eq-h': b.h,
              '--eq-speed': b.speed,
              animationDelay: b.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
