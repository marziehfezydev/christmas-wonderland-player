# Christmas Wonderland
1. `npm install`
2. Get a free client id at https://developer.jamendo.com, then `cp .env.example .env` and set `VITE_JAMENDO_CLIENT_ID`
3. `npm run dev`
Lyrics come from LRCLIB (no key needed). The scene (Santa, moon, village, snow) lives in `src/scene/`, separate from playback (`src/hooks/usePlayer.ts`).
