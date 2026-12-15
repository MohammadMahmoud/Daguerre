# Changelog

All notable changes to Daguerre are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

New releases synchronize the desktop app and browser extension under one `vX.Y.Z` tag. `pnpm publish:release` turns the `## [Unreleased]` section below into `## [vX.Y.Z] - YYYY-MM-DD` (or generates Added, Fixed and Changed entries from commit messages), bumps version files locally as you, commits and tags `vX.Y.Z`, and pushes atomically to trigger Release CI, which uses that changelog section verbatim as the GitHub Release body. Earlier product-specific Desktop and Extension sections remain unchanged as historical records.

## [v1.1.6] - 2026-12-15

### Fixed

- Both: fixed intermittent black or blank screenshot thumbnails in History, Popup, and Capture recent views by clamping thumbnail crop bounds, using CPU-backed canvas rendering with DOM image-decode fallbacks for hidden macOS `WKWebView` captures and tall full-page screenshots, preserving transparency as PNG instead of black-backed JPEG, stabilizing `blob:` thumbnail URLs across window focus reloads without lazy-load deferral or excessive GPU layer promotion, and automatically repairing previously stored blank thumbnails from the full screenshot.

## [v1.1.5] - 2026-12-05

### Added

- Extension: added an **Entire page for all tabs** switch in the popup (persisted in local storage) so **All tabs** can scroll and stitch the full page of every capturable tab in the window instead of capturing only the visible area.

## [v1.1.4] - 2026-12-03

### Added

- Extension: **Select area** now detects inner scrollable containers (`overflow-y: auto | scroll`, such as chat rooms, drawers, and split panes), auto-scrolls when dragging to the container's edges or scrolling with a mouse wheel/trackpad, hides sticky headers inside the container after the first frame, and stitches slices cleanly without surrounding page bars.

### Fixed

- Both: allowed reusable `workflow_call` builds in `ci.yml` to run on `chore(release):` commits and build desktop installers (`desktop-build`) on tag-triggered Release CI.

### Changed

- Extension: updated Chrome Web Store title, summary description, toolbar tooltip, and verified `homepage_url` in `manifest.json`, enforced CWS metadata character limits during extension packaging, and aligned canonical URLs, Open Graph/Twitter cards, and `SoftwareApplication` structured data on the showcase site.

## [v1.1.3] - 2026-11-27

### Fixed

- Desktop: rendered inline Markdown formatting (bold, italic, inline code, strikethrough, ordered lists, and `https://` links) in the update prompt changelog instead of raw syntax.

### Changed

- Both: restructured release automation to local developer commits (`pnpm publish:release`) and tag-triggered Release CI so `github-actions[bot]` never commits to `main` or desynchronizes `graphify-out/`.

## [v1.1.2] - 2026-11-27

### Added

- Desktop: added document upload (**Upload** button aligned right before **Clear all** on the History page) and app-wide full-page drag-and-drop import across the desktop window for images (PNG, JPEG, WebP, GIF, BMP, TIFF, AVIF, SVG, ICO, HEIC/HEIF) and PDFs (offline multi-page rendering up to 25 pages), with an **Uploaded** filter, empty-state dropzone, full-page drop overlay, and one-click editor open toast.

### Fixed

- Desktop: automatic and manual update checks now show a confirmation dialog with the version, release date, changelog, a 60-second save-your-work countdown (installing automatically when the timer expires unless skipped), and `Install`/`Skip` (auto-update enabled) or `Download & install`/`Skip` (auto-update disabled), while keeping the app running until you choose to restart.

### Changed

- Desktop: updated the "Update automatically" description in Settings to clarify that Daguerre asks before installing new versions.

## [v1.1.1] - 2026-11-26

### Added

- Both: added a camera shutter sound played when taking a screenshot in both the Chrome Extension and Desktop App.

### Fixed

