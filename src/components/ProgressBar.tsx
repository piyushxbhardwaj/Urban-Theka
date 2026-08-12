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
    <div className="flex items-center gap-3 w-full">
      <span className="text-xs font-mono text-ut-text-muted w-10 text-right tabular-nums">
        {formatTime(progress)}
      </span>

      <div className="relative flex-1 h-4 flex items-center">
        {/* Filled track */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gradient-to-r from-ut-accent to-amber-400 pointer-events-none transition-all duration-100"
          style={{ width: `${pct}%` }}
        />
        {/* Background track */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 rounded-full bg-ut-border pointer-events-none" />
        {/* Filled track on top */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gradient-to-r from-ut-accent to-amber-400 pointer-events-none z-10"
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
          className="relative z-20 w-full opacity-0 cursor-pointer h-4"
          aria-label="Seek position"
        />
        {/* Visible thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-ut-accent shadow-[0_0_8px] shadow-amber-400/40 pointer-events-none z-10 transition-all duration-100"
          style={{ left: `calc(${pct}% - 6px)` }}
        />
      </div>

      <span className="text-xs font-mono text-ut-text-muted w-10 tabular-nums">
        {formatTime(duration)}
      </span>
    </div>
  );
}
