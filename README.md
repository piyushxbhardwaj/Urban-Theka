# Urban Theka

An immersive retro Punjabi + Haryanvi music experience. A full-screen, film-grain
boombox radio — no login, no Spotify, no setup. Audio plays via native HTML5
`<audio>` only (no YouTube, no SDKs).

## Experience

1. Open the site — a cinematic retro Punjab/Haryana scene loads.
2. Hit the big **START THEKA** button.
3. Tracks play automatically and advance when each one finishes.
4. Flip on **DESI RADIO** for a mixed Punjabi/Haryanvi stream with no immediate repeats.
5. Browse the **Track Library** drawer — filter by Punjabi / Haryanvi or search.

## Current audio: original synthetic demos

The 12 bundled tracks are **original synthetic demo audio** generated in-project
with `scripts/gen-demo-tracks.mjs` (dhol-style percussion + bass synthesized from
scratch). They are **not** real Punjabi/Haryanvi songs — no real artists, titles,
melodies, lyrics, or samples. Every entry in `src/data/tracks.ts` is flagged
`isDemo: true` and the UI shows a "Synthetic Demo" badge.

They exist so play, pause, next, previous, shuffle, repeat, auto-next, seek, and
DESI RADIO are all fully testable.

Regenerate them any time with:

```bash
node scripts/gen-demo-tracks.mjs
```

(requires `ffmpeg` on PATH)

## Adding properly licensed music

1. Put the licensed file in `public/audio/punjabi/` or `public/audio/haryanvi/`.
2. Update the matching entry in `src/data/tracks.ts` — set `title`, `artist`,
   `year`, `audioUrl`, and remove the `isDemo` flag.
3. To add new songs, append new entries to `CATALOG` in `src/data/tracks.ts`.

Nothing else in the app needs to change.

## Where to add the retro background photo

The cinematic backdrop is loaded from `public/images/retro/theka-bg.svg`
(see `background-image` in `src/index.css`).

Replace it with your own licensed 1970s–1990s Punjab / Haryana photograph:
put your image at `public/images/retro/theka-bg.jpg` (or `.png` / `.webp`)
and update the one URL in `src/index.css`.

## Reference playlists

Optional external references (links only — never fetched, never played):

- https://open.spotify.com/playlist/6aKVKhsqogARQI5vH2eqYz
- https://open.spotify.com/playlist/3DIzkYqn0Y4yIb0MsnqNK2
- https://open.spotify.com/playlist/59J7oGJ0I46TfVh1gKd5Lt

## Controls

- **Space** play/pause · **N/P** next/previous · **S** shuffle · **R** repeat · **D** DESI RADIO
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

React + TypeScript + Vite + Tailwind v4. No Spotify SDK, no OAuth, no YouTube.
