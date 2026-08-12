# Urban Theka

Urban Theka is a retro-styled web boombox that plays your Spotify playlists through a custom React UI.

## Spotify Setup

1. Create a Spotify app in the Spotify Developer Dashboard.
2. Add a Redirect URI matching your app URL (for local dev, usually `http://127.0.0.1:5173/` or your selected Vite port).
3. Copy `.env.example` to `.env` and set:

```bash
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id
# optional if you want to force a redirect URI
# VITE_SPOTIFY_REDIRECT_URI=http://127.0.0.1:5173/
```

Important:
- Do not add a Spotify client secret to frontend code.
- OAuth is implemented with Authorization Code + PKCE for public browser clients.
- Web playback requires Spotify Premium.

## Install and Run

```bash
npm install
npm run dev
```

## Build Check

```bash
npm run build
```

## Included Playlist Sources

The app loads and combines tracks from these playlist IDs:
- `6aKVKhsqogARQI5vH2eqYz`
- `3DIzkYqn0Y4yIb0MsnqNK2`
- `59J7oGJ0I46TfVh1gKd5Lt`

Behavior:
- Playlist pagination is handled through the official Spotify Web API.
- Local/unavailable/invalid/non-track items are filtered out.
- Duplicate tracks are removed by Spotify track ID.
- A Fisher-Yates shuffled queue is built.
- A random starting track is selected.
- Next/Previous move inside that queue.
- Queue reshuffles when the end is reached.
