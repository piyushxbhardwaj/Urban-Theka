import { useCallback, useEffect, useRef, useState } from 'react';
import type { PlayerState } from '../types';
import { YT_STATE } from '../types';
import { tracks } from '../data/tracks';

/* ------------------------------------------------------------------ */
/*  Global YT IFrame API loader                                        */
/* ------------------------------------------------------------------ */

let ytApiLoaded = false;
let ytApiLoading = false;
const ytApiCallbacks: Array<() => void> = [];

function loadYouTubeApi(): Promise<void> {
  if (ytApiLoaded) return Promise.resolve();

  return new Promise((resolve) => {
    ytApiCallbacks.push(resolve);

    if (ytApiLoading) return;            // another caller is already loading
    ytApiLoading = true;

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(script);

    // The YT API calls this global when ready
    (window as any).onYouTubeIframeAPIReady = () => {
      ytApiLoaded = true;
      ytApiCallbacks.forEach((cb) => cb());
      ytApiCallbacks.length = 0;
    };
  });
}

/* ------------------------------------------------------------------ */
/*  Hook                                                               */
/* ------------------------------------------------------------------ */

const INITIAL_VOLUME = 70;

export interface UseYouTubePlayerReturn {
  state: PlayerState;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seekTo: (seconds: number) => void;
  setVolume: (vol: number) => void;
  selectTrack: (index: number) => void;
  containerId: string;
}

export function useYouTubePlayer(): UseYouTubePlayerReturn {
  const containerId = 'yt-player-container';

  const playerRef = useRef<any>(null);          // YT.Player instance
  const progressTimer = useRef<number | null>(null);

  const [state, setState] = useState<PlayerState>({
    currentTrackIndex: 0,
    playerReady: false,
    playing: false,
    volume: INITIAL_VOLUME,
    progress: 0,
    duration: 0,
    error: null,
  });

  // Keep a mutable ref so callbacks always see latest state
  const stateRef = useRef(state);
  stateRef.current = state;

  /* ---- progress polling ---- */

  const startProgressPolling = useCallback(() => {
    stopProgressPolling();
    progressTimer.current = window.setInterval(() => {
      const p = playerRef.current;
      if (!p || typeof p.getCurrentTime !== 'function') return;
      setState((s) => ({
        ...s,
        progress: p.getCurrentTime() ?? 0,
        duration: p.getDuration() ?? 0,
      }));
    }, 250);
  }, []);

  const stopProgressPolling = useCallback(() => {
    if (progressTimer.current !== null) {
      clearInterval(progressTimer.current);
      progressTimer.current = null;
    }
  }, []);

  /* ---- YT event handlers ---- */

  const onReady = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    p.setVolume(INITIAL_VOLUME);
    setState((s) => ({
      ...s,
      playerReady: true,
      duration: p.getDuration?.() ?? 0,
    }));
  }, []);

  const onStateChange = useCallback(
    (event: any) => {
      const ytState: number = event.data;

      switch (ytState) {
        case YT_STATE.PLAYING:
          setState((s) => ({ ...s, playing: true, error: null }));
          startProgressPolling();
          break;

        case YT_STATE.PAUSED:
          setState((s) => ({ ...s, playing: false }));
          stopProgressPolling();
          break;

        case YT_STATE.ENDED: {
          stopProgressPolling();
          // auto-advance
          const nextIndex =
            (stateRef.current.currentTrackIndex + 1) % tracks.length;
          setState((s) => ({
            ...s,
            playing: false,
            currentTrackIndex: nextIndex,
            progress: 0,
          }));
          playerRef.current?.loadVideoById(tracks[nextIndex].videoId);
          break;
        }

        case YT_STATE.BUFFERING:
          break;

        case YT_STATE.CUED:
          setState((s) => ({
            ...s,
            duration: playerRef.current?.getDuration?.() ?? 0,
          }));
          break;

        default:
          break;
      }
    },
    [startProgressPolling, stopProgressPolling],
  );

  const onError = useCallback(
    (event: any) => {
      const code: number = event.data;
      let message = 'Track unavailable';
      if (code === 101 || code === 150)
        message = 'Track unavailable — embedding disabled';
      else if (code === 100) message = 'Track not found';

      setState((s) => ({ ...s, playing: false, error: message }));
      stopProgressPolling();
    },
    [stopProgressPolling],
  );

  /* ---- initialise player once ---- */

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled) return;

      const track = tracks[stateRef.current.currentTrackIndex];

      playerRef.current = new (window as any).YT.Player(containerId, {
        height: '180',
        width: '320',
        videoId: track.videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady,
          onStateChange,
          onError,
        },
      });
    });

    return () => {
      cancelled = true;
      stopProgressPolling();
      // Don't destroy player — it's a singleton
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- public controls ---- */

  const play = useCallback(() => {
    playerRef.current?.playVideo();
  }, []);

  const pause = useCallback(() => {
    playerRef.current?.pauseVideo();
  }, []);

  const togglePlay = useCallback(() => {
    if (stateRef.current.playing) {
      playerRef.current?.pauseVideo();
    } else {
      playerRef.current?.playVideo();
    }
  }, []);

  const selectTrack = useCallback((index: number) => {
    if (index < 0 || index >= tracks.length) return;
    setState((s) => ({
      ...s,
      currentTrackIndex: index,
      progress: 0,
      error: null,
    }));
    playerRef.current?.loadVideoById(tracks[index].videoId);
  }, []);

  const next = useCallback(() => {
    const nextIndex =
      (stateRef.current.currentTrackIndex + 1) % tracks.length;
    selectTrack(nextIndex);
  }, [selectTrack]);

  const prev = useCallback(() => {
    const prevIndex =
      (stateRef.current.currentTrackIndex - 1 + tracks.length) %
      tracks.length;
    selectTrack(prevIndex);
  }, [selectTrack]);

  const seekTo = useCallback((seconds: number) => {
    playerRef.current?.seekTo(seconds, true);
    setState((s) => ({ ...s, progress: seconds }));
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(100, vol));
    playerRef.current?.setVolume(clamped);
    setState((s) => ({ ...s, volume: clamped }));
  }, []);

  return {
    state,
    play,
    pause,
    togglePlay,
    next,
    prev,
    seekTo,
    setVolume,
    selectTrack,
    containerId,
  };
}