- Both: attach the editor `afterprint` cleanup listener synchronously via `useLayoutEffect` so print teardown never races against DOM commit.
- Both: wait briefly for GitHub's artifact index between `upload-pages-artifact` and `deploy-pages@v5` in CI so Pages deployment finds the `github-pages` artifact reliably.

### Changed

- Both: aligned `.husky/pre-commit` and `.husky/pre-push` with CI (`typecheck`, `coverage`, extension packaging, and desktop frontend build) so full pipeline checks run locally before pushing.

## [v1.1.0] - 2026-11-18

### Added

- Both: added canvas drag-panning to the **Select** tool (`V`) when dragging empty space (with `grab`/`grabbing` cursor feedback), canvas centering when toggling back to `Fit` via the zoom readout or `0`, and cursor-anchored zooming via touchpad pinch gestures (`ctrl`/`meta` wheel and WebKit trackpad gestures), `Ctrl` + mouse wheel scroll (keeping unmodified wheel scrolling for vertical/horizontal stage scroll), and keyboard `+`/`=`/`-`/`_`/`0` shortcuts.

### Fixed

- Both: restored vertical and horizontal scrolling on `.editor > .stage` so long full-page website screenshots and zoomed-in captures scroll properly in both the Chrome Extension and Desktop App while preserving native touchpad two-finger scrolling on overflowing captures.
- Both: cached OCR results per screenshot/crop in `Editor.tsx` so Recognize Text, Copy Text, and Searchable PDF export reuse a single OCR pass instead of re-running OCR on each action.
- Both: improved Live Text selection accuracy: OCR now uses automatic page segmentation plus horizontal column-gap splitting (no more lines spanning across sidebars or panels), upscales captures under 1920px wide 2x, applies tile-adaptive local contrast normalization (recovering both bright and muted dark-UI text reliably without relying on canvas `ctx.filter`), and filters wide border artifacts and low-confidence icon noise; `LiveTextLayer` and `.live-text-block` position each word on its recognized box with tight bounds so selection highlights match the screenshot at any zoom.

## [v1.0.9] - 2026-11-15

### Added

- Desktop: added unit test coverage in `Overlay.test.tsx` for initial cursor window auto-selection, frontmost window fallback, and direct single-click window picking.
- Both: integrated Graphify knowledge graph tooling, generating repository architecture reports (`graphify-out/GRAPH_REPORT.md`), structural/semantic graph dataset (`graphify-out/graph.json`), union merge driver in `.gitattributes`, and automated Husky git hooks for change-driven graph synchronization.

### Changed

- Both: configured `.gitignore` to preserve Graphify summary reports and graph definitions while ignoring heavy browser visualizations and temporary extraction caches.

### Fixed

- Desktop: fixed macOS window capture and auto-selection in the selection overlay by enumerating visible layer-0 windows directly from CoreGraphics (falling back to app names when `kCGWindowName` is absent), filtering out `WindowManager` and `UserNotificationCenter` system overlays, auto-highlighting the window under the initial cursor or frontmost window on open, activating the overlay for immediate pointer events, and falling back to cropping from the frozen monitor frame when standalone window capture is unavailable.
- Both: isolated release automation test harness from host Git GPG/SSH commit and tag signing configurations.

## [v1.0.8] - 2026-11-13

### Added

- Both: boosted comprehensive unit test coverage to 98.02% across desktop and extension suites, adding dedicated specifications for ProductTour walkthroughs, Desktop Updater events, CapturePage interactions, Chrome MV3 platform bindings, and Remotion motion sequence rendering.

- Both: eliminated unwanted horizontal scrollbar in the editor annotation toolbar when vertical scrolling is active by enforcing `overflow-x: hidden`, thin scrollbar styling, and max-width containment on tool wrappers.

### Changed

### Fixed

- Both: eliminated unwanted horizontal scrollbar in the editor annotation toolbar when vertical scrolling is active by enforcing `overflow-x: hidden`, thin scrollbar styling, and max-width containment on tool wrappers.

## [v1.0.7] - 2026-11-12

### Added

