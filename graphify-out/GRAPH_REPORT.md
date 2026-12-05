# Graph Report - Daguerre (2026-12-05)

## Corpus Check

- 136 files · ~112,461 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .toml 24, (none) 7, .plist 1)

## Summary

- 1305 nodes · 2755 edges · 116 communities (79 shown, 37 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.85)
- Token cost: 12,000 input · 3,500 output

## Graph Freshness

- Built from commit: `1e279455`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- DocumentImport.ts
- Product Promo Assets
- Chrome Extension Manifest
- capture.rs
- selection.rs
- Tauri Application Configuration
- Clipboardext Module
- Db.ts
- Remotion Video Generation
- CapturePage.tsx
- Linux Wayland Portal Capture
- Live Text OCR Engine
- Extension Background Capture
- Home.tsx
- Liquid Glass Desktop Theme
- Desktop Settings and Shortcuts
- Product Promo Assets
- pick
- select
- With Module
- Interactive Editor Canvas
- Tsconfig Module
- devDependencies
- Overlay Html Host Module
- Chrome Extension Manifest
- filter_window
- Popup.tsx
- Name Module
- With Module
- Interactive Editor Canvas
- Package Module
- Interactive Editor Canvas
- CI Verification Workflow
- Apple Certificate Module
- Live Text OCR Engine
- Interactive Editor Canvas
- Eslint.Config.Js Module
- Steps Module
- Name Module
- Release Ref Module
- test/Chrome.ts
- Editor.tsx
- Bumpversion Module
- Dependabot Automation
- Chrome Extension Id Module
- tag
- Icons Module
- Args() Module
- verify
- Pending Module
- Name Module
- Permissions Module
- Steps Module
- Packageextension Module
- Live Text OCR Engine
- Releaseautomation.Test Module
- Automated Release Pipeline
- Editor
- Changed Module
- Interactive Editor Canvas
- Home Module
- Overlay Module
- Themecontrast.Test Module
- Test Module
- Encode Module
- GenerateAssets.mjs
- Live Text OCR Engine
- Request Module
- Lint-Staged Module
- Repository Module
- .Prettierrc Module
- Build Module
- Definition Of Done Module
- Home.test.tsx
- desktop/Theme.ts
- History.tsx
- take_capture
- test/Chrome.ts
- @tauri-apps/api
- Background.test.ts
- Capture.ts
- fake-indexeddb
- unit/Editor.test.tsx
- capture_screen
- Daguerre Module
- Popup HTML Host
- screen_access
- jsdom@^26.1.0
- @types/node@^26.6.5
- @types/react-dom@^19.3.0
- prettier@^3.9.10
- @remotion/shapes@^4.0.542
- @tauri-apps/cli@^2.12.4
- @testing-library/dom@^10.4.2
- @types/react@^19.3.0

## God Nodes (most connected - your core abstractions)

1. `Editor()` - 67 edges
2. `vitest` - 41 edges
3. `react` - 36 edges
4. `Home()` - 35 edges
5. `scripts` - 27 edges
6. `History()` - 25 edges
7. `remotion` - 25 edges
8. `THEME` - 21 edges
9. `with` - 21 edges
10. `addShot()` - 20 edges

## Surprising Connections (you probably didn't know these)

- `Live Text OCR & Searchable PDF` --implements--> `OcrService` [INFERRED]
  README.md → src/lib/OcrService.ts
- `Annotation Suite` --implements--> `bounds()` [INFERRED]
  README.md → src/editor/Draw.ts
- `Annotation Screenshot` --references--> `bounds()` [INFERRED]
  store/screenshots/1-annotate.png → src/editor/Draw.ts
- `Capture Engine` --implements--> `CapturePage()` [INFERRED]
  README.md → src/desktop/CapturePage.tsx
- `Desktop Capture Screenshot` --references--> `CapturePage()` [INFERRED]
  store/desktop/1-capture.png → src/desktop/CapturePage.tsx

## Import Cycles

- None detected.

## Hyperedges (group relationships)

- **Capture and Edit Workflow** — readme_capture_engine, readme_annotation_suite, readme_live_text_ocr [INFERRED 0.95]

## Communities (116 total, 37 thin omitted)

### Community 0 - "DocumentImport.ts"

