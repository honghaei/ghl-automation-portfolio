# SiteProof portfolio integration

Completed 16 December 2026 (Asia/Manila). Portfolio: `ghl-automation-portfolio`. Private local production preview: http://127.0.0.1:5177/project/siteproof . Changes remain local and unpublished. The standalone SiteProof application, data and running services were not modified.

## Product presentation

- Dedicated lazy-loaded product page at `/project/siteproof`, with `/projects/siteproof` compatibility through the existing case-study route.
- Business problem, users, accountable ownership, verified repair and handover outcomes lead the narrative. The product’s 157 reported checks and 11 UAT fixes appear only as supporting engineering evidence.
- Desktop Angular and phone-shaped Vue presentations use all 15 actual approved captures. The detail screen is labelled “Defect record”; register capabilities are described without claiming a different screenshot.
- Existing WorkflowExplorer reused with optional screenshot evidence, disclaimer and per-model kind labels. Twelve stages explain role, input, processing, output and backend involvement. Both approval and rework paths are interactive. Existing projects keep their original labels and behavior.
- React floor-plan simulation uses the actual Type B SVG, normalized positions and inverse SVG transforms for panning. Marker and list selection, severity/status filters, empty state, zoom, pointer/keyboard pan, reset, illustrative evidence and repair history work locally.
- Readiness simulator reproduces `inspectionComplete && blockers === 0`. Non-blocking observations remain visible; an uninspected empty unit is not automatically ready.
- Interactive architecture explains Angular/Vue → shared FastAPI → SQLite and protected evidence storage, with refresh/polling synchronization explicitly distinguished from WebSockets.
- Engineering disclosures connect Angular, Vue and shared implementation choices to their user-facing benefits.
- Archive/category/search integration, a reusable technology filter, and Angular/Vue.js in home skills and development description. Every prior project record remains present.

## Actual results

| Check | Result |
|---|---|
| Production TypeScript/Vite build | Passed; final build 12.90 s |
| Portable browser matrix | **19 passed, 2 skipped, 0 failed**; 184.86 s |
| Engines | Chromium, Firefox, Playwright WebKit |
| Existing mascot/audio/tour regressions | **32 passed, 0 failed** after compiling the documented prerequisites into `.local/legacy-tests` |
| Additional final-build phone interaction/layout check | **1 passed**; repeat of the responsive case, not added to distinct totals |
| Total distinct passing checks | **51** |
| Console/page errors | **0** in complete matrix audit attachments |
| Standalone product calls | **0**; requests to ports 4200/5180/8000 blocked during tests |
| Native Chromium zoom | **90%, 100%, 125%** through actual tab zoom; DPR/viewport and interaction verified |
| Responsive matrix | 1920×1080, 1440×900, 1024×768, 768×1024, 390×844, 320×568 in all engines |

The two skips are native Chromium extension zoom in Firefox and WebKit. Their layout and interactive checks run normally. Browser-engine testing is not actual Safari, physical phone, touch hardware or camera testing. Mobile-sized workflow and readiness interactions were additionally exercised on the final Chromium build.

Every gallery selector loads its actual image; full-image opening works. Tests cover all twelve workflow nodes, both scenarios, playback/step/restart and expanded/Escape behavior; marker keyboard/mouse selection, filters, empty results, pan/zoom/reset; readiness transitions, non-blockers and reset; architecture nodes; all fifteen engineering disclosures; archive/technology filtering, page anchors and both route aliases. All fourteen prior project routes plus the homepage receive engine smoke checks. Existing mascot/tour tests supplement those route checks, rather than claiming comprehensive new UAT of every legacy feature.

## Visual review and performance

The actual desktop, tablet and phone captures were inspected. An initial hero aspect-ratio issue was fixed; source captures retain correct proportions. Marker hit regions were enlarged. Route-scoped styling preserves the portfolio’s navy/blue-wave identity with SiteProof’s orange accent; reduced-motion settings are respected.

Approved capture optimization: **1,050,966 bytes → 653,272 bytes (37.84% smaller)** across 15 WebP files, retaining their source dimensions. Provenance includes original relative paths and SHA-256 hashes; original screenshots were verified unchanged. Nonessential screenshot images use native lazy loading. The showcase route is lazy-loaded and not fetched on the homepage.

Final route bundle: **28.28 kB raw / 9.84 kB gzip**; route CSS **10.45 kB / 2.72 kB gzip**. One unthrottled local Chromium observation reached the rendered hero in **248 ms**; raw navigation/paint/resource data is in `performance.json`. This is a local observation, not a capacity claim or a Lighthouse score. The build retains a **682.40 kB** shared-chunk warning; broader portfolio bundle restructuring was kept outside this integration.

## Boundaries and remaining limitations

The portfolio simulations are React components, clearly labelled separately from actual Angular/Vue screenshots and the locally running product. They keep fictional state in memory and make no product API calls. No product localhost links, credentials, tokens, database files, environment configuration or private uploaded evidence were published or copied. Only approved captures, authored geometry/favicon and the clearly labelled synthetic test-image fixture were copied.

The dependency audit reports **five advisories: three moderate and two high** across existing Vite/esbuild, React Router and semver dependencies. Their locked versions match the pre-integration baseline. No unrelated forced upgrade was applied. Review these dependencies before a public release; this local functional verification is not a security certification. New Playwright is a development dependency only. No paid service is required.

Initial exploratory test setup needed native-select label matching adjusted and the legacy TypeScript test files compiled. These harness issues were corrected; failed/interrupted exploratory runs are not counted as passes. Existing untracked SupportFlow/component files were preserved.

## Reproduce

```powershell
npm install
npm run build
npm run preview:siteproof
# In another terminal; install browser engines once if needed:
npx playwright install chromium firefox webkit
npm run test:siteproof
```

The preview binds only to 127.0.0.1:5177. Native zoom uses a temporary extension generated by the test. Screenshots and reports are in `docs/siteproof`; temporary profiles, traces and compilation output stay in `.local`. `changed-files.json` lists integration changes. No deployment or Git push was performed.

## Evidence

- [Screenshot review gallery](SCREENSHOTS.html)
- [Complete portable browser result](three-engine-results.json)
- [Additional final phone check](mobile-results.json)
- [Existing regression TAP](legacy-test-results.tap)
- [Native zoom geometry](native-zoom.json)
- [Performance observation](performance.json)
- [Asset provenance](asset-provenance.json)
- [Verification summary](verification-summary.json)
