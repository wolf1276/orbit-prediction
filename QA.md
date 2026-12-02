# Landing page verification

Passed `node self-check.mjs` and Playwright browser checks on 2026-12-02.

- YES/NO selection retains 62¢/38¢ prices; outcome payout changes correctly.
- Architecture nodes and native controls reveal details on hover, focus, and activation.
- Four scroll chapters highlight the sticky PM AMM architecture.
- Portfolio borrowing stays within the illustrative 50% origination limit.
- Price decline triggers the illustrative 80% liquidation threshold.
- Liquidation includes a disclosed 5% execution haircut.
- Mobile menu opens, closes, and responds to Escape.
- Navigation and content remain available with JavaScript disabled.
- No horizontal overflow at 390, 768, and 1440 pixels.
- Reduced motion and long-section scroll reveals checked.
- No browser JavaScript errors in tested journeys.

Browser checks used an existing local Playwright installation; the landing page has no runtime dependencies. This is a frontend concept. Wallets, lending, oracles, liquidation execution, and deployed contracts are not connected or verified.

Latest revision checks: seven interactive field paths, keyboard selection, pressed states, reduced-motion animation, eight dummy footer links, removed old footer and bottom strip, landscape-cover overlay at desktop/mobile, and no horizontal overflow passed browser verification.

Static architecture revision: five visible layers, zero architecture controls, lending stress behavior, JavaScript syntax and smoke checks, no browser errors or overflow at 390/768/1024/1440/1920px verified.

Newspaper restyle: smoke checks and browser verification at 390/768/1024/1440/1920px passed without overflow or JavaScript errors; mobile navigation and market selection verified.

Protocol replacement: extracted the supplied six-page AQRA PDF and visually checked page 2 recovery table/eligibility/funding details. Verified three process steps and three recovery paths, absence of the old architecture, valid anchors, no JS errors, and no overflow at 390/768/1440/1920px.
