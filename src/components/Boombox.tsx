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
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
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
  onToggleShuffle,
  onToggleRepeat,
}: BoomboxProps) {
  const reelsSpinning = state.playing && !state.error;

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
          <p className="font-display text-lg leading-none tracking-[0.18em] text-ut-gold sm:text-xl">
            PANCHAYAT
          </p>
          <div className="flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-ut-text-muted sm:text-[0.65rem]">
            {state.radioMode ? (
              <span className="flex items-center gap-1.5 rounded border border-ut-danger/60 bg-ut-danger/15 px-1.5 py-0.5 text-[#ff9a86]">
                <span className="radio-pulse" />
                PANCHAYAT RADIO LIVE
              </span>
            ) : (
              <span className="rounded border border-ut-border px-1.5 py-0.5">PANCHAYAT RADIO</span>
            )}
            <span className="hidden rounded border border-ut-border px-1.5 py-0.5 sm:inline">OPEN 24/7</span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-5">
          <Speaker side="left" playing={state.playing} />

          <div className="rounded-2xl border border-ut-border bg-gradient-to-b from-[#241c12] to-[#0f0c08] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-4">
            <div className="mb-3 rounded-xl border border-ut-border bg-black/50 p-3">
              <div className="mb-2 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.24em] text-ut-text-muted">
                <span>
                  {state.error
                    ? 'TRACK UNAVAILABLE'
                    : state.loading
                      ? 'TUNING IN…'
                      : state.playing
                        ? 'LIVE FROM THE PANCHAYAT'
                        : 'RADIO STANDBY'}
                </span>
                <span
                  className={`led-dot ${
                    state.error
                      ? 'bg-ut-danger shadow-[0_0_8px_rgba(230,57,70,0.9)]'
                      : state.playing
                        ? 'bg-ut-accent shadow-[0_0_8px_rgba(255,107,43,0.8)]'
                        : 'bg-zinc-700'
                  }`}
                />
              </div>

              <TrackInfo state={state} currentTrack={currentTrack} />
            </div>

            <div className="mb-3 rounded-xl border border-ut-border bg-black/40 px-3 py-2 sm:px-4">
              <ProgressBar
                progress={state.progress}
                duration={state.duration}
                onSeek={onSeek}
              />
            </div>

            <div className="mb-3 grid grid-cols-1 items-center gap-2 rounded-xl border border-ut-border bg-black/40 px-3 py-2 sm:grid-cols-[1fr_auto] sm:px-4">
              <PlayerControls
                state={state}
                onTogglePlay={onTogglePlay}
                onNext={onNext}
                onPrev={onPrev}
                onToggleShuffle={onToggleShuffle}
                onToggleRepeat={onToggleRepeat}
              />
              <VolumeControl
                volume={state.volume}
                isMuted={state.isMuted}
                onVolumeChange={onVolumeChange}
                onToggleMute={onToggleMute}
              />
            </div>

            <CassetteDeck spinning={reelsSpinning} active={state.playing} />
          </div>

          <Speaker side="right" playing={state.playing} />
        </div>

        <div className="relative z-10 mt-4 grid grid-cols-6 gap-2 sm:grid-cols-10">
          {['FM', 'AM', 'AUX', 'REC', 'EJECT', 'LOUD'].map((label, i) => (
            <button
              key={label}
              type="button"
              className="rounded-md border border-ut-border bg-gradient-to-b from-[#33291c] to-[#1c150e] px-1 py-2 text-[0.58rem] uppercase tracking-[0.14em] text-ut-text-muted shadow-[0_2px_0_rgba(0,0,0,0.75)] transition-transform hover:-translate-y-[1px] hover:text-ut-text sm:text-[0.64rem]"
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

function CassetteDeck({ spinning, active }: { spinning: boolean; active: boolean }) {
  return (
    <div className="cassette-deck relative mt-3 rounded-xl border border-ut-border px-3 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={`reel ${spinning ? 'spinning' : ''}`} />
          <div className={`reel ${spinning ? 'spinning' : ''}`} />
        </div>

        <div className="flex items-center gap-2 text-[0.55rem] uppercase tracking-[0.2em] text-ut-text-muted">
          <span className="flex items-center gap-1.5">
            <span className={`eq-led ${active && !spinning ? '' : ''} ${active ? 'animate' : ''}`} style={{ height: '12px' }} />
            <span className={`eq-led ${active ? 'animate' : ''}`} style={{ height: '18px', animationDelay: '0.1s' }} />
            <span className={`eq-led ${active ? 'animate' : ''}`} style={{ height: '14px', animationDelay: '0.2s' }} />
          </span>
          <span>{spinning ? 'PLAYING' : 'STOP'}</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-[0.5rem] uppercase tracking-[0.22em] text-ut-text-muted/60">
        <span>TYPE&nbsp;II&nbsp;90MIN</span>
        <span className="text-ut-gold/70">PANCHAYAT&nbsp;RADIO&nbsp;CO.</span>
        <span>NORMAL&nbsp;BIAS</span>
      </div>
    </div>
  );
}

function Speaker({ side, playing }: { side: 'left' | 'right'; playing: boolean }) {
  return (
    <div className="relative rounded-2xl border border-ut-border bg-gradient-to-b from-[#241c12] to-[#100c08] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-4">
      <p className="mb-2 font-display text-sm uppercase tracking-[0.2em] text-ut-text-muted sm:text-base">
        {side === 'left' ? 'PANCHAYAT FM' : 'DESI LOUD'}
      </p>

      <div className="relative mx-auto aspect-square w-full max-w-[240px] rounded-full border border-ut-border bg-black/50 p-3 sm:p-4">
        <div className="speaker-grill relative h-full w-full rounded-full border border-ut-border/90 p-4">
          <div
            className={`speaker-cone h-full w-full rounded-full border border-[#3a2f22] bg-[radial-gradient(circle_at_50%_32%,#4a3d2a_0%,#241c12_45%,#120e08_78%)] ${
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