- Motion Graphics: Configured optional promotional media resolution and on-demand asset generator (`scripts/GenerateAssets.mjs`), keeping heavy binary media assets out of the Git index while seamlessly resolving virtual fallbacks in Vite/Vitest.
- Motion Graphics: Built 600-frame 60fps horizontal desktop promo video (16:9, 1920x1080) under `src/remotion/DesktopPromo/` showcasing authentic solid dark desktop captures across 4 scenes: 3D window settling and headline reveal, multi-mode capture walkthrough (Area Selection, Window Snapping, Live Text OCR text selection, Searchable PDF export dialog), staggered trust pillars, and official GitHub and Chrome Web Store outro badges.
- Extension: 15-second vertical (9:16, 1080x1920, 60fps) TikTok/Reels product video sequence under `src/remotion/TikTok/` featuring Emil Kowalski damped spring physics, TikTok safe zone margins (840x1420 track), 4 sequenced scenes (The Hook, Live Text in Action, Trust Pillars Speed-Run, Outro CTA), and automated Brave browser promotional asset captures.
- Both: Apple-grade 60-second 60fps Remotion launch motion graphics sequence (7 scenes across 3600 frames) highlighting Daguerre v1.0.6, multi-mode capture, creative annotation & privacy redaction, interactive offline Live Text OCR, private client-side history, core trust pillars (100% Private & Local, Free with No Ads, Open-Source), and official GitHub and Chrome Web Store vector brand marks.
- Both: complete 8-state interaction coverage (default, hover, focus-visible, active, disabled, loading, empty, error) and minimum 44×44px accessible touch and click boundaries across buttons, segmented tabs, and form controls.
- Both: comprehensive prefers-reduced-motion protection covering thumbnail zooms, card elevation transforms, icon hover animations, and decorative elements.

### Changed

- Motion Graphics: Updated 60-second Remotion launch sequence to authentic Solid Dark Theme, using user-provided production screenshots, solid capture mode & trust pillar cards, clean proportional cross-platform subheadline typography, and streamlined on-device OCR presentation.
- Both: standardized high-visibility dual keyboard focus rings (`0 0 0 2px var(--panel), 0 0 0 4px var(--accent)`) across interactive buttons, segmented tabs, swatches, switches, and form inputs.
- Both: calibrated micro-interaction motion tokens back to snappy Apple physics (`--duration-fast: 280ms`, `--duration-normal: 420ms`, `--duration-page: 380ms`) and enforced strict GPU exclusivity.
- Both: consolidated semantic color tokens by eliminating redundant media query duplication and establishing `:root[data-theme='light']` as the single source of truth.

### Fixed

- Both: harmonized global typography tokens to eliminate generic browser fallback fonts across root containers, dialogs, popovers, capture mode cards, Searchable PDF export menus, sliders, and form elements using system font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, system-ui, sans-serif`).
- Desktop: synchronized Capture tab Recent screenshots and storage usage when clearing all history or deleting screenshots in the History tab.

## [v1.0.6] - 2026-11-10

### Added

- Both: standardized Apple-grade motion tokens with damped spring curves, physical card hover elevation, dynamic multi-layered shadow bloom, tactile active compression, and smooth view entrance transitions across Light, Dark, and Liquid Glass.
- Both: interactive Live Text OCR recognition in the Editor View with normalized bounding boxes, selectable text overlay on canvas, and toolbar toggle button between Copy and Export.
- Both: bilingual English and German (`eng+deu`) OCR support with 100% offline bundling, full preservation of German umlauts (`ä`, `ö`, `ü`, `Ä`, `Ö`, `Ü`, `ß`), and UTF-8 NFC normalization.
- Both: universal Latin-alphabet script and diacritic offline OCR support across European languages with strict UTF-8 NFC composition.
- Both: unified 3-mode design token system with structured semantic elevations, spring transitions, and tabular numeral typography across Light, Dark, and Liquid Glass.

### Changed

- Both: calibrated Apple fluid motion tokens to luxurious glide timings (`280ms` fast color/border shifts, `420ms` card elevation, `380ms` page entrance) using deceleration curves (`cubic-bezier(0.16, 1, 0.3, 1)`) for smooth hover glide and settle.
- Desktop: native macOS toggle switches with vibrant `#2E7CF6` active tracks, wide pure white knobs, contact drop shadows, subtle inactive backdrops, and active press stretch physics.
- Both: native macOS typography hierarchy with medium-weight `#F2F2F7` / `#1D1D1F` headlines, regular-weight `#98989D` / `#6E6E73` sublines, and indented settings hairline dividers.

