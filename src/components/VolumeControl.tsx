import { useCallback } from 'react';

interface VolumeControlProps {
  volume: number;        // 0–100
  isMuted: boolean;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
}

export default function VolumeControl({
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
}: VolumeControlProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onVolumeChange(Number(e.target.value));
    },
    [onVolumeChange],
  );

  const isLow = volume > 0 && volume <= 40;
  const knobRotation = -120 + (volume / 100) * 240;

  return (
    <div className="flex items-center gap-2">
      <button
        id="btn-mute"
        type="button"
        onClick={onToggleMute}
        className={`flex h-8 w-8 items-center justify-center rounded-md border border-ut-border bg-[#171727] transition-colors hover:text-ut-accent ${isMuted ? 'text-ut-accent' : 'text-ut-text-muted'}`}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
          </svg>
        ) : isLow ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.5 12A4.5 4.5 0 0 0 16 8.97v6.06c1.48-.73 2.5-2.25 2.5-4.03zM5 9v6h4l5 5V4L9 9H5z" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8.97v6.06c1.48-.73 2.5-2.25 2.5-4.03zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </svg>
        )}
      </button>

      <div className="hidden items-center gap-2 sm:flex">
        <div className="knob knob-sm">
          <span style={{ transform: `translateX(-50%) rotate(${knobRotation}deg)` }} />
        </div>
        <input
          id="volume-slider"
          type="range"
          min={0}
          max={100}
          step={1}
          value={volume}
          onChange={handleChange}
          className="h-1 w-24 accent-ut-accent"
          aria-label="Volume"
        />
      </div>

      <input
        id="volume-slider-mobile"
        type="range"
        min={0}
        max={100}
        step={1}
        value={volume}
        onChange={handleChange}
        className="h-1 w-16 accent-ut-accent sm:hidden"
        aria-label="Volume"
      />
    </div>
  );
}
