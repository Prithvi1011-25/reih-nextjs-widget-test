# REIH Next.js Widget Compatibility Test

A Next.js App Router site for testing ReimagineHome widget integration with two approaches.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Integration |
|-------|-------------|
| `/` | Home — choose an integration approach |
| `/script-embed` | CDN `widget.js` + `window.reihWidgetConfig` + `window.reihWidget.open()` |
| `/package` | `reimaginehome-widget` npm package — `configure()` + `open()` |

## Configure the widget

Edit `lib/widgetConfig.ts` and replace:

- `WIDGET_PUBLIC_KEY` — your ReimagineHome public key
- `WIDGET_SCRIPT_URL` — widget script URL (dev CDN is pre-filled)

Shared config (media, branding, language) is used by both integration routes.

## Project structure

```
app/
  page.tsx                  # Home
  script-embed/page.tsx     # CDN script embed route
  package/page.tsx          # npm package route
components/
  ScriptEmbedIntegration.tsx
  PackageIntegration.tsx
  ListingDemoPage.tsx
lib/
  widgetConfig.ts           # Shared widget config
  widgetEnv.ts              # Dev/prod URLs
loaders/
  reih-widget-dev-env-loader.cjs  # Patches npm package to dev API
types/
  window.d.ts               # window.reihWidget types
```

## Expected console logs

- `[script-embed] Widget config created`
- `[script-embed] Widget script loaded` / `Widget script failed to load`
- `[package] reimaginehome-widget configured`
- `Open button clicked` / `Floating button clicked`
- `Widget completed:` / `Widget error:` / `Widget closed`