### Fixed

- Both: replaced single-letter truncated tooltips with high-contrast Apple macOS floating pills (`rgba(28, 28, 32, 0.96)` with 16px blur) showing full readable labels with keyboard shortcuts (`Crop (C)`) and suppressed browser native tooltips on hover.
- Both: fixed Export dropdown menu clipping behind the edit canvas by portaling the menu directly to `document.body` with `z-index: 1000`, `pointer-events: auto`, and elevating the toolbar stacking context to `z-index: 100`.
- Desktop: prevented editing eye strain in Liquid Glass mode by strictly scoping a solid Light/Dark matte background (`#161618` / `#F0F0F3`) to the `.stage` canvas workspace dynamically synchronized with the OS color scheme, leaving the rest of the application's glass vibrancy untouched.
- Desktop: enforced minimum window dimensions (`860x600`) in Tauri configuration and window builder to prevent broken layouts on shrinking viewports.
- Desktop: refactored Capture Page header into a non-wrapping flex layout with independent title truncation to prevent collision and overlapping with the Delay timer controls.
- Both: locked Editor toolbar into an isolated non-wrapping horizontal track with responsive compact adaptations (`@media (max-width: 1024px)`) so buttons never wrap onto a second line or bleed over the editing canvas.
- Both: redesigned destructive buttons (`.btn.danger` / "Discard") with high-contrast Apple system red surface, specular top highlight, and crisp pure `#ffffff` text across all theme modes.
- Desktop: editor windows on macOS now use the main window's dark appearance and Window design (including Liquid Glass and live slider changes) instead of following the system theme. Windows and Linux editors keep sharing the main window's Light/Dark/System theme.
- Both: notifications and primary buttons (like Save) no longer render as glaring white elements in dark and Liquid Glass modes; they now consistently use dark surfaces with crisp light text.
- Desktop: Window design changes now glide smoothly, and the editor's confirmation dialog is frosted glass at higher strengths.

## [v1.0.5] - 2026-11-10

### Added

### Fixed

### Changed

- Chore(release) : fix release issue.

## [v1.0.4] - 2026-11-10

### Added

- Extension: automated Chrome Web Store publication and deployment in GitHub Actions release workflow.

### Fixed

### Changed

## [v1.0.3] - 2026-11-09

### Added

- Both: added a native **Support** (Buy Me a Coffee) section with a monochrome coffee icon in the desktop sidebar (below **Product Tour**), the Chrome extension popup (below **Copy selected area**), and `README.md`.
- Both: animated the support coffee icon with ambient steam wafting and a joyful rainbow color wave on hover across Desktop and Chrome Extension, respecting `prefers-reduced-motion`.
- Desktop: added a validated `open_external` Tauri command to open external `https://` links in the system's default browser.
- Extension: `pnpm build` and `scripts/PackageExtension.mjs` now generate a signed CRX3 archive (`daguerre.crx`) alongside `dist/` and `daguerre.zip`, and GitHub Releases attach `daguerre-extension-vX.Y.Z.crx`.
- Extension: added the Chrome Web Store badge and direct store installation links in `README.md` and the interactive showcase (`store/index.html`).

### Fixed

