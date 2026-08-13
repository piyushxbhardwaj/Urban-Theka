export type Language = 'Punjabi' | 'Haryanvi';

export type Category =
  | 'Punjabi Classics'
  | 'Punjabi Folk'
  | 'Punjabi Bhangra'
  | 'Punjabi Love'
  | 'Punjabi Party'
  | 'Punjabi Hip-Hop'
  | 'Haryanvi Classics'
  | 'Haryanvi Folk'
  | 'Haryanvi Dance'
  | 'Haryanvi Party'
  | 'Haryanvi Desi';

export interface Track {
  id: string;
  title: string;
  artist: string;
  language: Language;
  category: Category;
  year?: string;
  artwork?: string;
  /** Official YouTube video ID played via the IFrame Player API. */
  youtubeId?: string;
  /** Optional official YouTube playlist ID. When set, the whole playlist plays. */
  playlistId?: string;
}

export type RepeatMode = 'off' | 'all' | 'one';

export interface PlayerState {
  currentTrackIndex: number;
  playing: boolean;
  volume: number;
  progress: number;
  duration: number;
  isMuted: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  radioMode: boolean;
  loading: boolean;
  error: string | null;
}

export interface PlaylistLink {
  id: string;
  label: string;
  url: string;
}
