# Watch it get built

Needs Node 20.9 or newer.

1. Run `npm install`.
2. Copy your 35 images into `frames-raw/`, named 1.png, 2.png and so on up to 35.png.
3. Run `npm run frames`. It replaces the placeholders with compressed 1600x900 WebP files (images are centre-cropped to 16:9).
4. Run `npm run dev` and open http://localhost:3000.

Edit captions in `components/BuildSequence.tsx`, and the closing section and email address in `app/page.tsx`.
