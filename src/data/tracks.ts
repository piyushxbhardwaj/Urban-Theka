import type { Track } from '../types';

export const PLAYLIST_LINKS = [
  { id: '1', label: 'Urban Theka 01', url: 'https://open.spotify.com/playlist/6aKVKhsqogARQI5vH2eqYz' },
  { id: '2', label: 'Urban Theka 02', url: 'https://open.spotify.com/playlist/3DIzkYqn0Y4yIb0MsnqNK2' },
  { id: '3', label: 'Urban Theka 03', url: 'https://open.spotify.com/playlist/59J7oGJ0I46TfVh1gKd5Lt' },
];

export const INITIAL_TRACKS: Track[] = [
  {
    id: 'track-1',
    title: 'Desi Vibe (Radio Edit)',
    artist: 'Urban Theka Artist',
    album: 'Theka Classics Vol. 1',
    audioUrl: '/audio/track1.mp3',
    durationMs: 215000,
  },
  {
    id: 'track-2',
    title: 'Amritsar Morning',
    artist: 'Majha Beats',
    album: 'Punjab Vibes',
    audioUrl: '/audio/track2.mp3',
    durationMs: 184000,
  },
  {
    id: 'track-3',
    title: 'Patiala Peg',
    artist: 'Diljit Dosanjh (Cover)',
    album: 'Party Anthem',
    audioUrl: '/audio/track3.mp3',
    durationMs: 242000,
  },
  {
    id: 'track-4',
    title: 'Gully Rhythm',
    artist: 'Mumbai Underground',
    album: 'Street Soul',
    audioUrl: '/audio/track4.mp3',
    durationMs: 198000,
  },
];
