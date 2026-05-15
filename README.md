# Sand Ritual — Android-friendly web game

This is a mobile-first PWA version of the original React/canvas game.

## How to play on Android

### Fastest test
1. Unzip this folder.
2. Upload the folder to any simple static host, for example Netlify, Vercel, GitHub Pages, or your own server.
3. Open the hosted `index.html` link in Chrome on Android.
4. Tap **Full Screen**, then choose a ritual.

### Install to home screen
1. Open the hosted game in Chrome on Android.
2. Tap the Chrome menu `⋮`.
3. Tap **Add to Home screen** or **Install app**.

A PWA install needs the files to be served over `https://` or `localhost`; Android Chrome will not fully install a PWA from a normal local `file://` path.

## Controls

- Keep your finger down.
- Trace the numbered nodes in order.
- Lifting before the final node resets the trace progress.
- Falling sand slowly fills the board. If too much sand collects, you lose.

## Files

- `index.html` — game page
- `styles.css` — mobile layout and visuals
- `app.js` — game logic
- `manifest.webmanifest` — Android install metadata
- `sw.js` — offline cache for hosted PWA use
- `icon-192.png`, `icon-512.png` — Android icons


## Mobile layout update

This version uses a portrait 2:3 game board so the playable area fills much more of an Android phone screen. If you have already installed an older version, refresh the page once or reinstall the PWA so Chrome picks up the updated service worker cache.
