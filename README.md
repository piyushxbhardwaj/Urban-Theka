# PANCHAYAT

An immersive retro Punjabi + Haryanvi music room. A full-screen, film-grain
boombox radio — no login, no Spotify, no setup. Playback is powered by the
official **YouTube IFrame Player API** (playlist-driven, no scraping, no audio
downloading).

## Experience

1. Open the site — a cinematic retro Punjab/Haryana scene loads.
2. Hit the big **START PANCHAYAT** button.
3. Tracks play automatically and advance when each one finishes.
4. Flip on **PANCHAYAT RADIO** for a mixed Punjabi/Haryanvi stream with no immediate repeats.
5. Browse the **Track Library** drawer — filter by language / category or search.

## Adding the playlist

Tracks come from the `PANCHAYAT_PLAYLIST_ID` configured in `src/data/tracks.ts`.
Drop in the public YouTube playlist ID that holds the Punjabi/Haryanvi videos,
then run `npm run dev`. Each catalog entry in `src/data/tracks.ts` maps a title,
artist, language, category, and year to its `youtubeId` in that playlist.

## Where to add the retro background photo

The cinematic backdrop is loaded from `public/images/retro/theka-bg.svg`
(see `background-image` in `src/index.css`).

Replace it with your own licensed 1970s–1990s Punjab / Haryana photograph:
put your image at `public/images/retro/theka-bg.jpg` (or `.png` / `.webp`)
and update the one URL in `src/index.css`.

## Controls

- **Space** play/pause · **N/P** next/previous · **S** shuffle · **R** repeat · **D** PANCHAYAT RADIO
- **M** mute · **←/→** seek · **↑/↓** volume

## Install and Run

```bash
npm install
npm run dev
```

## Build Check

```bash
npm run build
```

## Tech

React + TypeScript + Vite + Tailwind v4. Official YouTube IFrame Player API
only — no YouTube data scraping, no downloading/proxying audio, no Spotify.
