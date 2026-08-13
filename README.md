# Urban Theka

An immersive retro Punjabi + Haryanvi music experience. A full-screen, film-grain
boombox radio that plays classic desi tracks with native HTML5 audio — no login,
no Spotify, no setup.

## Experience

1. Open the site — a cinematic retro Punjab/Haryana scene loads.
2. Hit the big **START THEKA** button.
3. Tracks play automatically and advance when each one finishes.
4. Flip on **DESI RADIO** for a mixed Punjabi/Haryanvi stream with no immediate repeats.
5. Browse the **Track Library** drawer — filter by Punjabi / Haryanvi or search.

## Install and Run

```bash
npm install
npm run dev
```

## Build Check

```bash
npm run build
```

## Where to add your music

Drop MP3 files (or .ogg / .wav) into:

- `public/audio/punjabi/` — Punjabi tracks
- `public/audio/haryanvi/` — Haryanvi tracks

File names must match the `audioUrl` paths in `src/data/tracks.ts`
(e.g. `/audio/punjabi/gidde-vich-aaja.mp3` → `public/audio/punjabi/gidde-vich-aaja.mp3`).

**No audio files ship with the repository yet**, so every track shows
"Track unavailable" until a matching file exists. Add files to the folders above
and they play immediately — no code changes needed.

To add more songs, add a new entry to `CATALOG` in `src/data/tracks.ts`.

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

## Tech

React + TypeScript + Vite + Tailwind v4. No Spotify SDK, no OAuth, no YouTube.