Cohesion: 0.12
Nodes (22): decodeViaImageElement(), DOCUMENT_ACCEPT, documentTitle(), drawToPng(), extensionOf(), formatImportSummary(), IMAGE_EXTENSIONS, IMAGE_MIME_TYPES (+14 more)

### Community 1 - "Product Promo Assets"

Cohesion: 0.10
Nodes (44): react, remotion, AUDIO_MARKERS, AudioTrigger, ChromeWebStoreBadge(), DaguerreAppIcon(), DaguerreLogoSvg(), GitHubBadge() (+36 more)

### Community 2 - "Chrome Extension Manifest"

Cohesion: 0.06
Nodes (43): action, default_icon, default_popup, default_title, background, service_worker, type, description (+35 more)

### Community 3 - "capture.rs"

Cohesion: 0.13
Nodes (16): centre_point(), centre_point_converts_pixels_to_points(), clamps_to_the_capture(), detects_wayland_without_requiring_xdg_session_type(), err(), finds_the_monitor_under_the_pointer(), monitor_area(), monitor_at_cursor() (+8 more)

### Community 4 - "selection.rs"

Cohesion: 0.15
Nodes (13): activate_app(), cursor_point(), CursorPoint, keeps_windows_overlapping_the_monitor(), maps_cursor_onto_monitor_units_only_when_inside(), overlay_frame(), overlay_info(), OverlayInfo (+5 more)

### Community 5 - "Tauri Application Configuration"

Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, frontendDist (+26 more)

### Community 6 - "Clipboardext Module"

Cohesion: 0.07
Nodes (16): ACTIONS, allows_only_clean_https_external_urls(), args(), capture_arg(), external_url(), open_external(), PAGES, parse_theme_blend() (+8 more)

### Community 7 - "Db.ts"

Cohesion: 0.19
Nodes (15): Clipboard HTML Host, orderMultiPagePdfShots(), rename(), clearAll(), remove(), addShot(), clearShots(), deleteShots() (+7 more)

### Community 8 - "Remotion Video Generation"

Cohesion: 0.07
Nodes (27): scripts, assets:capture, assets:generate, build, changelog:update, coverage, coverage:badge, desktop:build (+19 more)

### Community 9 - "CapturePage.tsx"

Cohesion: 0.25
Nodes (8): Capture Engine, CapturePage(), DELAYS, MODES, when(), Action, Desktop Capture Screenshot, Capture Modes Screenshot

### Community 10 - "Linux Wayland Portal Capture"

Cohesion: 0.12
Nodes (9): accepts_only_local_screenshot_files(), cancellation_does_not_require_a_screenshot_uri(), portal_request_lifecycle(), preserves_permission_failure_instead_of_falling_back(), request(), screenshot(), screenshot_path(), screenshot_response() (+1 more)

### Community 11 - "Live Text OCR Engine"

Cohesion: 0.11
Nodes (20): Live Text OCR & Searchable PDF, tesseract.js, LiveTextLayer(), PdfImage, asset(), getWorker(), isSegment(), isWord() (+12 more)

### Community 12 - "Extension Background Capture"

Cohesion: 0.16
Nodes (26): Area, capture(), captureAllTabs(), captureFullPage(), captureSelection(), COMMANDS, copyCapture(), ensureOffscreen() (+18 more)

### Community 13 - "Home.tsx"

Cohesion: 0.18
Nodes (8): Home HTML Host, Home(), changeBlend(), copy(), loadThemeBlend(), openEditor(), showThemeBlend(), copyPng()

### Community 14 - "Liquid Glass Desktop Theme"

Cohesion: 0.14
Nodes (13): CAPTURE_HINT, CAPTURE_MODES, copyText(), downloadBlob(), guardClose(), leaveToHistory(), NO_URL_LABEL, printPage() (+5 more)

### Community 15 - "Desktop Settings and Shortcuts"

Cohesion: 0.20
Nodes (16): SettingsPage(), record(), TRAY_ICONS, TrayIcon, UpdateButton(), updateMessage(), ACTION_LABELS, formatShortcut() (+8 more)

### Community 16 - "Product Promo Assets"

Cohesion: 0.11
Nodes (9): puppeteer-core@^25.16.0, puppeteer-core, rows, { total }, css, css, declared, files() (+1 more)

