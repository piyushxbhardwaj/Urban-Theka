/**
 * Minimal ambient types for the official YouTube IFrame Player API.
 * Only the surface used by PANCHAYAT is declared.
 */
declare namespace YT {
  enum PlayerState {
    UNSTARTED = -1,
    ENDED = 0,
    PLAYING = 1,
    PAUSED = 2,
    BUFFERING = 3,
    CUED = 5,
  }

  interface PlayerVars {
    autoplay?: 0 | 1;
    controls?: 0 | 1 | 2;
    disablekb?: 0 | 1;
    fs?: 0 | 1;
    iv_load_policy?: 1 | 3;
    loop?: 0 | 1;
    modestbranding?: 0 | 1;
    mute?: 0 | 1;
    playsinline?: 0 | 1;
    playlist?: string;
    rel?: 0 | 1;
  }

  interface PlayerOptions {
    videoId?: string;
    width?: number | string;
    height?: number | string;
    playerVars?: PlayerVars;
    host?: string;
    events?: Events;
  }

  interface PlayerEvent {
    target: Player;
  }

  interface OnStateChangeEvent extends PlayerEvent {
    data: number;
  }

  interface OnErrorEvent extends PlayerEvent {
    data: number;
  }

  interface Events {
    onReady?: (event: PlayerEvent) => void;
    onStateChange?: (event: OnStateChangeEvent) => void;
    onError?: (event: OnErrorEvent) => void;
  }

  class Player {
    constructor(elementId: string | HTMLElement, options?: PlayerOptions);
    loadVideoById(videoId: string, startSeconds?: number, endSeconds?: number): void;
    cueVideoById(videoId: string, startSeconds?: number, endSeconds?: number): void;
    loadPlaylist(
      playlist: string | string[] | { list: string; listType?: string; index?: number },
      index?: number,
      startSeconds?: number,
    ): void;
    cuePlaylist(
      playlist: string | string[] | { list: string; listType?: string; index?: number },
      index?: number,
      startSeconds?: number,
    ): void;
    nextVideo(): void;
    previousVideo(): void;
    playVideo(): void;
    pauseVideo(): void;
    stopVideo(): void;
    seekTo(seconds: number, allowSeekAhead: boolean): void;
    getCurrentTime(): number;
    getDuration(): number;
    getPlayerState(): number;
    getPlaylist(): string[];
    getVideoData(): { title?: string; author?: string; video_id?: string };
    getVolume(): number;
    setVolume(volume: number): void;
    mute(): void;
    unMute(): void;
    isMuted(): boolean;
    destroy(): void;
  }
}

interface Window {
  YT?: typeof YT;
  onYouTubeIframeAPIReady?: () => void;
}
