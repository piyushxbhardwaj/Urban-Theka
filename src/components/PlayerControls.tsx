import type { PlayerState } from '../types';

interface PlayerControlsProps {
  state: PlayerState;
  onTogglePlay: () => void | Promise<void>;
  onNext: () => void;
  onPrev: () => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
}

export default function PlayerControls({
  state,
  onTogglePlay,
  onNext,
  onPrev,
  onToggleShuffle,
  onToggleRepeat,
}: PlayerControlsProps) {
  const repeatLabel = state.repeat === 'all' ? 'Repeat all' : state.repeat === 'one' ? 'Repeat one' : 'Repeat off';

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      <button
        id="btn-shuffle"
        type="button"
        onClick={onToggleShuffle}
        className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all duration-200 ${
          state.shuffle
            ? 'border-ut-gold/70 bg-ut-gold/15 text-ut-gold shadow-[0_0_14px_rgba(232,164,74,0.25)]'
            : 'border-ut-border bg-gradient-to-b from-[#242439] to-[#111122] text-ut-text-muted hover:-translate-y-[1px] hover:text-ut-text'
        }`}
        aria-label="Toggle shuffle"
        aria-pressed={state.shuffle}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
        </svg>
      </button>

      {/* Previous */}
      <button
        id="btn-prev"
        type="button"
        onClick={onPrev}
        className="h-10 w-10 rounded-md border border-ut-border bg-gradient-to-b from-[#242439] to-[#111122] text-ut-text-muted shadow-[0_2px_0_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-[1px] hover:text-ut-text active:translate-y-[1px]"
        aria-label="Previous track"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 6h2v12H6V6zm3.5 6 8.5 6V6l-8.5 6z" />
        </svg>
      </button>

      {/* Play / Pause */}
      <button
        id="btn-play-pause"
        type="button"
        onClick={onTogglePlay}
        className={`btn-theka h-14 w-16 ${state.loading ? 'opacity-80' : ''}`}
        aria-label={state.playing ? 'Pause' : 'Play'}
      >
        {state.loading ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="animate-spin">
            <path d="M12 4a8 8 0 1 0 8 8h-2a6 6 0 1 1-6-6V4z" />
          </svg>
        ) : state.playing ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        )}
      </button>

      {/* Next */}
      <button
        id="btn-next"
        type="button"
        onClick={onNext}
        className="h-10 w-10 rounded-md border border-ut-border bg-gradient-to-b from-[#242439] to-[#111122] text-ut-text-muted shadow-[0_2px_0_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-[1px] hover:text-ut-text active:translate-y-[1px]"
        aria-label="Next track"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 18l8.5-6L6 6v12zm10-12v12h2V6h-2z" />
        </svg>
      </button>

      <button
        id="btn-repeat"
        type="button"
        onClick={onToggleRepeat}
        className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all duration-200 ${
          state.repeat !== 'off'
            ? 'border-ut-gold/70 bg-ut-gold/15 text-ut-gold shadow-[0_0_14px_rgba(232,164,74,0.25)]'
            : 'border-ut-border bg-gradient-to-b from-[#242439] to-[#111122] text-ut-text-muted hover:-translate-y-[1px] hover:text-ut-text'
        }`}
        aria-label={repeatLabel}
        aria-pressed={state.repeat !== 'off'}
      >
        {state.repeat === 'one' ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
          </svg>
        )}
      </button>
    </div>
  );
}
