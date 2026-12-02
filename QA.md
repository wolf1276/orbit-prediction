# Redesign verification — 2026-12-02

- Implemented in the existing buildless repo; no deploy, commit, or dependency additions.
- Landing contains zero range inputs; working simulator moved to `demo.html` per the latest user instruction.
- `node self-check.mjs`: PASS. Checks local links, duplicate IDs, four FAQ rows, simulator isolation, palette/accessibility hooks, exact 35.3 / 75.0 / 125.0 percent examples, dynamic borrowing clamp.
- `node --check script.js`: PASS. No package.json, build, lint, or other test command exists.
- Browser checked at 390, 768, 1024, 1440 px: no document horizontal overflow on landing or demo. At 1024, all protocol panels have no internal vertical overflow. Tablet panels/previews stack at 900px and below.
- Keyboard: menu Enter opens, Escape closes and returns focus; native FAQ summary Enter expands; Replay Enter works; slider ArrowRight updates immediately (15% -> 16%). Visible focus styles defined for all interactive controls.
- Browser presets: Drawdown -> 75.0%, Liquidation -> 125.0%, Baseline/Reset -> 35.3%. Three native sliders retain 44px minimum touch areas at each viewport.
- Anchors: protocol and resolution remain below the sticky header. Landing never hides sections with scroll observers, so fast scrolling cannot skip content reveals.
- Contrast calculation: primary text at least 14.93:1, secondary at least 6.55:1, periwinkle at least 10.79:1 on the three surface colors. Text/icons distinguish loan states.
- Reduced motion: CSS disables animations/transitions/smooth scrolling; JS media query bypasses state emphasis and resolution animation. Reduced-motion JS branch exercised by self-check. OS preference was not toggled in the browser.
- No browser console errors observed during landing/demo interactions.
- Desktop/mobile full-page captures saved in the session workspace `verification/`. Preview server at http://127.0.0.1:8017.

Remaining limits: native browser touch emulation and physical mobile hardware were not available; no screen-reader session or real financial execution tested. Protocol evidence remains existing source copy, not a fresh protocol audit. Markdown resource links are actual repo documents and render as plain text on the static server.

Prior uncommitted CSS files and product source preserved. Prior HTML/script/check backed up at `/tmp/orbit-before-redesign`; backups are temporary and not versioned.
