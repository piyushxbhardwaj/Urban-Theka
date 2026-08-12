export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-ut-border bg-ut-surface/60 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        {/* Boombox icon */}
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ut-accent to-amber-600 flex items-center justify-center text-xl shadow-lg shadow-amber-500/20">
          📻
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-ut-text leading-none">
            Urban <span className="text-ut-accent text-glow-amber">Theka</span>
          </h1>
          <p className="text-xs text-ut-text-muted font-mono tracking-wider uppercase mt-0.5">
            Desi Music Player
          </p>
        </div>
      </div>

      {/* Decorative neon dots */}
      <div className="flex gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-ut-neon-green shadow-[0_0_6px] shadow-green-500/50 animate-pulse" />
        <span className="w-2.5 h-2.5 rounded-full bg-ut-neon-pink shadow-[0_0_6px] shadow-pink-500/50" />
        <span className="w-2.5 h-2.5 rounded-full bg-ut-neon-blue shadow-[0_0_6px] shadow-blue-500/50" />
      </div>
    </header>
  );
}
