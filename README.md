# Chromanaut

A library for visually exploring color spaces in TypeScript/ECMAScript.

## Installation

Install dependencies and build:

```bash
npm install
npm run build
```

This builds:

- Core library bundles in `dist/` (`chromanaut.js` ESM, `chromanaut.umd.js` UMD)
- Web component bundles in `dist/` (`chromanaut-element.js` ESM, `chromanaut-element.iife.js` browser script)
- Internal demo assets copied to `web/chromanaut.js` and `web/chromanaut-element.js`

## Development

```bash
npm run typecheck
npm run lint
npm run test
npm run dev
```

`npm run dev` auto-opens the demo page at `/web/`.

## Internal Embed (Web Component)

Include the browser bundle and use the custom element:

```html
<script src="/path/to/chromanaut-element.js"></script>
<chromanaut-picker mode="rgb" width="640" height="320" value="255,255,0"></chromanaut-picker>
<script>
  document
    .querySelector("chromanaut-picker")
    .addEventListener("colorchange", (event) => {
      console.log(event.detail.color);
    });
</script>
```

Event contract:

- Event name: `colorchange`
- `detail.color`: current selected color array
- `detail.oldColor`: previous selected color array
- `detail.mode`: `"rgb"` or `"hsl"`

## Programmatic API Usage

```ts
import { rgbPicker, hslPicker } from "chromanaut";
```

## Demo

A static internal embedding demo is available at `web/index.html`.

## Release Flow

Semantic versioning + changelog workflow:

1. Add a changeset:
   - `npx changeset`
2. Prepare release artifacts/changelog:
   - `npm run version-packages`
3. Publish:
   - `npm run release`
