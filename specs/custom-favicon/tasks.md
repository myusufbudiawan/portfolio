# Tasks: Custom face favicon

1. [ ] Verify sips crop-offset support; generate 640×640 face crop from `public/portrait.jpg` (x0=480, y0=170).
   - Verify: output image shows face filling frame.
2. [ ] Generate `favicon.ico` (16/32/48 PNG-in-ICO) replacing `src/app/favicon.ico`, and `src/app/apple-icon.png` (180×180).
   - Verify: ICO header lists 3 entries; PNG is 180×180.
3. [ ] Run `npx tsc --noEmit`, `npx eslint .`, `npm run build`, `npm run build:pages`; inspect `out/` for icon files and basePath-prefixed link tags.
   - Verify: all pass; links contain `/portfolio/favicon.ico` + `/portfolio/apple-icon.png`.
4. [ ] Visual confirmation of tab icon; report for owner sign-off (G5/G6).
