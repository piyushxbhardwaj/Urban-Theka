import type { PlayerState } from '../types';

interface PlayerControlsProps {
  state: PlayerState;
  onTogglePlay: () => void | Promise<void>;
  onNext: () => void;
  onPrev: () => void;
}

export default function PlayerControls({
  state,
  onTogglePlay,
  onNext,
  onPrev,
}: PlayerControlsProps) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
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
        className="h-14 w-16 rounded-md border border-ut-accent/80 bg-gradient-to-b from-ut-accent to-[#d4471f] text-ut-bg shadow-[0_0_20px_rgba(255,107,43,0.35)] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_0_26px_rgba(255,107,43,0.5)] active:translate-y-[1px]"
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
        onClick={onNext}
        className="h-10 w-10 rounded-md border border-ut-border bg-gradient-to-b from-[#242439] to-[#111122] text-ut-text-muted shadow-[0_2px_0_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-[1px] hover:text-ut-text active:translate-y-[1px]"
        aria-label="Next track"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 18l8.5-6L6 6v12zm10-12v12h2V6h-2z" />
        </svg>
      </button>
    </div>
  );
}
