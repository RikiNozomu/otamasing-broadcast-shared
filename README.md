# otamasing-broadcast-shared

Shared assets and code for the OBS broadcast overlays
[otamasing-broadcast-compact](https://github.com/RikiNozomu/otamasing-broadcast-compact) and
[otamasing-broadcast-intro](https://github.com/RikiNozomu/otamasing-broadcast-intro):
logo, background video, weather icons, flags/centre badges, number and draw colours, and the shared race JSON pieces.

Both apps install it straight from GitHub by tag:

```json
"@talkmazing/broadcast-shared": "github:RikiNozomu/otamasing-broadcast-shared#v0.1.0"
```

## What is inside

| Import | What |
|---|---|
| `@talkmazing/broadcast-shared/theme.css` | Tailwind v4 `@theme` tokens (colours, `font-display`, `font-body`) and `@source` for the shared components |
| `@talkmazing/broadcast-shared/fonts.css` | Talkmazing Display / Talkmazing Sans (Thai, English, Japanese) and IBM Plex Mono bold (draw / horse numbers) |
| `components/BgVideo` | สนทนาม้าซิ่ง navy tile background (an image strip moved by a transform, no video), kept in step from the clock |
| `components/Logo` | all-white สนทนาม้าซิ่ง logo |
| `components/WeatherLogo` | Figma weather logos (sunny, cloudy, rain, snow) |
| `components/Silks`, `components/SilksPicker` | owner / stable silks pictures (PNGs from the Figma "Silk" component, on the shared site, see below) and the dock picker; `lib/silks` (`silksUrl`, `useSilks`) |
| `components/Flag` | flag by ISO code, MIHO / RITTO badges |
| `components/FitText`, `Button`, `Switch`, `Section`, `PageButtons` | small UI pieces of the dock and overlay |
| `data` | plain-JS lists used by the race JSON schema: `SCHEMES`, `WEATHERS`, `WEATHER_KEYS` |
| `lib/colors` | number and draw colour schemes (JRA, US, HK, GB, FR, custom), grade and Fav colours |
| `lib/manifest` | reads the shared site's `manifest.json` (`useManifest`, `loadManifest`, `sharedUrl`) |
| `lib/nations`, `lib/flags`, `lib/weather`, `lib/cycle`, `lib/cx`, `lib/download` | shared data and helpers |
| `assets/*` | the raw files (logo SVG, weather SVGs, background video) |

The package is TypeScript source; the app's Vite compiles it. Each app needs:

```css
/* src/styles/app.css */
@import "tailwindcss";
@import "@talkmazing/broadcast-shared/theme.css";
```

```ts
// vite.config.ts
optimizeDeps: { exclude: ["@talkmazing/broadcast-shared"] },
test: { server: { deps: { inline: ["@talkmazing/broadcast-shared"] } } },
```

## Asset lists on the shared site (no app change needed)

`public/` is published on GitHub Pages at <https://rikinozomu.github.io/otamasing-broadcast-shared/> on every push to `main`
(`.github/workflows/deploy.yml`). The apps read `manifest.json` from there when they start, so a list kept there
reaches every app (compact, intro, predict, race-sim) without touching their repos:

```json
{ "silks": [ { "name": "Godolphin", "file": "silks/godolphin.png" } ] }
```

**Add or change silks:** put the PNG (396x336, transparent) in `public/silks/`, add `{ "name", "file" }` to `public/manifest.json`
in A to Z order, open a PR (CI runs `npm run check`: every file exists, names unique and A to Z, no unlisted PNG), merge.
The apps show it after the deploy finishes and the page reloads (a changed picture with the same file name may take up to
10 minutes, GitHub Pages' cache; use a new file name to show it at once).

Apps built with `VITE_SHARED_URL=<url>` read another copy instead (their e2e tests serve this package's own `public/`).

## Releasing code

Only code (components, lib, theme, fonts) needs a new version in the apps: merge to `main`, then bump the `#<commit>` in the apps' `package.json`. Asset lists in `public/` do not.
