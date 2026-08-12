import type { Track } from '../types';

/**
 * Demo track list using known embeddable / royalty-free YouTube videos.
 *
 * Replace the `videoId` values with real Punjabi / Desi track IDs once the
 * player integration is confirmed working.
 *
 * Requirements for replacement videos:
 *  - Must allow embedding (no "Video unavailable" in iframe)
 *  - Keep the same Track shape
 */
export const tracks: Track[] = [
  {
    id: 'track-1',
    videoId: 'jNQXAC9IVRw',      // "Me at the zoo" — first YouTube video
    title: 'Me at the Zoo',
    artist: 'jawed',
    album: 'YouTube Classics',
    durationLabel: '0:19',
  },
  {
    id: 'track-2',
    videoId: 'EngW7tLk6R8',      // Royalty-free beat
    title: 'Chill Vibes Beat',
    artist: 'Prod. Riddiman',
    album: 'Free Beats Vol. 1',
    durationLabel: '2:30',
  },
  {
    id: 'track-3',
    videoId: '9bZkp7q19f0',      // PSY — Gangnam Style (embeddable worldwide)
    title: 'Gangnam Style',
    artist: 'PSY',
    album: 'PSY 6 Rules Pt. 1',
    durationLabel: '4:13',
  },
  {
    id: 'track-4',
    videoId: 'dQw4w9WgXcQ',      // Rick Astley — Never Gonna Give You Up
    title: 'Never Gonna Give You Up',
    artist: 'Rick Astley',
    album: 'Whenever You Need Somebody',
    durationLabel: '3:33',
  },
  {
    id: 'track-5',
    videoId: '60ItHLz5WEA',      // Alan Walker — Faded
    title: 'Faded',
    artist: 'Alan Walker',
    album: 'Different World',
    durationLabel: '3:32',
  },
  {
    id: 'track-6',
    videoId: 'kJQP7kiw5Fk',      // Luis Fonsi — Despacito
    title: 'Despacito',
    artist: 'Luis Fonsi ft. Daddy Yankee',
    album: 'Vida',
    durationLabel: '4:42',
  },
  {
    id: 'track-7',
    videoId: 'RgKAFK5djSk',      // Wiz Khalifa — See You Again
    title: 'See You Again',
    artist: 'Wiz Khalifa ft. Charlie Puth',
    album: 'Furious 7 Soundtrack',
    durationLabel: '3:49',
  },
  {
    id: 'track-8',
    videoId: 'JGwWNGJdvx8',      // Ed Sheeran — Shape of You
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: '÷ (Divide)',
    durationLabel: '3:53',
  },
];