### Community 17 - "pick"

Cohesion: 0.21
Nodes (13): cancels_on_nothing_or_an_empty_region(), crop(), crops_a_region_in_capture_pixels(), finish_selection(), Frame, frame(), pick(), PickableWindow (+5 more)

### Community 18 - "select"

Cohesion: 0.31
Nodes (9): cancel(), close_overlays(), Kind, Region, Window, overlay_window(), resolve_window_image(), resolves_window_image_using_fallback_when_standalone_missing() (+1 more)

### Community 19 - "With Module"

Cohesion: 0.10
Nodes (20): with, body_path, client-id, client-secret, extension-id, fail_on_unmatched_files, fetch-depth, file-path (+12 more)

### Community 20 - "Interactive Editor Canvas"

Cohesion: 0.16
Nodes (15): createSample(), DEMO_SHAPES, EDITOR_STATES, getTarget(), Preview, ProductTour(), STEPS, syncPopoverTheme() (+7 more)

### Community 21 - "Tsconfig Module"

Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, isolatedModules, jsx, lib, module, moduleResolution (+11 more)

### Community 22 - "devDependencies"

Cohesion: 0.10
Nodes (20): devDependencies, husky@^9.1.7, lint-staged@^17.6.0, remotion@^4.0.542, @remotion/cli@^4.0.542, @testing-library/react@^16.3.3, @types/chrome@^0.3.6, typescript@^7.0.2 (+12 more)

### Community 23 - "Overlay Html Host Module"

Cohesion: 0.19
Nodes (12): Overlay HTML Host, finish(), inside(), Overlay(), onUp(), OverlayInfo, PickableWindow, Point (+4 more)

### Community 24 - "Chrome Extension Manifest"

Cohesion: 0.22
Nodes (10): readVersions(), buildDesktop(), require, resolveAppleSigningIdentity(), resolveCargoEnv(), PRODUCTS, readVersion(), releaseNotes() (+2 more)

### Community 25 - "filter_window"

Cohesion: 0.38
Nodes (6): filter_window(), filters_windows_by_layer_alpha_onscreen_and_system_apps(), raw_window(), raw_windows(), RawWindow, windows_on()

### Community 26 - "Popup.tsx"

Cohesion: 0.10
Nodes (32): react-dom, formatReleaseDate(), openExternal(), Page, PAGES, renderInlineMarkdown(), root, UpdateChangelog() (+24 more)

### Community 27 - "Name Module"

Cohesion: 0.15
Nodes (14): if, name, runs-on, strategy, strategy, args, name, os (+6 more)

### Community 28 - "With Module"

Cohesion: 0.14
Nodes (14): with, cache, cache-all-crates, components, fetch-depth, if-no-files-found, key, name (+6 more)

### Community 29 - "Interactive Editor Canvas"

Cohesion: 0.23
Nodes (14): is_wayland(), copy_text(), dock_follows_visible_main_and_editor_windows(), dock_visible(), hide_main(), run(), set_theme_blend(), show_home() (+6 more)

### Community 30 - "Package Module"

Cohesion: 0.12
Nodes (15): author, description, @vitejs/plugin-react@^6.1.2, engines, node, homepage, keywords, license (+7 more)

### Community 31 - "Interactive Editor Canvas"

Cohesion: 0.21
Nodes (12): Tauri App Icon, apply_liquid_glass(), editor_label(), editor_windows_are_labelled_by_screenshot_id(), keep_on_screen(), move_window(), open_editor(), print() (+4 more)

### Community 32 - "CI Verification Workflow"

Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, if, name, needs, runs-on, jobs (+4 more)

### Community 33 - "Apple Certificate Module"

Cohesion: 0.15
Nodes (13): APPLE_CERTIFICATE, APPLE_CERTIFICATE_PASSWORD, APPLE_ID, APPLE_PASSWORD, APPLE_SIGNING_IDENTITY, APPLE_TEAM_ID, BASE_REF, BEFORE (+5 more)

### Community 34 - "Live Text OCR Engine"

Cohesion: 0.12
Nodes (17): dependencies, driver.js@^1.10.2, pdfjs-dist@^6.5.438, react@^19.3.1, react-dom@^19.3.1, @tauri-apps/api@^2.12.4, @tauri-apps/plugin-autostart@^2.7.0, @tauri-apps/plugin-process@^2.4.0 (+9 more)

