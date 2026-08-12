

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_TRACKS } from '../data/tracks';
import type { PlayerState, Track } from '../types';

function fisherYatesShuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const [tracks] = useState<Track[]>(INITIAL_TRACKS);
  const [queue, setQueue] = useState<Track[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(-1);
  
  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const currentTrack = useMemo(() => {
    if (currentTrackIndex < 0 || currentTrackIndex >= queue.length) return null;
    return queue[currentTrackIndex];
  }, [queue, currentTrackIndex]);

  // Initialize queue
  useEffect(() => {
    const shuffled = fisherYatesShuffle(tracks);
    setQueue(shuffled);
    if (shuffled.length > 0) {
      setCurrentTrackIndex(0);
    }
  }, [tracks]);

  // Audio setup
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleTimeUpdate = () => setProgress(audio.currentTime);
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setError(null);
    };
    const handleEnded = () => {
      next();
    };
    const handleError = () => {
      if (audio.src) {
        setError('Audio file not found or failed to load.');
        setPlaying(false);
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Sync track to audio element
  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    
    const wasPlaying = playing;
    audioRef.current.src = currentTrack.audioUrl;
    audioRef.current.load();
    
    if (wasPlaying) {
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked until user interaction
        setPlaying(false);
      });
    }
  }, [currentTrack]);

  // Sync volume
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  const play = useCallback(async () => {
    try {
      await audioRef.current?.play();
      setError(null);
    } catch (e) {
      setError('Playback failed. Please interact with the page first.');
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const togglePlay = useCallback(async () => {
    if (playing) {
      pause();
    } else {
      await play();
    }
  }, [playing, pause, play]);

  const next = useCallback(() => {
    if (queue.length === 0) return;
    if (currentTrackIndex + 1 >= queue.length) {
      // Reshuffle and start over
      const reshuffled = fisherYatesShuffle(tracks);
      setQueue(reshuffled);
      setCurrentTrackIndex(0);
    } else {
      setCurrentTrackIndex(prev => prev + 1);
    }
  }, [currentTrackIndex, queue.length, tracks]);

  const previous = useCallback(() => {
    if (queue.length === 0) return;
    if (currentTrackIndex <= 0) {
      setCurrentTrackIndex(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
    } else {
      setCurrentTrackIndex(prev => prev - 1);
    }
  }, [currentTrackIndex, queue.length]);

  const seek = useCallback((seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = seconds;
    setProgress(seconds);
  }, []);

  const setVolume = useCallback((val: number) => {
    setVolumeState(Math.max(0, Math.min(100, val)));
    if (val > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  const selectTrack = useCallback((index: number) => {
    if (index >= 0 && index < queue.length) {
      setCurrentTrackIndex(index);
      setPlaying(true);
    }
  }, [queue.length]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          void togglePlay();
          break;
        case 'ArrowRight':
          seek(Math.min(duration, progress + 5));
          break;
        case 'ArrowLeft':
          seek(Math.max(0, progress - 5));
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
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, seek, duration, progress, setVolume, volume, toggleMute, next, previous]);

  const state: PlayerState = useMemo(() => ({
    currentTrackIndex,
    playing,
    volume,
    progress,
    duration,
    isMuted,
    error,
  }), [currentTrackIndex, playing, volume, progress, duration, isMuted, error]);

  return {
    state,
    tracks: queue,
    currentTrack,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
    selectTrack,
  };
}
