export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  artwork?: string;
  audioUrl: string;
  durationMs: number;
}

export interface PlayerState {
  currentTrackIndex: number;
  playing: boolean;
  volume: number;
  progress: number;
  duration: number;
  isMuted: boolean;
  error: string | null;
}
