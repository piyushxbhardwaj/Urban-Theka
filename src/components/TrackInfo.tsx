import type { CSSProperties } from 'react';
import type { PlayerState, Track } from '../types';
import CassetteArt from './CassetteArt';

interface TrackInfoProps {
  state: PlayerState;
  currentTrack: Track | null;
}

export default function TrackInfo({ state, currentTrack }: TrackInfoProps) {
  if (!currentTrack) {
    return (
      <div className="flex min-h-[86px] flex-col justify-center">
        <h2 className="font-display text-2xl uppercase leading-none tracking-[0.08em] text-ut-text sm:text-[1.75rem]">
          URBAN THEKA
        </h2>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ut-accent">
          PUNJABI • HARYANVI • DESI
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="relative h-[4.5rem] w-[4.5rem] flex-shrink-0 overflow-hidden rounded-md border border-ut-border shadow-lg shadow-black/45 sm:h-20 sm:w-20">
        {currentTrack.artwork ? (
          <img
            src={currentTrack.artwork}
            alt={`${currentTrack.title} artwork`}
            className="h-full w-full object-cover"
          />
        ) : (
          <CassetteArt category={currentTrack.category} label={currentTrack.title} />
        )}

        {state.playing && !state.error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/25">
            <Equalizer />
          </div>
        )}

        {state.error && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-950/75">
            <span className="text-lg font-bold text-red-300">!</span>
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
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {currentTrack.isDemo && (
            <span className="rounded border border-ut-danger/50 bg-ut-danger/10 px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-[#ff8d86]">
              Synthetic Demo
            </span>
          )}
          <span className="rounded border border-ut-gold/40 bg-ut-gold/10 px-1.5 py-0.5 text-[0.58rem] uppercase tracking-[0.14em] text-ut-gold">
            {currentTrack.language}
          </span>
          <span className="rounded border border-ut-border bg-black/40 px-1.5 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-ut-text-muted">
            {currentTrack.category}
          </span>
          <span className="rounded border border-ut-border bg-black/40 px-1.5 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-ut-text-muted">
            {currentTrack.year}
          </span>
        </div>
        {state.error && <p className="mt-1.5 text-xs font-semibold text-ut-danger">{state.error}</p>}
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
