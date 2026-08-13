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
 * NOTE: The `audioUrl` values point to the folders the project ships with:
 *   - public/audio/punjabi/
 *   - public/audio/haryanvi/
 *
 * No audio files ship with the repository yet, so none of these tracks are
 * playable until a file is dropped at the matching path (see README).
 * The player handles missing files gracefully with a "Track unavailable"
 * message and lets visitors skip to the next track.
 */
export const CATALOG: Track[] = [
  {
    id: 'pb-01',
    title: 'Gidde Vich Aaja',
    artist: 'Jazzy B',
    language: 'Punjabi',
    category: 'Punjabi Bhangra',
    year: '2002',
    audioUrl: '/audio/punjabi/gidde-vich-aaja.mp3',
  },
  {
    id: 'pb-02',
    title: 'Laung Gawacha',
    artist: 'Amrit Maan',
    language: 'Punjabi',
    category: 'Punjabi Folk',
    year: '2015',
    audioUrl: '/audio/punjabi/laung-gawacha.mp3',
  },
  {
    id: 'pb-03',
    title: 'Patiala Peg',
    artist: 'Diljit Dosanjh',
    language: 'Punjabi',
    category: 'Punjabi Party',
    year: '2014',
    audioUrl: '/audio/punjabi/patiala-peg.mp3',
  },
  {
    id: 'pb-04',
    title: 'Jatt Di Clip',
    artist: 'Karan Aujla',
    language: 'Punjabi',
    category: 'Punjabi Hip-Hop',
    year: '2017',
    audioUrl: '/audio/punjabi/jatt-di-clip.mp3',
  },
  {
    id: 'pb-05',
    title: 'Kala Shah Kala',
    artist: 'B Praak',
    language: 'Punjabi',
    category: 'Punjabi Love',
    year: '2019',
    audioUrl: '/audio/punjabi/kala-shah-kala.mp3',
  },
  {
    id: 'pb-06',
    title: 'Truck Horn',
    artist: 'Jazzy B',
    language: 'Punjabi',
    category: 'Punjabi Classics',
    year: '2003',
    audioUrl: '/audio/punjabi/truck-horn.mp3',
  },
  {
    id: 'hy-01',
    title: 'Hukka',
    artist: 'Raju Punjabi',
    language: 'Haryanvi',
    category: 'Haryanvi Dance',
    year: '2010',
    audioUrl: '/audio/haryanvi/hukka.mp3',
  },
  {
    id: 'hy-02',
    title: 'Teeja',
    artist: 'Raju Punjabi',
    language: 'Haryanvi',
    category: 'Haryanvi Folk',
    year: '2009',
    audioUrl: '/audio/haryanvi/teeja.mp3',
  },
  {
    id: 'hy-03',
    title: 'Daaru Wargi',
    artist: 'Angrej Ali',
    language: 'Haryanvi',
    category: 'Haryanvi Party',
    year: '2015',
    audioUrl: '/audio/haryanvi/daaru-wargi.mp3',
  },
  {
    id: 'hy-04',
    title: 'Aankh Maare',
    artist: 'Angrej Ali',
    language: 'Haryanvi',
    category: 'Haryanvi Classics',
    year: '2013',
    audioUrl: '/audio/haryanvi/aankh-maare.mp3',
  },
  {
    id: 'hy-05',
    title: 'Kala Doriya',
    artist: 'Renuka Panwar',
    language: 'Haryanvi',
    category: 'Haryanvi Party',
    year: '2022',
    audioUrl: '/audio/haryanvi/kala-doriya.mp3',
  },
  {
    id: 'hy-06',
    title: 'Gormint',
    artist: 'MC Square',
    language: 'Haryanvi',
    category: 'Haryanvi Desi',
    year: '2021',
    audioUrl: '/audio/haryanvi/gormint.mp3',
  },
];

export const INITIAL_TRACKS: Track[] = CATALOG;
