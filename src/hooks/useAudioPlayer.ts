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

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const historyRef = useRef<Track[]>([]);
  const pendingPlayRef = useRef(false);
  const loadedUrlRef = useRef<string | null>(null);
  const nextRef = useRef<() => void>(() => {});

  const [tracks] = useState<Track[]>(CATALOG);
  const [queue, setQueue] = useState<Track[]>(CATALOG);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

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

  // Mutable snapshot of the latest state so stable event listeners and
  // callbacks never read stale closures.
  const stateRef = useRef({ queue, currentTrackIndex, repeat, shuffle, radioMode, playing, progress });
  useEffect(() => {
    stateRef.current = {
      queue,
      currentTrackIndex,
      repeat,
      shuffle,
      radioMode,
      playing,
      progress,
    };
  }, [queue, currentTrackIndex, repeat, shuffle, radioMode, playing, progress]);

  // Keep the audio "ended" listener pointing at the latest `next` impl.
  useEffect(() => {
    nextRef.current = next;
  });

  const loadTrack = useCallback(
    (track: Track) => {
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
    },
    [tracks],
  );

  // Audio element lifecycle
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const onPlay = () => {
      setPlaying(true);
      setLoading(false);
      setError(null);
    };
    const onPause = () => setPlaying(false);
    const onWaiting = () => setLoading(true);
    const onCanPlay = () => setLoading(false);
    const onPlaying = () => {
      setPlaying(true);
      setLoading(false);
    };
    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoadedMetadata = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => nextRef.current();
    const onError = () => {
      if (!audio.src) return;
      setError('Track unavailable');
      setPlaying(false);
      setLoading(false);
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
      loadedUrlRef.current = null;
    };
  }, []);

  // Sync current track to the audio element.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (loadedUrlRef.current === currentTrack.audioUrl) return;
    loadedUrlRef.current = currentTrack.audioUrl;
    setLoading(true);
    setError(null);
    setProgress(0);
    audio.src = currentTrack.audioUrl;
    audio.load();

    const shouldPlay = stateRef.current.playing || pendingPlayRef.current;
    if (shouldPlay) {
      pendingPlayRef.current = false;
      audio
        .play()
        .then(() => setError(null))
        .catch((err: unknown) => {
          setPlaying(false);
          if (err instanceof DOMException && err.name === 'NotSupportedError') {
            setError('Track unavailable');
          } else {
            setError('Playback failed. Tap play to retry.');
          }
        });
    }
  }, [currentTrack]);

  // Sync volume + mute.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume / 100;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setError(null))
      .catch((err: unknown) => {
        setPlaying(false);
        if (err instanceof DOMException && err.name === 'NotSupportedError') {
          setError('Track unavailable');
        } else {
          setError('Playback failed. Tap play to retry.');
        }
      });
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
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
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        void audio.play().catch(() => setPlaying(false));
      }
      setProgress(0);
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
    const audio = audioRef.current;

    // Restart the current song if we are more than 3s in.
    if (audio && p > 3) {
      audio.currentTime = 0;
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
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = seconds;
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
          seek(Math.min(stateRef.current.progress + 5, duration));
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
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, seek, duration, volume, setVolume, toggleMute, next, previous, toggleShuffle, toggleRepeat, toggleRadio]);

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
    currentTrack,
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
