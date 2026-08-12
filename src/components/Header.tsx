import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 border-b border-ut-border/70 bg-black/35 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-4">
        <div>
          <p className="font-display text-4xl uppercase leading-[0.78] tracking-[0.16em] text-ut-accent text-glow-ut sm:text-5xl">
            URBAN THEKA
          </p>
          <p className="mt-1 text-[0.72rem] uppercase tracking-[0.34em] text-ut-text sm:text-xs">
            YOUR DIGITAL DESI ADDA
          </p>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {['THEKA FM', 'OPEN 24/7', 'CHILL • DESI • LOUD'].map((tag) => (
            <span
              key={tag}
              className="rounded border border-ut-border bg-black/45 px-2 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-ut-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.header>
  );
}
