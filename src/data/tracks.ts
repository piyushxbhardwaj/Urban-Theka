import type { PlaylistLink, Track } from '../types';

/**
 * PANCHAYAT catalog.
 *
 * Tracks are played through the official YouTube IFrame Player API. Each entry
 * maps a display title/artist/language/category to the `youtubeId` of a
 * legitimate YouTube video (e.g. https://youtu.be/XXXX -> youtubeId "XXXX").
 *
 * To add more songs, append new entries. IDs must be real YouTube video IDs;
 * the player cannot play fabricated or unavailable videos.
 */
export const CATALOG: Track[] = [
  {
    id: 'pn-mashup-01',
    title: 'Nonstop Punjabi Mashup (1 Hrs)',
    artist: 'Various Artists',
    language: 'Punjabi',
    category: 'Punjabi Party',
    year: '2024',
    youtubeId: 'XFxoPV0clSA',
  },
  {
    id: 'hy-mashup-02',
    title: 'Haryanvi X Punjabi Nonstop Mashup',
    artist: 'Various Artists',
    language: 'Haryanvi',
    category: 'Haryanvi Dance',
    year: '2025',
    youtubeId: 'Sgz4GtqOPmo',
  },
  {
    id: 'hy-playlist-01',
    title: 'Most Popular Haryanvi Songs',
    artist: 'Top Haryanvi',
    language: 'Haryanvi',
    category: 'Haryanvi Party',
    year: '2025',
    playlistId: 'PLnrhyvUIM6RtYsvw4DZjF62UD_FFaZzPk',
  },
];

export const INITIAL_TRACKS: Track[] = CATALOG;

/**
 * Optional YouTube playlist ID (e.g. "PL...") that backs the PANCHAYAT radio.
 * If set, the catalog above can be ignored and the playlist drives playback.
 * Leave empty ("") to use `CATALOG` directly.
 */
export const PANCHAYAT_PLAYLIST_ID = '';

export const PLAYLIST_LINKS: PlaylistLink[] = [];