### Community 35 - "Interactive Editor Canvas"

Cohesion: 0.15
Nodes (13): Architecture Map, Release Ownership, Release Changelog, Editor HTML Host, History HTML Host, Daguerre Overview, Compressed, root (+5 more)

### Community 36 - "Eslint.Config.Js Module"

Cohesion: 0.18
Nodes (10): eslint@^10.13.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.13.0, typescript-eslint@^8.72.1, eslint, @eslint/js, eslint-plugin-react-hooks (+2 more)

### Community 37 - "Steps Module"

Cohesion: 0.35
Nodes (11): steps, steps, steps, id, if, name, run, shell (+3 more)

### Community 38 - "Name Module"

Cohesion: 0.18
Nodes (11): name, url, pages, environment, if, name, needs, permissions (+3 more)

### Community 39 - "Release Ref Module"

Cohesion: 0.18
Nodes (11): release_ref, on, pull_request, push, workflow_call, workflow_dispatch, branches, default (+3 more)

### Community 40 - "test/Chrome.ts"

Cohesion: 0.12
Nodes (8): @testing-library/react, vitest, FakePointerEvent, imageBlob(), sizes, mockShortcuts, open(), platform

### Community 41 - "Editor.tsx"

Cohesion: 0.11
Nodes (31): Annotation Suite, COLORS, Drag, bounds(), constrain(), distToSegment(), drawShape(), font() (+23 more)

### Community 42 - "Bumpversion Module"

Cohesion: 0.44
Nodes (10): bumpVersion(), getPreviousTag(), git(), resolveNextVersion(), validateVersion(), hasRemote(), publishRelease(), getReleaseSection() (+2 more)

### Community 43 - "Dependabot Automation"

Cohesion: 0.20
Nodes (9): minor-and-patch, update-types, interval, updates, directory, groups, package-ecosystem, schedule (+1 more)

### Community 44 - "Chrome Extension Id Module"

Cohesion: 0.29
Nodes (7): CHROME_EXTENSION_ID, VERSION, publish, env, name, needs, runs-on

### Community 45 - "tag"

Cohesion: 0.22
Nodes (9): tag, on, push, workflow_dispatch, tags, description, required, type (+1 more)

### Community 46 - "Icons Module"

Cohesion: 0.42
Nodes (8): chunk(), crc32(), CRC_TABLE, encodePng(), insideRoundedRect(), isInk(), render(), renderTray()

### Community 47 - "Args() Module"

Cohesion: 0.43
Nodes (6): binaries_changed(), BinaryId, detects_when_a_watched_binary_is_replaced_or_removed(), should_exit_on_binary_change(), skips_binary_exit_while_updating(), watched_binaries()

### Community 48 - "verify"

Cohesion: 0.29
Nodes (7): verify, sha, tag, version, name, outputs, runs-on

### Community 49 - "Pending Module"

Cohesion: 0.20
Nodes (8): Pending, registers_only_known_actions_with_keys(), set_shortcuts(), set_updating(), Shortcuts, take_pending(), Updating, wanted_shortcuts()

### Community 50 - "Name Module"

Cohesion: 0.29
Nodes (7): name, needs, secrets, uses, with, build, release_ref

### Community 51 - "Permissions Module"

Cohesion: 0.29
Nodes (7): permissions, permissions, contents, id-token, pages, permissions, permissions

### Community 52 - "Steps Module"

Cohesion: 0.28
Nodes (9): TAG, steps, env, id, if, name, run, uses (+1 more)

### Community 53 - "Packageextension Module"

Cohesion: 0.48
Nodes (5): buildCrxBuffer(), encodeField(), encodeVarint(), packageExtension(), verifyExtension()

### Community 54 - "Live Text OCR Engine"

Cohesion: 0.33
Nodes (3): ocrAssets(), require, stripCdn()

### Community 55 - "Releaseautomation.Test Module"

Cohesion: 0.36
Nodes (6): cleanGitEnv(), createRepository(), git(), root, runScript(), temporary

### Community 57 - "Automated Release Pipeline"

