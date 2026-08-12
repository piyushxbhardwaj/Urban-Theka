import Header from './components/Header';
import Boombox from './components/Boombox';
import TrackList from './components/TrackList';
import YouTubePlayer from './components/YouTubePlayer';
import { useYouTubePlayer } from './hooks/useYouTubePlayer';

function App() {
  const {
    state,
    togglePlay,
    next,
    prev,
    seekTo,
    setVolume,
    selectTrack,
    containerId,
  } = useYouTubePlayer();

  return (
    <div className="min-h-dvh flex flex-col bg-ut-bg">
      <Header />

      <main className="flex-1 flex flex-col lg:flex-row gap-0">
        {/* Left: Boombox + YouTube Player */}
        <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-10 gap-6">
          <Boombox
            state={state}
            onTogglePlay={togglePlay}
            onNext={next}
            onPrev={prev}
            onSeek={seekTo}
            onVolumeChange={setVolume}
          />
          <YouTubePlayer containerId={containerId} />
        </div>

        {/* Right: Track list */}
        <aside className="w-full lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-ut-border bg-ut-surface/40 backdrop-blur-sm flex flex-col">
          <TrackList state={state} onSelectTrack={selectTrack} />
        </aside>
      </main>

      {/* Footer */}
      <footer className="text-center py-3 text-xs font-mono text-ut-text-muted/40 border-t border-ut-border">
        Urban Theka © {new Date().getFullYear()} — Built with ❤️ & Beats
      </footer>
    </div>
  );
}

export default App;
