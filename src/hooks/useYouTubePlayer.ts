import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATALOG } from '../data/tracks';
import type { PlayerState, RepeatMode, Track } from '../types';

function fisherYatesShuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Build a shuffled queue that keeps `first` (if any) at the head so the same
 * song is never immediately repeated.
 */
function shuffledQueue(tracks: Track[], first?: Track | null): Track[] {
  const rest = tracks.filter((t) => t.id !== first?.id);
  const head = first ?? tracks[0] ?? null;
  return head ? [head, ...fisherYatesShuffle(rest)] : fisherYatesShuffle(rest);
}

/** True for the YouTube player error codes that mean "this video can't play here". */
function isUnplayableError(code: number): boolean {
  return code === 100 || code === 101 || code === 150;
}

/** Idempotent loader for the official YouTube IFrame Player API script. */
let apiPromise: Promise<void> | null = null;

function loadYouTubeIframeApi(): Promise<void> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<void>((resolve) => {
    const existing = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      existing?.();
      resolve();
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  });
  return apiPromise;
}

/**
 * Custom YouTube player hook.
 *
 * Plays the official YouTube IFrame Player API through a hidden player and
 * exposes the same API surface as the previous HTML5-audio hook so the rest
 * of the app (Boombox, controls, keyboard shortcuts) keeps working unchanged.
 */
