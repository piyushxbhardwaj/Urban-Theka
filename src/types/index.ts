/** Represents a single music track backed by a YouTube video */
export interface Track {
  /** Unique identifier for the track */
  id: string;
  /** YouTube video ID — must be embeddable */
  videoId: string;
  /** Track title */
  title: string;
  /** Artist / performer name */
  artist: string;
  /** Album or collection name */
  album: string;
  /** Duration string for display (e.g. "3:45") */
  durationLabel: string;
  /** Optional thumbnail URL — falls back to YouTube thumbnail */
  coverUrl?: string;
}

/** Centralised player state managed by useYouTubePlayer hook */
export interface PlayerState {
  /** Index into the tracks array */
  currentTrackIndex: number;
  /** Whether the YT IFrame player has fired onReady */
  playerReady: boolean;
  /** Whether audio is actively playing */
  playing: boolean;
  /** Volume level 0–100 */
  volume: number;
  /** Elapsed playback time in seconds */
  progress: number;
  /** Total track duration in seconds */
  duration: number;
  /** Human-readable error message, or null */
  error: string | null;
}

/** YouTube IFrame API player state constants */
export const YT_STATE = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
} as const;
