import type { PlaylistLink, Track } from '../types';

export const PLAYLIST_LINKS: PlaylistLink[] = [
  {
    id: 'ut-01',
    label: 'Urban Theka 01',
    url: 'https://open.spotify.com/playlist/6aKVKhsqogARQI5vH2eqYz',
  },
  {
    id: 'ut-02',
    label: 'Urban Theka 02',
    url: 'https://open.spotify.com/playlist/3DIzkYqn0Y4yIb0MsnqNK2',
  },
  {
    id: 'ut-03',
    label: 'Urban Theka 03',
    url: 'https://open.spotify.com/playlist/59J7oGJ0I46TfVh1gKd5Lt',
  },
];

/**
 * Track catalog for the Urban Theka radio.
 *
 * The current entries are ORIGINAL SYNTHETIC DEMO TRACKS generated in-project
 * (scripts/gen-demo-tracks.mjs) — no real songs, artists, melodies, lyrics,
 * samples, or copyrighted recordings. Each entry is marked `isDemo: true`.
 *
 * To use properly licensed music later:
 *   1. Put the licensed file in public/audio/punjabi/ or public/audio/haryanvi/.
 *   2. Update (or delete) the matching entry below — swap `title`, `artist`,
 *      `year`, and `audioUrl`, and drop the `isDemo` flag.
 * Nothing else in the app needs to change.
 */
export const CATALOG: Track[] = [
  {
    id: 'pb-01',
    title: 'Dhol Groove — Bhangra Demo 01',
    artist: 'Urban Theka Synth (Demo)',
    language: 'Punjabi',
    category: 'Punjabi Bhangra',
    year: '2026',
    audioUrl: '/audio/punjabi/demo-bhangra-01.mp3',
    isDemo: true,
  },
  {
    id: 'pb-02',
    title: 'Folk Field — Demo Loop 02',
    artist: 'Urban Theka Synth (Demo)',
    language: 'Punjabi',
    category: 'Punjabi Folk',
    year: '2026',
    audioUrl: '/audio/punjabi/demo-folk-02.mp3',
    isDemo: true,
  },
  {
    id: 'pb-03',
    title: 'Party Pulse — Demo Groove 03',
    artist: 'Theka Test Unit (Demo)',
    language: 'Punjabi',
    category: 'Punjabi Party',
    year: '2026',
    audioUrl: '/audio/punjabi/demo-party-03.mp3',
    isDemo: true,
  },
  {
    id: 'pb-04',
    title: 'Street Riff — Hip-Hop Demo 04',
    artist: 'Theka Test Unit (Demo)',
    language: 'Punjabi',
    category: 'Punjabi Hip-Hop',
    year: '2026',
    audioUrl: '/audio/punjabi/demo-hiphop-04.mp3',
    isDemo: true,
  },
  {
    id: 'pb-05',
    title: 'Slow Drone — Love Demo 05',
    artist: 'Synthetic Theka Band (Demo)',
    language: 'Punjabi',
    category: 'Punjabi Love',
    year: '2026',
    audioUrl: '/audio/punjabi/demo-love-05.mp3',
    isDemo: true,
  },
  {
    id: 'pb-06',
    title: 'Warm Pulse — Classic Demo 06',
    artist: 'Synthetic Theka Band (Demo)',
    language: 'Punjabi',
    category: 'Punjabi Classics',
    year: '2026',
    audioUrl: '/audio/punjabi/demo-classic-06.mp3',
    isDemo: true,
  },
  {
    id: 'hy-01',
    title: 'Dance Floor — Haryanvi Demo 01',
    artist: 'Theka Synth Studio (Demo)',
    language: 'Haryanvi',
    category: 'Haryanvi Dance',
    year: '2026',
    audioUrl: '/audio/haryanvi/demo-dance-01.mp3',
    isDemo: true,
  },
  {
    id: 'hy-02',
    title: 'Field Song — Haryanvi Demo 02',
    artist: 'Theka Synth Studio (Demo)',
    language: 'Haryanvi',
    category: 'Haryanvi Folk',
    year: '2026',
    audioUrl: '/audio/haryanvi/demo-folk-02.mp3',
    isDemo: true,
  },
  {
    id: 'hy-03',
    title: 'Crowd Cheer — Party Demo 03',
    artist: 'Synthetic Theka Band (Demo)',
    language: 'Haryanvi',
    category: 'Haryanvi Party',
    year: '2026',
    audioUrl: '/audio/haryanvi/demo-party-03.mp3',
    isDemo: true,
  },
  {
    id: 'hy-04',
    title: 'Old Mood — Classic Demo 04',
    artist: 'Synthetic Theka Band (Demo)',
    language: 'Haryanvi',
    category: 'Haryanvi Classics',
    year: '2026',
    audioUrl: '/audio/haryanvi/demo-classic-04.mp3',
    isDemo: true,
  },
  {
    id: 'hy-05',
    title: 'Dholak Fun — Party Demo 05',
    artist: 'Urban Theka Synth (Demo)',
    language: 'Haryanvi',
    category: 'Haryanvi Party',
    year: '2026',
    audioUrl: '/audio/haryanvi/demo-party-05.mp3',
    isDemo: true,
  },
  {
    id: 'hy-06',
    title: 'Street Beat — Desi Demo 06',
    artist: 'Urban Theka Synth (Demo)',
    language: 'Haryanvi',
    category: 'Haryanvi Desi',
    year: '2026',
    audioUrl: '/audio/haryanvi/demo-desi-06.mp3',
    isDemo: true,
  },
];

export const INITIAL_TRACKS: Track[] = CATALOG;
