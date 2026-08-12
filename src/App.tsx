import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Boombox from './components/Boombox';
import TrackList from './components/TrackList';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { PLAYLIST_LINKS } from './data/tracks';

function App() {
  const [tracksOpen, setTracksOpen] = useState(false);

  const {
    state,
    tracks,
    currentTrack,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
    selectTrack,
  } = useAudioPlayer();

  return (
    <div className="urban-stage relative flex min-h-dvh flex-col overflow-hidden">
      <div className="ambient ambient-purple" />
      <div className="ambient ambient-orange" />
      <div className="ambient ambient-grain" />
      <div className="ambient ambient-scanlines" />
      <div className="ambient ambient-float" />

      <Header />

      <main className="relative z-10 flex flex-1 items-center justify-center px-3 pb-8 pt-6 sm:px-6 lg:px-10">
        <section className="flex w-full items-center justify-center">
          <Boombox
            state={state}
            currentTrack={currentTrack}
            onTogglePlay={togglePlay}
            onNext={next}
            onPrev={previous}
            onSeek={seek}
            onVolumeChange={setVolume}
            onToggleMute={toggleMute}
          />
        </section>

        <button
          id="btn-tracks"
          type="button"
          onClick={() => setTracksOpen((s) => !s)}
          className="absolute right-3 top-3 z-40 rounded-md border border-ut-accent/70 bg-ut-bg/80 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-ut-accent shadow-[0_0_25px_rgba(255,107,43,0.2)] backdrop-blur-md transition-all hover:bg-ut-accent/12 hover:text-white lg:right-8 lg:top-8"
          aria-expanded={tracksOpen}
          aria-controls="tracks-panel"
        >
          Tracks
        </button>
      </main>

      <AnimatePresence>
        {tracksOpen && (
          <motion.aside
            id="tracks-panel"
            initial={{ opacity: 0, x: 32, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 30, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-4 top-auto z-30 max-h-[68vh] rounded-2xl border border-ut-border bg-black/80 shadow-2xl shadow-black/65 backdrop-blur-xl lg:inset-x-auto lg:bottom-8 lg:right-6 lg:top-24 lg:max-h-none lg:w-[340px]"
          >
            <div className="border-b border-ut-border px-4 py-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="font-display text-lg leading-none tracking-[0.18em] text-ut-text">
                  TRACKS
                </p>
                <button
                  type="button"
                  onClick={() => setTracksOpen(false)}
                  className="rounded-md border border-ut-border bg-ut-surface/70 px-2 py-1 text-xs uppercase tracking-[0.15em] text-ut-text-muted transition-colors hover:text-ut-text"
                >
                  Close
                </button>
              </div>
              <p className="text-[0.64rem] uppercase tracking-[0.18em] text-ut-accent">
                ↻ SHUFFLED
              </p>
            </div>

            <div className="h-[min(44vh,470px)] border-b border-ut-border lg:h-[42vh]">
              <TrackList
                tracks={tracks}
                state={state}
                onSelectTrack={selectTrack}
              />
            </div>

            <div className="space-y-2 px-4 py-3">
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-ut-text-muted">
                SPOTIFY PLAYLISTS
              </p>
              {PLAYLIST_LINKS.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded border border-ut-border bg-black/25 px-2 py-1 text-xs uppercase tracking-[0.14em] text-ut-text transition-colors hover:border-ut-accent/60 hover:text-ut-accent"
                >
                  {source.label}
                </a>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-ut-border/70 bg-black/30 py-3 text-center text-[11px] uppercase tracking-[0.18em] text-ut-text-muted/50">
        NO REQUESTS • JUST VIBES • URBAN THEKA FM
      </footer>
    </div>
  );
}

export default App;
