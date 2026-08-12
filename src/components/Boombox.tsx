import type { PlayerState } from '../types';
import TrackInfo from './TrackInfo';
import PlayerControls from './PlayerControls';
import ProgressBar from './ProgressBar';
import VolumeControl from './VolumeControl';

interface BoomboxProps {
  state: PlayerState;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (seconds: number) => void;
  onVolumeChange: (vol: number) => void;
}

export default function Boombox({
  state,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
}: BoomboxProps) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Outer glow */}
      <div className="absolute -inset-1 bg-gradient-to-br from-ut-accent/20 via-transparent to-ut-neon-pink/10 rounded-2xl blur-xl pointer-events-none" />

      {/* Boombox body */}
      <div className="relative bg-gradient-to-b from-ut-surface to-ut-surface-2 rounded-2xl border border-ut-border shadow-2xl shadow-black/40 overflow-hidden">
        {/* Top grille texture */}
        <div className="h-2 bg-gradient-to-r from-ut-accent/30 via-ut-neon-pink/20 to-ut-neon-blue/30" />

        {/* Track Info */}
        <div className="p-4 pb-2">
          <TrackInfo state={state} />
        </div>

        {/* Progress */}
        <div className="px-4 py-2">
          <ProgressBar
            progress={state.progress}
            duration={state.duration}
            onSeek={onSeek}
          />
        </div>

        {/* Controls + Volume */}
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="w-28">
            {/* Spacer for centering controls */}
          </div>
          <PlayerControls
            state={state}
            onTogglePlay={onTogglePlay}
            onNext={onNext}
            onPrev={onPrev}
          />
          <div className="w-28 flex justify-end">
            <VolumeControl
              volume={state.volume}
              onVolumeChange={onVolumeChange}
            />
          </div>
        </div>

        {/* Bottom grille */}
        <div className="h-1.5 bg-gradient-to-r from-ut-border via-ut-accent/20 to-ut-border" />
      </div>
    </div>
  );
}
