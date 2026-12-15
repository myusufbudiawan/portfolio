# Implementation plan: Custom face favicon

- Status: Approved (gates bypassed by owner, 2026-12-15)
- Spec: `specs/custom-favicon/spec.md`

## Approach
Smallest viable change: replace `src/app/favicon.ico` with a multi-size ICO built from a face crop of `public/portrait.jpg`, and add `src/app/apple-icon.png`. Next.js file conventions emit the `<link>` tags with `basePath` applied — zero code changes.

## Tooling
- `sips` (macOS built-in) for crop + resize to PNG.
- A small throwaway Node script to pack PNG buffers into a single `.ico` (PNG-in-ICO is valid and supported by all modern browsers). No new npm dependencies; script is deleted after use — or kept under `scripts/` if owner wants regeneration. Default: delete.
- Crop source: `portrait.jpg` 1400×2100; face centre ≈ (800, 490); square crop `x0=480, y0=170, side=640` → face fills frame with a little hair/neck margin.
  - `sips` crop: use `sips --cropToHeightWidth` crops centred only — instead crop via `sips -c <h> <w> --cropOffset <y> <x>`? sips doesn't support arbitrary offsets on all versions. Fallback: use `sips` to resample a cropped region via `--cropOffset` if available; otherwise use Node with no deps? Node has no image decoding without deps.
  - Reliable path: `sips --cropOffset` is supported on recent macOS (`sips -c height width --cropOffset y x`). Verify at runtime; if unsupported, fall back to Python? Check `python3` with PIL — likely unavailable. Alternative fallback: `sips` centre-crop a 1:1 region by first cropping vertically (cropToHeightWidth crops centre — no good for off-centre face).
  - If `--cropOffset` fails, use `osascript`/Image Events or accept centre-biased crop: crop to height region via `sips` can't do offsets → last resort: create cropped image using `sips -z` after padding? Simplest verified tool: `sips -c 640 640 --cropOffset 170 480 portrait.jpg`. Will verify empirically first.

## Files changed
- `my-portfolio/src/app/favicon.ico` — replaced (16/32/48 PNG-in-ICO).
- `my-portfolio/src/app/apple-icon.png` — new, 180×180 PNG.
- No `.tsx`/config/markup changes.

## Tasks
1. Verify `sips --cropOffset` works; produce 640×640 face crop PNG.
2. Resize crop to 16/32/48/180 PNGs; pack 16/32/48 into `favicon.ico`; write `apple-icon.png`.
3. Verify: `npx tsc --noEmit`, `npx eslint .`, `npm run build` → check `out/` emits icon files and link tags respect basePath (`npm run build:pages` check on emitted HTML).
4. Visual check: open built site, confirm tab icon shows face (report; owner gives visual sign-off).

## Test strategy
No test runner exists; spec defines verification as build + inspection:
- AC-3: parse `favicon.ico` header — verify 3 entries, sizes 16/32/48.
- AC-4: verify `apple-icon.png` is 180×180 PNG and referenced in exported HTML.
- AC-6: run `npm run build:pages`, grep exported HTML for `/portfolio/favicon.ico` and `/portfolio/apple-icon.png`.
- AC-7: `tsc --noEmit`, `eslint .`, `npm run build` all pass.
- AC-1/AC-2: visual — render preview for owner approval.

## Risks
- `sips --cropOffset` unsupported → fallback needed (check first thing).
- PNG-in-ICO: supported everywhere modern; acceptable per spec.
- Face crop estimation could be slightly off — iterate once against preview before finalising.
