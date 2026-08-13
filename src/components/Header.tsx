import { motion } from 'framer-motion';

interface HeaderProps {
  radioMode: boolean;
  onToggleRadio: () => void;
}

export default function Header({ radioMode, onToggleRadio }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-20 border-b border-ut-gold/20 bg-black/40 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-4">
        <div>
          <p className="retro-brand text-5xl sm:text-6xl lg:text-7xl">
            URBAN&nbsp;THEKA
          </p>
          <p className="retro-sub mt-2 text-xs sm:text-sm">
            PUNJABI&nbsp;•&nbsp;HARYANVI&nbsp;•&nbsp;DESI
          </p>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <span className="theka-sticker px-3 py-1.5 text-[0.62rem] text-ut-gold">
            OPEN 24/7
          </span>
          <button
            id="btn-radio"
            type="button"
            onClick={onToggleRadio}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] transition-all ${
              radioMode
                ? 'border-ut-danger/70 bg-ut-danger/15 text-[#ff9a86] shadow-[0_0_20px_rgba(255,77,46,0.25)]'
                : 'border-ut-border bg-black/45 text-ut-text-muted hover:border-ut-gold/60 hover:text-ut-gold'
            }`}
            aria-pressed={radioMode}
          >
            <span className={`${radioMode ? 'radio-pulse' : 'h-2 w-2 rounded-full bg-zinc-600'}`} />
            DESI RADIO
          </button>
        </div>
      </div>
    </motion.header>
  );
}
