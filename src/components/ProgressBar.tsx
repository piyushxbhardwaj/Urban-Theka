import { useCallback } from 'react';

interface ProgressBarProps {
  progress: number;   // seconds
  duration: number;   // seconds
  onSeek: (seconds: number) => void;
}

function formatTime(seconds: number): string {
  if (!seconds || !isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function ProgressBar({ progress, duration, onSeek }: ProgressBarProps) {
  const pct = duration > 0 ? (progress / duration) * 100 : 0;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSeek(Number(e.target.value));
    },
    [onSeek],
  );

  return (
    <div className="flex w-full items-center gap-2 sm:gap-3">
      <span className="w-10 text-right text-[0.66rem] uppercase tracking-[0.16em] text-ut-text-muted tabular-nums">
        {formatTime(progress)}
      </span>

      <div className="relative flex h-5 flex-1 items-center">
        <div className="absolute left-0 top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-[#252537]" />
        <div
          className="absolute left-0 top-1/2 z-10 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-ut-accent via-[#ff8748] to-ut-danger pointer-events-none"
          style={{ width: `${pct}%` }}
        />

        <input
          id="progress-bar"
          type="range"
          min={0}
          max={duration || 0}
          step={0.5}
          value={progress}
          onChange={handleChange}
          className="relative z-20 h-5 w-full cursor-pointer opacity-0"
          aria-label="Seek position"
        />
        <div
          className="pointer-events-none absolute top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-[#ffd1ba] bg-ut-accent shadow-[0_0_10px_rgba(255,107,43,0.6)] transition-all duration-100"
          style={{ left: `calc(${pct}% - 6px)` }}
        />
      </div>

      <span className="w-10 text-[0.66rem] uppercase tracking-[0.16em] text-ut-text-muted tabular-nums">
        {formatTime(duration)}
      </span>
    </div>
  );
}