Cohesion: 0.33
Nodes (5): concurrency, cancel-in-progress, group, jobs, name

### Community 58 - "Editor"

Cohesion: 0.13
Nodes (26): clamp(), Editor(), applyCrop(), autoScroll(), commit(), commitText(), copy(), copyText() (+18 more)

### Community 59 - "Changed Module"

Cohesion: 0.40
Nodes (5): classify(), DESKTOP, EXTENSION, NEITHER, under()

### Community 61 - "Interactive Editor Canvas"

Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 62 - "Home Module"

Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 63 - "Overlay Module"

Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 64 - "Themecontrast.Test Module"

Cohesion: 0.40
Nodes (3): contrast(), css, luminance()

### Community 65 - "Test Module"

Cohesion: 0.33
Nodes (6): test, desktop, if, name, outputs, runs-on

### Community 68 - "GenerateAssets.mjs"

Cohesion: 0.47
Nodes (4): createSolidPng(), chunk(), crc32(), generateAssets()

### Community 69 - "Live Text OCR Engine"

Cohesion: 0.50
Nodes (3): allowBuilds, esbuild, tesseract.js

### Community 70 - "Request Module"

Cohesion: 0.83
Nodes (3): copy_png(), raw_body(), save_file()

### Community 71 - "Lint-Staged Module"

Cohesion: 0.67
Nodes (3): lint-staged, *.{json,md,yml,yaml,html,css}, *.{ts,tsx,js,mjs,cjs}

### Community 72 - "Repository Module"

Cohesion: 0.67
Nodes (3): repository, type, url

### Community 77 - "Home.test.tsx"

Cohesion: 0.25
Nodes (7): cmds(), lastShortcuts(), nav(), openSettings(), renderHome(), runCapture, shortcutsSent()

### Community 78 - "desktop/Theme.ts"

Cohesion: 0.53
Nodes (4): applyTheme(), changeTheme(), onMac(), Theme

### Community 79 - "History.tsx"

Cohesion: 0.16
Nodes (24): CaptureMode, Shot, buildPdf(), canvasToPdf(), fileName(), hostOf(), jpeg, WIN_ANSI (+16 more)

### Community 81 - "test/Chrome.ts"

Cohesion: 0.25
Nodes (8): ChromeMock, createChrome(), event(), installChrome(), Listener, PNG_DATA_URL, storageArea(), playCaptureSound

### Community 82 - "@tauri-apps/api"

Cohesion: 0.28
Nodes (9): @tauri-apps/api, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, applyEditorGlass(), loadBlend(), watchEditorGlass(), Updater, UpdateState (+1 more)

### Community 84 - "Capture.ts"

Cohesion: 0.33
Nodes (5): runCapture(), sleep(), loadAudioData(), playCaptureSound(), importCaptureSound()

### Community 86 - "unit/Editor.test.tsx"

Cohesion: 0.27
Nodes (7): Edits, defaultBitmap, button(), canvas(), drag(), savedEdits(), status()

### Community 87 - "capture_screen"

Cohesion: 0.46
Nodes (6): capture_screen(), CaptureInfo, encode_png(), encodes_a_png(), portal_capture(), store()

### Community 106 - "Popup HTML Host"

Cohesion: 0.67
Nodes (3): Popup HTML Host, Extension App Icon 128px, root

### Community 107 - "screen_access"

Cohesion: 0.67
Nodes (3): CGPreflightScreenCaptureAccess(), CGRequestScreenCaptureAccess(), screen_access()

## Knowledge Gaps

- **26 isolated node(s):** `Region`, `Window`, `daguerre`, `Live Text OCR & Searchable PDF`, `Full Page Capture Screenshot` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 498 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `Architecture Map` connect `Interactive Editor Canvas` to `Interactive Editor Canvas`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Editor()` (e.g. with `print()` and `redo()`) actually correct?**
  _`Editor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Region`, `Window`, `daguerre` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentImport.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._
- **Why does `Compressed` connect `Interactive Editor Canvas` to `Editor.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Home()` (e.g. with `loadThemeBlend()` and `loadShortcuts()`) actually correct?**
  _`Home()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Product Promo Assets` be split into smaller, more focused modules?**
  _Cohesion score 0.10343814281516309 - nodes in this community are weakly interconnected._
