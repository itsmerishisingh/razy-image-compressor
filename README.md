# RAZY Image Compressor

Compress and resize images directly in the browser — no upload, no sign-up. Built for the everyday problem of heavy phone photos slowing down websites, forms and chats.

## Features

- Drag-and-drop or click-to-choose image picker (JPG, PNG, WebP)
- Quality slider (10–100%) and maximum dimension presets (1920 / 1280 / 800 px, or original)
- Output format choice: JPG, WebP or PNG
- Before/after preview with dimensions, file sizes and percentage saved
- Honest feedback when the output is not smaller, with a hint to fix it
- Private by design: compression uses the Canvas API on your device; no server sees the image

## Tech

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Sizing/formatting logic in `src/logic.js`, covered by Node tests

## Run locally

```bash
npm start        # serves the folder
# or open index.html in a browser
```

## Test

```bash
npm test         # node --test tests/*.test.js
```

## Project structure

```
index.html      Page markup
styles.css      Styling
src/logic.js    Pure resize/format logic (browser + Node)
src/app.js      UI wiring and Canvas compression
tests/          Node test suite for the logic
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, building **RAZY** (websites, apps & UI/UX).
Portfolio: https://www.razy.dpdns.org

## Licence

MIT — see [LICENSE](LICENSE).
