import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Boombox from './components/Boombox';
import TrackList from './components/TrackList';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { PLAYLIST_LINKS } from './data/tracks';

function App() {
  const [tracksOpen, setTracksOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [everPlayed, setEverPlayed] = useState(false);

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
    toggleShuffle,
    toggleRepeat,
    toggleRadio,
    selectTrack,
  } = useAudioPlayer();

  useEffect(() => {
    if (state.playing) setEverPlayed(true);
  }, [state.playing]);

  const handleStart = () => {
    setStarted(true);
    void togglePlay();
  };

  const showNoAudioNotice = started && state.error && !everPlayed;

  return (
    <div className="theka-stage relative min-h-dvh">
      <div className="theka-bg" />
      <div className="theka-tint" />
      <div className="theka-vignette" />
      <div className="theka-grain" />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <Header radioMode={state.radioMode} onToggleRadio={toggleRadio} />

        <main className="relative flex flex-1 items-center justify-center px-3 pb-10 pt-6 sm:px-6 lg:px-10">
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
              onToggleShuffle={toggleShuffle}
              onToggleRepeat={toggleRepeat}
            />
          </section>

          <div className="absolute right-3 top-3 z-40 flex flex-col items-end gap-2 sm:flex-row sm:items-center lg:right-8 lg:top-8">
            <button
              id="btn-radio-mobile"
              type="button"
              onClick={toggleRadio}
              className={`flex items-center gap-1.5 rounded-md border px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] backdrop-blur-md transition-all md:hidden ${
                state.radioMode
                  ? 'border-ut-danger/70 bg-ut-danger/15 text-[#ff9a86] shadow-[0_0_18px_rgba(255,77,46,0.2)]'
                  : 'border-ut-border bg-black/60 text-ut-text-muted'
              }`}
              aria-pressed={state.radioMode}
            >
              <span className={`${state.radioMode ? 'radio-pulse' : 'h-2 w-2 rounded-full bg-zinc-600'}`} />
              DESI&nbsp;RADIO
            </button>

            <button
              id="btn-tracks"
              type="button"
              onClick={() => setTracksOpen((s) => !s)}
              className="rounded-md border border-ut-gold/60 bg-black/70 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-ut-gold shadow-[0_0_25px_rgba(232,164,74,0.15)] backdrop-blur-md transition-all hover:bg-ut-gold/15 hover:text-white"
              aria-expanded={tracksOpen}
              aria-controls="tracks-panel"
            >
              {tracksOpen ? 'Close' : 'Tracks'}
            </button>
          </div>
        </main>

        <footer className="relative z-10 border-t border-ut-gold/15 bg-black/40 py-3 text-center text-[11px] uppercase tracking-[0.18em] text-ut-text-muted/60 backdrop-blur-sm">
          NO REQUESTS&nbsp;•&nbsp;JUST VIBES&nbsp;•&nbsp;PANCHAYAT&nbsp;FM
        </footer>
      </div>

      {showNoAudioNotice && (
        <div className="fixed bottom-3 left-1/2 z-40 w-[min(92vw,640px)] -translate-x-1/2 rounded-lg border border-ut-danger/50 bg-black/85 px-4 py-3 text-center text-xs uppercase tracking-[0.14em] text-ut-text backdrop-blur-md">
          <span className="text-ut-danger">No playable audio files are currently present.</span>{' '}
          Add tracks to <span className="text-ut-gold">public/audio/punjabi/</span> and{' '}
          <span className="text-ut-gold">public/audio/haryanvi/</span>
        </div>
      )}

      <AnimatePresence>
        {tracksOpen && (
          <motion.aside
            id="tracks-panel"
            initial={{ opacity: 0, y: 32, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 26, x: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel fixed inset-x-3 bottom-4 top-auto z-40 max-h-[70vh] rounded-2xl lg:inset-x-auto lg:bottom-8 lg:right-6 lg:top-24 lg:max-h-none lg:w-[360px]"
          >
            <div className="border-b border-ut-border px-4 py-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="font-display text-lg leading-none tracking-[0.18em] text-ut-text">
                  TRACK LIBRARY
                </p>
                <button
                  type="button"
                  onClick={() => setTracksOpen(false)}
                  className="rounded-md border border-ut-border bg-black/40 px-2 py-1 text-xs uppercase tracking-[0.15em] text-ut-text-muted transition-colors hover:text-ut-text"
                >
                  Close
                </button>
              </div>
              <p className="text-[0.64rem] uppercase tracking-[0.18em] text-ut-gold">
                {state.radioMode ? 'PANCHAYAT RADIO — MIXED STREAM' : `${tracks.length} TRACKS IN THE PANCHAYAT`}
              </p>
            </div>

            <div className="h-[min(42vh,430px)] border-b border-ut-border lg:h-[46vh]">
              <TrackList
                tracks={tracks}
                currentTrackId={currentTrack?.id ?? null}
                playing={state.playing}
                onSelectTrack={selectTrack}
              />
            </div>

            <div className="space-y-2 px-4 py-3">
              <button
                id="btn-radio-drawer"
                type="button"
                onClick={toggleRadio}
                className={`flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-all ${
                  state.radioMode
                    ? 'border-ut-danger/70 bg-ut-danger/15 text-[#ff9a86] shadow-[0_0_20px_rgba(255,77,46,0.2)]'
                    : 'border-ut-border bg-black/40 text-ut-text-muted hover:border-ut-gold/60 hover:text-ut-gold'
                }`}
                aria-pressed={state.radioMode}
              >
                <span className={`${state.radioMode ? 'radio-pulse' : 'h-2 w-2 rounded-full bg-zinc-600'}`} />
                {state.radioMode ? 'PANCHAYAT RADIO ON' : 'TURN ON PANCHAYAT RADIO'}
              </button>

              <p className="pt-1 text-[0.58rem] uppercase leading-relaxed tracking-[0.16em] text-ut-text-muted/60">
                All tracks are original synthetic demo audio — no real songs or
                artists. Replace with licensed music in{' '}
                <span className="text-ut-gold">public/audio/</span>.
              </p>

              <p className="pt-1 text-[0.6rem] uppercase tracking-[0.2em] text-ut-text-muted/70">
                REFERENCE PLAYLISTS
              </p>
              {PLAYLIST_LINKS.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded border border-ut-border bg-black/25 px-2 py-1 text-xs uppercase tracking-[0.14em] text-ut-text transition-colors hover:border-ut-gold/60 hover:text-ut-gold"
                >
                  {source.label}
                </a>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!started && (
          <motion.div
            key="start-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black/55 px-6 text-center"
          >
            <div className="theka-bg absolute inset-0" />
            <div className="theka-tint absolute inset-0" />
            <div className="theka-vignette absolute inset-0" />
            <div className="theka-grain absolute inset-0" />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <p className="theka-sticker mb-5 px-4 py-1.5 text-[0.7rem] tracking-[0.4em] text-ut-gold">
                ESTD&nbsp;SINCE&nbsp;THE&nbsp;70S
              </p>
              <h1 className="retro-brand text-6xl sm:text-7xl lg:text-8xl">
                PANCHAYAT
              </h1>
              <p className="retro-sub mt-4 text-sm sm:text-lg">
                PUNJABI&nbsp;•&nbsp;HARYANVI&nbsp;•&nbsp;DESI
              </p>

              <button
                id="btn-start"
                type="button"
                onClick={handleStart}
                className="btn-theka mt-10 px-10 py-5 text-xl sm:px-14 sm:text-2xl"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7L8 5z" />
                </svg>
                START&nbsp;PANCHAYAT
              </button>

              <p className="mt-6 text-[0.64rem] uppercase tracking-[0.28em] text-ut-text-muted">
                No login&nbsp;•&nbsp;No Spotify&nbsp;•&nbsp;No setup — just press play
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
