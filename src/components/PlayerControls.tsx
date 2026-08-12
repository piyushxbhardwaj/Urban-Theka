import type { PlayerState } from '../types';

interface PlayerControlsProps {
  state: PlayerState;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function PlayerControls({
  state,
  onTogglePlay,
  onNext,
  onPrev,
}: PlayerControlsProps) {
  const disabled = !state.playerReady;

  return (
    <div className="flex items-center justify-center gap-4">
      {/* Previous */}
      <button
        id="btn-prev"
        type="button"
        disabled={disabled}
        onClick={onPrev}
        className="w-10 h-10 rounded-full flex items-center justify-center text-ut-text-muted hover:text-ut-text hover:bg-ut-surface-2 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-90"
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
        disabled={disabled}
        onClick={onTogglePlay}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-ut-accent to-amber-600 flex items-center justify-center text-ut-bg shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-90 hover:scale-105"
        aria-label={state.playing ? 'Pause' : 'Play'}
      >
        {state.playing ? (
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
        disabled={disabled}
        onClick={onNext}
        className="w-10 h-10 rounded-full flex items-center justify-center text-ut-text-muted hover:text-ut-text hover:bg-ut-surface-2 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-90"
        aria-label="Next track"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 18l8.5-6L6 6v12zm10-12v12h2V6h-2z" />
        </svg>
      </button>
    </div>
  );
}
