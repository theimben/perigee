# Perigee

Every push to `main` puts the server and browser game live on Cloudflare. If the game or Android files changed, it also builds a new Android version and, once the secrets below are set, sends it to Google Play internal testing.

- `src/worker.js`: rooms, race list, race clock, reports and bans
- `src/api.js`, `src/store.js`: accounts, stats, records, tracks and admin tools
- `src/screen.js`: links phones to a TV for split screen. `src/mail.js`: sends account emails
- `src/shared/`: the parts of the game the server also needs, such as the track checker
- `public/`: browser game, website, admin area, privacy policy, terms, direct app download
- `android/`: the Play Store app. The version players see is in `android/VERSION`

## GitHub secrets (Settings, Secrets and variables, Actions)
- `UPLOAD_KEYSTORE_B64`, `UPLOAD_KEYSTORE_PASSWORD`: sign the app
- `PLAY_SERVICE_ACCOUNT_JSON`: lets GitHub upload to Google Play

## Optional Cloudflare secrets (Worker, Settings, Variables and Secrets)
- `BREVO_KEY`, `MAIL_FROM`: switch on account emails. The admin overview has the steps
- `TURN_KEY_ID`, `TURN_KEY_TOKEN`: from Cloudflare Realtime, TURN. Helps voice chat on strict mobile networks

## Staff
The admin area is at `/admin`. Roles: track builders draft tracks, admins publish them and manage users, and the owner chooses the admins.

Textures: [Poly Haven](https://polyhaven.com), CC0.

## Map data

The career town is built from real streets. `map/` holds the road data and the scripts that shape it. Map data © OpenStreetMap contributors, via the CyIPT project (github.com/cyipt/cyipt-bigdata), and offered here under the [Open Database Licence](https://opendatacommons.org/licenses/odbl/).
