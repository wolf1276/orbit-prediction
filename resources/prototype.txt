# ORBIT landing page

Buildless HTML/CSS/JavaScript prototype for a proposed prediction-market protocol with portfolio-backed credit.

## Run and check

```sh
python3 -m http.server 8000
node self-check.mjs
node --check script.js
```

No package manager, build step, lint configuration, or runtime dependencies.

- `index.html`: dark editorial landing, static credit illustration, resolution replay, FAQ.
- `demo.html`: separate interactive simulator. No sliders or simulator logic run on the landing.
- `editorial.css`: active design system, responsive layouts, local fonts, focus and reduced-motion support.
- `script.js`: mobile navigation, existing simulator formulas, scenario presets, resolution replay.
- `self-check.mjs`: local links, simulator isolation, exact formula regressions, dynamic borrowing clamp, accessibility hooks.
- `PRODUCT.md`: source product constraints; preserves the portfolio-backed lending boundary.

Existing `styles.css`, `visual-update.css`, `footer.css`, and `newspaper.css` remain in the repo as prior work but are no longer loaded. Pre-redesign page/script/check copies were saved under `/tmp/orbit-before-redesign` during this session.

## Product boundaries

Solana is the product direction; Arc Testnet/local prototype evidence is separate. Stack logos identify exploratory technology, not verified integrations or endorsements. Exact eligible assets, production LTV, oracle design, repayment validation, and committed capital remain unspecified.

The demo limits initial debt to 50% of the initial eligible portfolio, uses an illustrative 80% debt/stressed-value liquidation threshold, and a 5% execution haircut. Fees and interest are excluded. Presets: Baseline (10,000 / 3,000 / 15%), Drawdown (10,000 / 3,000 / 60%), Liquidation (10,000 / 5,000 / 60%). Reset restores Baseline.

Existing holdings back the debt. No extra collateral does not mean unsecured lending. Liquidation cannot guarantee zero loss because liquidity, slippage, and oracle delays or gaps affect execution. No wallet, transactions, live quotes, fundraising claims, or fabricated testimonials.

## Assets

ORBIT logo and existing engraving retained. Original SVG line art; no Kimia imagery, copy, code, logos, or claims reused. Local Poppins 300/400/500 and Geist Mono fonts include licenses in `assets/fonts`. Existing stack asset sources are documented in `assets/stack/SOURCES.md`.
