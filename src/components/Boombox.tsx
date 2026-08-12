import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import type { PlayerState, Track } from '../types';
import TrackInfo from './TrackInfo';
import PlayerControls from './PlayerControls';
import ProgressBar from './ProgressBar';
import VolumeControl from './VolumeControl';

interface BoomboxProps {
  state: PlayerState;
  currentTrack: Track | null;
  onTogglePlay: () => void | Promise<void>;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (seconds: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
}

export default function Boombox({
  state,
  currentTrack,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
}: BoomboxProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-[min(95vw,1180px)]"
    >
      <div className="boombox-shell relative overflow-hidden rounded-[2rem] border border-ut-border px-3 pb-3 pt-5 sm:px-5 sm:pb-5 sm:pt-7 lg:px-8 lg:pb-7">
        <div className="pointer-events-none absolute -inset-1 rounded-[2rem] bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,43,0.2),transparent_55%)]" />

        <div className="relative z-10 mb-4 flex items-center justify-between gap-2 rounded-xl border border-ut-border bg-black/35 px-3 py-2">
          <p className="font-display text-lg leading-none tracking-[0.18em] text-ut-accent sm:text-xl">
            URBAN THEKA
          </p>
          <div className="flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-ut-text-muted sm:text-[0.65rem]">
            <span className="rounded border border-ut-border px-1.5 py-0.5">OPEN 24/7</span>
            <span className="rounded border border-ut-border px-1.5 py-0.5">DESI RADIO</span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-5">
          <Speaker side="left" playing={state.playing} />

          <div className="rounded-2xl border border-ut-border bg-gradient-to-b from-[#11111b] to-[#090910] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-4">
            <div className="mb-3 rounded-xl border border-ut-border bg-black/50 p-3">
              <div className="mb-2 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.24em] text-ut-text-muted">
                <span>{state.playing ? 'LIVE FROM THE THEKA' : 'RADIO STANDBY'}</span>
                <span className={`led-dot ${state.playing ? 'bg-ut-accent shadow-[0_0_8px_rgba(255,107,43,0.8)]' : 'bg-zinc-700'}`} />
              </div>

              <TrackInfo
                state={state}
                currentTrack={currentTrack}
              />
            </div>

            <div className="mb-3 rounded-xl border border-ut-border bg-black/40 px-3 py-2 sm:px-4">
              <ProgressBar
                progress={state.progress}
                duration={state.duration}
                onSeek={onSeek}
              />
            </div>

            <div className="mb-3 grid grid-cols-[1fr_auto] items-center gap-2 rounded-xl border border-ut-border bg-black/40 px-3 py-2 sm:px-4">
              <PlayerControls
                state={state}
                onTogglePlay={onTogglePlay}
                onNext={onNext}
                onPrev={onPrev}
              />
              <VolumeControl
                volume={state.volume}
                isMuted={state.isMuted}
                onVolumeChange={onVolumeChange}
                onToggleMute={onToggleMute}
              />
            </div>

            <div className="mt-3 flex items-end justify-between">
              <EqLeds active={state.playing} />
              <div className="flex gap-2">
                <Knob label="Bass" angle={-55} />
                <Knob label="Tone" angle={28} />
              </div>
            </div>
          </div>

          <Speaker side="right" playing={state.playing} />
        </div>

        <div className="relative z-10 mt-4 grid grid-cols-6 gap-2 sm:grid-cols-10">
          {['FM', 'AM', 'AUX', 'REC', 'EJECT', 'LOUD'].map((label, i) => (
            <button
              key={label}
              type="button"
              className="rounded-md border border-ut-border bg-gradient-to-b from-[#222233] to-[#131321] px-1 py-2 text-[0.58rem] uppercase tracking-[0.14em] text-ut-text-muted shadow-[0_2px_0_rgba(0,0,0,0.75)] transition-transform hover:-translate-y-[1px] hover:text-ut-text sm:text-[0.64rem]"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 rounded-full border border-ut-border bg-zinc-500/45" />
        <div className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 rounded-full border border-ut-border bg-zinc-500/45" />
        <div className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full border border-ut-border bg-zinc-500/45" />
        <div className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full border border-ut-border bg-zinc-500/45" />
      </div>
    </motion.section>
  );
}

function Speaker({ side, playing }: { side: 'left' | 'right'; playing: boolean }) {
  return (
    <div className="relative rounded-2xl border border-ut-border bg-gradient-to-b from-[#171723] to-[#0d0d14] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-4">
      <p className="mb-2 font-display text-sm uppercase tracking-[0.2em] text-ut-text-muted sm:text-base">
        {side === 'left' ? 'THEKA FM' : 'DESI LOUD'}
      </p>

      <div className="relative mx-auto aspect-square w-full max-w-[240px] rounded-full border border-ut-border bg-black/50 p-3 sm:p-4">
        <div className="speaker-grill relative h-full w-full rounded-full border border-ut-border/90 p-4">
          <div
            className={`speaker-cone h-full w-full rounded-full border border-[#2f2f43] bg-[radial-gradient(circle_at_50%_32%,#39394d_0%,#191926_45%,#0d0d15_78%)] ${
              playing ? 'playing' : ''
            }`}
          >
            <div className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-700 bg-black/70 shadow-[0_0_16px_rgba(230,57,70,0.35)]" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[0.62rem] uppercase tracking-[0.2em] text-ut-text-muted">
        <span>Chill</span>
        <span className={`led-dot ${playing ? 'bg-ut-accent shadow-[0_0_8px_rgba(255,107,43,0.8)]' : 'bg-zinc-700'}`} />
        <span>Loud</span>
      </div>
    </div>
  );
}

function EqLeds({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-1 rounded-lg border border-ut-border bg-black/50 px-2 py-1">
      {[10, 16, 22, 14, 26, 18, 11, 20].map((h, i) => (
        <span
          key={`${h}-${i}`}
          className={`eq-led ${active ? 'animate' : ''}`}
          style={
            {
              height: `${h}px`,
              animationDelay: `${i * 90}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Knob({ label, angle }: { label: string; angle: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="knob">
        <span style={{ transform: `translateX(-50%) rotate(${angle}deg)` }} />
      </div>
      <span className="text-[0.58rem] uppercase tracking-[0.2em] text-ut-text-muted">
        {label}
      </span>
    </div>
  );
}