export function useYouTubePlayer() {
  const playerRef = useRef<YT.Player | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const readyRef = useRef(false);
  const historyRef = useRef<Track[]>([]);
  const pendingPlayRef = useRef(false);
  const nextRef = useRef<() => void>(() => {});
  const playlistRef = useRef(false);

  const [tracks] = useState<Track[]>(CATALOG);
  const [queue, setQueue] = useState<Track[]>(CATALOG);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [liveVideo, setLiveVideo] = useState<{ title?: string; author?: string } | null>(null);

  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('off');
  const [radioMode, setRadioMode] = useState(false);

  const currentTrack = useMemo(() => {
    if (currentTrackIndex < 0 || currentTrackIndex >= queue.length) return null;
    return queue[currentTrackIndex];
  }, [queue, currentTrackIndex]);

  // Display track: when a playlist is playing, surface the live video's title/artist.
  const displayTrack = useMemo<Track | null>(() => {
    if (!currentTrack) return null;
    if (currentTrack.playlistId && liveVideo?.title) {
      return {
        ...currentTrack,
        title: liveVideo.title,
        artist: liveVideo.author ?? currentTrack.artist,
        youtubeId: undefined,
      };
    }
    return currentTrack;
  }, [currentTrack, liveVideo]);

  // Mutable snapshot of the latest state so stable event listeners and
  // callbacks never read stale closures.
  const stateRef = useRef({ queue, currentTrackIndex, repeat, shuffle, radioMode, playing, progress, duration, volume, isMuted });
  useEffect(() => {
    stateRef.current = {
      queue,
      currentTrackIndex,
      repeat,
      shuffle,
      radioMode,
      playing,
      progress,
      duration,
      volume,
      isMuted,
    };
  }, [queue, currentTrackIndex, repeat, shuffle, radioMode, playing, progress, duration, volume, isMuted]);

  // Keep the "ended" handler pointing at the latest `next` impl.
  useEffect(() => {
    nextRef.current = next;
  });

  // Create the hidden YouTube player host once.
  useEffect(() => {
    const host = document.createElement('div');
    host.id = 'panchayat-youtube-host';
    host.setAttribute('aria-hidden', 'true');
    Object.assign(host.style, {
      position: 'fixed',
      left: '-9999px',
      top: '0',
      width: '1px',
      height: '1px',
      opacity: '0',
      pointerEvents: 'none',
      overflow: 'hidden',
    });
    document.body.appendChild(host);
    hostRef.current = host;

    let cancelled = false;

    const onPlayerReady = () => {
      if (cancelled) return;
      const player = playerRef.current;
      if (!player) return;
      readyRef.current = true;
      player.setVolume(stateRef.current.volume);
      if (stateRef.current.isMuted) player.mute();
      else player.unMute();

      const current = stateRef.current.queue[stateRef.current.currentTrackIndex] ?? null;
      if (current) {
        if (current.playlistId) {
          playlistRef.current = true;
          player.loadPlaylist({ list: current.playlistId, listType: 'playlist' });
        } else if (current.youtubeId) {
          playlistRef.current = false;
          player.loadVideoById(current.youtubeId);
        }
        if (stateRef.current.playing || pendingPlayRef.current) {
          pendingPlayRef.current = false;
          player.playVideo();
        }
      }
    };

    const onStateChange = (event: { data: number }) => {
      if (cancelled) return;
      const player = playerRef.current;
      switch (event.data) {
        case YT.PlayerState.PLAYING:
          setPlaying(true);
          setLoading(false);
          setError(null);
          if (player) setDuration(player.getDuration() || 0);
          break;
        case YT.PlayerState.PAUSED:
          setPlaying(false);
          setLoading(false);
          break;
        case YT.PlayerState.BUFFERING:
          setLoading(true);
          break;
        case YT.PlayerState.ENDED:
          setPlaying(false);
          if (playlistRef.current) {
            // Whole playlist finished: restart unless repeat is 'off'.
            if (stateRef.current.repeat !== 'off') playerRef.current?.playVideo();
          } else {
            nextRef.current();
          }
          break;
        case YT.PlayerState.UNSTARTED:
        case YT.PlayerState.CUED:
          setLoading(false);
          break;
        default:
          break;
      }
    };

    const onError = (event: { data: number }) => {
      if (cancelled) return;
      setLoading(false);
      setPlaying(false);
      if (isUnplayableError(event.data)) {
        setError('Video unavailable. Skipping to next track.');
        // Give the message a moment to be seen, then auto-advance.
        window.setTimeout(() => nextRef.current(), 1200);
      } else {
        setError('Playback failed. Tap play to retry.');
      }
    };

    const init = () => {
      if (cancelled) return;
      const player = new YT.Player(host, {
        width: '1',
        height: '1',
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: onPlayerReady,
          onStateChange,
          onError,
        },
      });
      playerRef.current = player;
    };

    loadYouTubeIframeApi()
      .then(init)
      .catch(() => {
        if (!cancelled) setError('Could not load the YouTube player.');
      });

    return () => {
      cancelled = true;
      readyRef.current = false;
      try {
        playerRef.current?.destroy();
      } catch {
        // already destroyed
      }
      playerRef.current = null;
      host.remove();
      hostRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadTrack = useCallback((track: Track) => {
    if (!track) return;
    const { queue: currentQueue } = stateRef.current;
    let index = currentQueue.findIndex((t) => t.id === track.id);
    if (index === -1) {
      setQueue(shuffledQueue(tracks, track));
      index = 0;
    }
    setCurrentTrackIndex(index);
    setProgress(0);
    setDuration(0);
    setError(null);
    setLoading(true);
  }, [tracks]);

  // Drive the YouTube player whenever the current track changes.
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current || !currentTrack) return;
    setLoading(true);
    setError(null);
    setProgress(0);
    setDuration(0);
    setLiveVideo(null);
    if (currentTrack.playlistId) {
      playlistRef.current = true;
      player.loadPlaylist({ list: currentTrack.playlistId, listType: 'playlist' });
    } else if (currentTrack.youtubeId) {
      playlistRef.current = false;
      player.loadVideoById(currentTrack.youtubeId);
    } else {
      playlistRef.current = false;
      return;
    }
    const shouldPlay = stateRef.current.playing || pendingPlayRef.current;
    pendingPlayRef.current = false;
    if (shouldPlay) player.playVideo();
  }, [currentTrack]);

  // Poll time progress + duration from the player while playing.
  useEffect(() => {
    const id = window.setInterval(() => {
      const player = playerRef.current;
      const { playing: isPlaying } = stateRef.current;
      if (!player || !isPlaying) return;
      try {
        setProgress(player.getCurrentTime());
        const dur = player.getDuration();
        if (Number.isFinite(dur) && dur > 0) setDuration(dur);
        if (playlistRef.current) {
          const data = player.getVideoData();
          if (data?.title) setLiveVideo({ title: data.title, author: data.author });
        }
      } catch {
        // ignore transient player errors during polling
      }
    }, 500);
    return () => window.clearInterval(id);
  }, []);

  // Sync volume + mute to the player.
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    player.setVolume(volume);
    if (isMuted) player.mute();
    else player.unMute();
  }, [volume, isMuted]);

  const play = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) {
      pendingPlayRef.current = true;
      return;
    }
    player.playVideo();
    setError(null);
  }, []);

  const pause = useCallback(() => {
    pendingPlayRef.current = false;
    playerRef.current?.pauseVideo();
  }, []);

  const togglePlay = useCallback(() => {
    if (stateRef.current.playing) pause();
    else play();
  }, [pause, play]);

  const next = useCallback(() => {
    const { queue: q, currentTrackIndex: i, repeat: r, shuffle: sh, radioMode: ra } = stateRef.current;
    if (q.length === 0) return;
    const current = q[i] ?? null;

    if (r === 'one' && current) {
      const player = playerRef.current;
      if (player && readyRef.current) {
        player.seekTo(0, true);
        player.playVideo();
      }
      setProgress(0);
      return;
    }

    if (playlistRef.current) {
      // The YouTube player owns the playlist queue — just step within it.
      if (current) historyRef.current.push(current);
      playerRef.current?.nextVideo();
      setProgress(0);
      setError(null);
      return;
    }

    if (ra) {
      const candidates = tracks.filter((t) => t.id !== current?.id);
      const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? tracks[0];
      if (current) historyRef.current.push(current);
      if (pick) loadTrack(pick);
      return;
    }

    if (i + 1 < q.length) {
      if (current) historyRef.current.push(current);
      setCurrentTrackIndex(i + 1);
      setProgress(0);
      setError(null);
      setLoading(true);
      return;
    }

    // Reached the end of the queue: keep the party going.
    if (current) historyRef.current.push(current);
    if (sh) {
      setQueue(shuffledQueue(tracks, current));
      setCurrentTrackIndex(0);
    } else {
      setCurrentTrackIndex(0);
    }
    setProgress(0);
    setError(null);
    setLoading(true);
  }, [loadTrack, tracks]);

  const previous = useCallback(() => {
    const { queue: q, currentTrackIndex: i, progress: p } = stateRef.current;
    if (q.length === 0) return;
    const player = playerRef.current;

    // Restart the current song if we are more than 3s in.
    if (player && readyRef.current && p > 3) {
      player.seekTo(0, true);
      setProgress(0);
      return;
    }

    if (playlistRef.current) {
      // The YouTube player owns the playlist queue — step back within it.
      player?.previousVideo();
      setProgress(0);
      return;
    }

    const history = historyRef.current;
    if (history.length > 0) {
      const prevTrack = history.pop();
      if (prevTrack) loadTrack(prevTrack);
      return;
    }

    if (i > 0) {
      setCurrentTrackIndex(i - 1);
      setProgress(0);
      setError(null);
      setLoading(true);
    } else {
      setCurrentTrackIndex(0);
      setProgress(0);
    }
  }, [loadTrack]);

  const seek = useCallback((seconds: number) => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    player.seekTo(seconds, true);
    setProgress(seconds);
  }, []);

  const setVolume = useCallback((value: number) => {
    setVolumeState(Math.max(0, Math.min(100, value)));
    if (value > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const toggleShuffle = useCallback(() => {
    const nextShuffle = !shuffle;
    const current = stateRef.current.queue[stateRef.current.currentTrackIndex] ?? null;
    if (nextShuffle) {
      setQueue(shuffledQueue(tracks, current));
      setCurrentTrackIndex(0);
    } else {
      setQueue(tracks);
      setCurrentTrackIndex(current ? tracks.findIndex((t) => t.id === current.id) : 0);
    }
    setShuffle(nextShuffle);
  }, [shuffle, tracks]);

  const toggleRepeat = useCallback(() => {
    setRepeat((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'));
  }, []);

  const toggleRadio = useCallback(() => {
    const nextRadio = !radioMode;
    const current = stateRef.current.queue[stateRef.current.currentTrackIndex] ?? null;
    if (nextRadio) {
      setQueue(shuffledQueue(tracks, current));
      setCurrentTrackIndex(0);
    } else {
      setQueue(tracks);
      setCurrentTrackIndex(current ? tracks.findIndex((t) => t.id === current.id) : 0);
    }
    setRadioMode(nextRadio);
  }, [radioMode, tracks]);

  const selectTrack = useCallback(
    (track: Track) => {
      if (!track) return;
      const { queue: q, currentTrackIndex: i, playing: wasPlaying } = stateRef.current;
      const current = q[i] ?? null;
      if (current && current.id !== track.id) historyRef.current.push(current);
      if (!wasPlaying) pendingPlayRef.current = true;
      loadTrack(track);
    },
    [loadTrack],
  );

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          seek(Math.min(stateRef.current.progress + 5, stateRef.current.duration));
          break;
        case 'ArrowLeft':
          seek(Math.max(0, stateRef.current.progress - 5));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolume(Math.min(100, volume + 5));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolume(Math.max(0, volume - 5));
          break;
        case 'KeyM':
          toggleMute();
          break;
        case 'KeyN':
          next();
          break;
        case 'KeyP':
          previous();
          break;
        case 'KeyS':
          toggleShuffle();
          break;
        case 'KeyR':
          toggleRepeat();
          break;
        case 'KeyD':
          toggleRadio();
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, seek, volume, setVolume, toggleMute, next, previous, toggleShuffle, toggleRepeat, toggleRadio]);

  const state: PlayerState = useMemo(
    () => ({
      currentTrackIndex,
      playing,
      volume,
      progress,
      duration,
      isMuted,
      shuffle,
      repeat,
      radioMode,
      loading,
      error,
    }),
    [currentTrackIndex, playing, volume, progress, duration, isMuted, shuffle, repeat, radioMode, loading, error],
  );

  return {
    state,
    tracks,
    currentTrack: displayTrack,
    play,
    pause,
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
  };
}
