# Perigee

Every push to `main` puts the server and browser game live on Cloudflare. If the game or Android files changed, it also builds a new Android version and, once the secrets below are set, sends it to Google Play internal testing.

- `src/worker.js`: rooms, race list, race clock, name filter, reports
- `public/`: browser game, invite page, privacy policy, terms, direct app download
- `android/`: the Play Store app. The version players see is in `android/VERSION`

## GitHub secrets (Settings, Secrets and variables, Actions)
- `UPLOAD_KEYSTORE_B64`, `UPLOAD_KEYSTORE_PASSWORD`: sign the app
- `PLAY_SERVICE_ACCOUNT_JSON`: lets GitHub upload to Google Play

## Optional Cloudflare secrets (Worker, Settings, Variables and Secrets)
- `REPORT_KEY`: a long password. Player reports are then at `/reports?key=...`
- `TURN_KEY_ID`, `TURN_KEY_TOKEN`: from Cloudflare Realtime, TURN. Helps voice chat on strict mobile networks

Textures: [Poly Haven](https://polyhaven.com), CC0.
