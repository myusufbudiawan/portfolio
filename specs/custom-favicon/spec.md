# Feature specification: Custom face favicon

- Status: Approved
- Owner: Yusuf Suraya
- Last updated: 2026-12-15

## 1. Problem
The browser tab icon is the default Next.js favicon (`my-portfolio/src/app/favicon.ico`). It carries no personal identity, so the portfolio tab is indistinguishable from any other Next.js site.

## 2. Desired outcome
Browser tabs and bookmarks show a recognisable icon derived from the owner's face (the hero portrait), at all common favicon sizes, on both local dev and the GitHub Pages (`basePath`) deploy.

## 3. Actors and context
- **Site visitors** — see the icon in browser tabs, bookmarks, and (if added) iOS home-screen shortcuts.
- **Site owner** — approves the resulting crop.
- Context: Next.js 15 static export deployed to GitHub Pages under a `basePath`. Icons are wired via Next.js file conventions inside `src/app/` so emitted paths respect `basePath` automatically. No unit test runner is configured; verification is build- and browser-level.

## 4. Functional requirements
- FR-1: A square, face-centred crop is produced from `public/portrait.jpg` (1400×2100), cropped tightly on the face so it stays legible at 16×16.
- FR-2: `src/app/favicon.ico` is replaced by a multi-size `.ico` (16, 32, 48 px) rendered from that crop.
- FR-3: An `src/app/apple-icon.png` (180×180) is produced from the same crop.
- FR-4: Exactly one favicon source exists in `src/app/` — no leftover default icon and no duplicate `icon.*`/`favicon.*` files competing in emitted metadata.
- FR-5: No `<head>` markup changes beyond what Next.js file conventions emit.

## 5. Acceptance criteria

### AC-1: Tab icon shows the face
Given the site is built and served (locally or on Pages),
When any page loads in a browser,
Then the tab icon shows the cropped face from `portrait.jpg`, not the Next.js logo.

### AC-2: Correct crop
Given `portrait.jpg`,
When the icon asset is generated,
Then the crop is square, centred on the face, and the face fills most of the frame (legible at 16×16).

### AC-3: Multi-size ICO
Given the new `favicon.ico`,
When inspected,
Then it contains 16×16, 32×32, and 48×48 images.

### AC-4: Apple touch icon
Given the built site,
When the page metadata is inspected or the site is saved to an iOS home screen,
Then a 180×180 `apple-icon` is served with the same face crop.

### AC-5: Single icon source
Given `src/app/`,
When listed,
Then no default Next.js favicon remains and no duplicate icon files exist.

### AC-6: BasePath-safe URLs
Given `npm run build:pages` output,
When the exported HTML/icon links are inspected,
Then icon URLs respect the configured `basePath` and resolve without 404s.

### AC-7: No regression
Given the change,
When `npx tsc --noEmit`, `npx eslint .`, and `npm run build` run,
Then all pass; no production `.tsx` code changes are required.

## 6. Edge cases and failure behaviour
- Crop too wide → face unreadable at 16×16; the crop must be tight on the face (top-biased, matching Portrait's `50% 20%` focus).
- Keeping both `favicon.ico` and `icon.png` → ambiguous metadata; avoid by having a single source.
- Source portrait replaced later → icons go stale; regeneration is a manual re-run (documented in spec/plan).
- Apple icon requires PNG at exact 180×180; non-square or wrong size is ignored by iOS.

## 7. Non-functional constraints
- **Compatibility**: works under static export + `basePath` (GitHub Pages); no runtime code changes.
- **Asset size**: icons should be small (< ~50 KB total); the `.ico` and PNG are compressible.
- **Privacy/rights**: uses the owner's own portrait already shipped in `public/` — no new data exposure.
- **Tooling**: generation uses locally available tools (macOS `sips`/ImageMagick or equivalent); no new npm dependencies.

## 8. Assumptions and open questions
- Assumptions:
  - "Hero face profile" = `public/portrait.jpg` (only face image in repo).
  - Face-tight crop and multi-size `.ico` + `apple-icon.png` were approved via recommendations.
- Open questions: none blocking; final crop is subject to owner's visual approval at review.

## 9. Out of scope
- Designed logo/monogram icon.
- Dark/light icon variants, animated icons, maskable/PWA icons, `manifest.json` changes.
- Any changes to components, metadata exports, or other pages.
- Automating icon regeneration when `portrait.jpg` changes.

## 10. Approval
- Human approver: Yusuf Suraya
- Approval date: 2026-12-15
- Approved version/commit: working tree (uncommitted)
