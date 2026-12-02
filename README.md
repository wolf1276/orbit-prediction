# ORBIT Landing Page

Buildless landing page for **ORBIT** — Solana prediction markets with portfolio-backed lending.

## Concept

ORBIT is presented as a **proposed architecture** where prediction markets, AMM liquidity, portfolio valuation, risk monitoring, and settlement share one native system. The lending model shown is **portfolio-backed**: borrowers do not need to post extra collateral, but loans are backed by existing holdings and carry liquidation risk.

## Run locally

No dependencies or build step required.

1. Open `index.html` directly in a browser, or serve the folder locally:
   ```bash
   python3 -m http.server 8000
   ```
2. Visit `http://localhost:8000`.

## Files

- `index.html` — semantic page structure, content, original SVG illustrations.
- `styles.css` — palette, typography, layout, responsive behavior, focus/reduced-motion styles.
- `script.js` — progressive enhancement: mobile nav, scroll reveal, sample market, portfolio-backed loan demo.
- `PLAN.md` — implementation plan and acceptance checklist.
- `self-check.mjs` — Node assert smoke checks.
- `PALETTE.md` / `PRODUCT.md` — user-provided requirements.

## Features

- Editorial hero: “Prediction markets. More possibilities.” with “Borrow without posting extra collateral.”
- Interactive YES/NO sample market with illustrative prices and payout.
- Whitepaper-led “The Protocol” section covering performance screening, borrower consent, lender review, escrow recovery paths, and a binding risk/capital approval gate.
- Portfolio-backed loan demo with portfolio value, borrow amount, and market stress controls.
- Scroll reveal for every section.
- Transparent technology-logo ticker with hover/focus pause and reduced-motion support.
- Responsive layout, visible focus, reduced-motion support, progressive enhancement.

## Checks

Run the self-check:

```bash
node self-check.mjs
```

The check verifies required files, key sections/IDs, palette/product language, accessibility hooks, CTA targets, and interactive controls.

## Content notes

- **Proposed architecture**: labels and flows are conceptual unless specified.
- **Illustrative values**: demo numbers, limits, thresholds, and payouts are illustrative.
- **No extra collateral**: borrowers do not post extra collateral in this concept; lending is portfolio-backed, not unsecured.
- **Risk**: automatic liquidation through the native PM AMM is intended to reduce loss, but cannot guarantee zero loss due to liquidity, slippage, or oracle delays/gaps.
- **Unspecified**: exact eligibility, LTV, thresholds, oracle design, funding, repayment, and default mechanics remain to be specified.
- No fake metrics, no live data, no wallet/loan execution.

## Visual assets
`assets/logo.png` and `assets/halftone-clouds.png` are user-supplied. Hero engraving and footer landscape were generated for this landing page. `newspaper.css` contains the newspaper layout and latest visual refinements; `footer.css` styles the scenic footer.