- Desktop: replaced POSIX bash pipeline in `desktop:build` with cross-platform `scripts/DesktopBuild.mjs` to support Windows environments and auto-detect cargo in `~/.cargo/bin`.
- Extension: Windows packaging in `scripts/PackageExtension.mjs` uses `tar` when creating `daguerre.zip`.
- Both: release verification tests handle CRLF line endings when reading `src-tauri/Cargo.lock`.

### Changed

- Both: unified all codebase modules, utilities, components, scripts, and unit tests to strict PascalCase naming convention across Desktop and Extension.

- Both: consolidated change detection and extension packaging into the CI `test` job, removed duplicate pre-tag release checks in `release.yml`, and updated `pnpm package` to alias `pnpm build`.
- Desktop: skipped `desktop-check` during release/manual runs so `desktop-build` starts immediately in parallel with `test` instead of compiling Rust twice across all three OS runners.
- Both: added author, homepage, and repository metadata to `package.json`, renamed `AGENT.md` to `AGENTS.md` with the post-task verification checklist, and removed obsolete `store/listing.md` and `to-do.md`.

## [v1.0.2] - 2026-11-06

### Added

### Fixed

- Ensure drive is called once after onboarding tour completion.

### Changed

## [v1.0.1] - 2026-11-06

### Added

- Desktop: an interactive 14-step product tour opens on first launch. It walks through all four capture modes, the editor tools, Copy Text, export options and themes, using a temporary sample that never touches your History, clipboard or settings.
- Desktop: replay the tour anytime from **Product Tour**, directly below Settings.
- Desktop: Windows and Linux get dedicated **Light**, **Dark** and **System** themes, which also apply to editor windows.
- Editor: every annotation tool shows its name below its icon, so you can find Pixelate, Steps, Text, Arrow and the shapes without hovering.
- Editor: collapse or expand the annotation toolbar to give the screenshot more room.
- Every GitHub release now includes the browser extension as a ready-to-load `dist` folder next to the desktop installers.

### Fixed

- Desktop: Liquid Glass is applied only on macOS. On Windows and Linux, an earlier glass setting switches to the Dark theme instead of a transparent window.
- Desktop: a saved glass strength no longer flashes before the app confirms it is running on macOS.
- Documentation links point to the correct repository.

### Changed

- The desktop app and browser extension now share one version number and are released together.
- Desktop: **Copy selected area** is shown as its own action below the three capture modes.
- Desktop: **Settings → Appearance** groups the theme choice and, on macOS, the Liquid Glass slider.
- History asks before **Clear all** in its own dialog instead of the browser's.
- The extension remembers the export quality in the page's local storage; a previously chosen quality resets once to 80%.

## [Desktop 0.0.4] - 2026-11-04

### Added

- Settings → Updates: check GitHub for a new version, then download and install it.
- Optional automatic updates, checked at launch and once a day.

### Fixed

- Editor and main windows no longer open off screen with several displays (unplugged monitors, mixed Retina and standard displays).
- Wayland screenshot permission handling and recovery after stalled requests.
- Unsupported Wayland shortcuts and window capture controls.

### Changed

- Wayland captures use the desktop screenshot portal.
- Wayland Screen mode captures the whole desktop.

## [Extension 1.0.0] - 2026-10-22

### Added

- Capture the visible area, the entire page (scrolls, stitches, and hides repeated sticky headers), a selected area, or every tab in the window.
- Area selection that scrolls the page when you drag to the edge, so selections can be taller than the screen.
- Capture progress dialog with Cancel; keyboard shortcuts, right-click menu and a 3, 5 or 10 second delay.
- Editor with crop handles, arrows, shapes, pen, highlighter, text, numbered steps and pixelate. Edits stay re-editable and support undo and redo.
- Export to lossless PNG, compressed JPEG or WebP with live size estimates, multi-page PDF, searchable PDF, clipboard and print.
- On-device text recognition (English): Copy Text and searchable PDFs.
- Local-only history with search, filters, bulk delete and undo.
- Silver-and-black theme with light and dark modes.

### Security

- Minimal permissions: no `tabs` permission, and access to all sites is optional, requested only for All tabs. No remote code.
