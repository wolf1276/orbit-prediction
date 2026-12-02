# ORBIT Landing Page Plan

## Brief
- Build a complete, polished, local, buildless landing page for **ORBIT**: Solana prediction markets with portfolio-backed lending.
- Reference direction: detailed celestial engraving, white/paper editorial feel, giant elegant centered serif, editorial navigation, generous asymmetry.
- **PALETTE.md**: `#2A4343` deep teal ink/dark panels, `#416B66` secondary teal, `#646756` olive, `#F1D49A` warm yellow, `#D35E36` burnt orange accent/AMM heart/active interactions, `#C0C29D` pale sage. Pale neutral paper derived from warm yellow. Accessible contrast.
- **PRODUCT.md (latest, supersedes prior lending assumptions)**: lending secured by existing portfolio and holdings. Borrowers need not post **extra** collateral. Not unsecured; portfolio-backed. Mechanism: eligible portfolio/holdings valued -> portfolio-backed borrowing limit -> health monitoring -> automated liquidation through native prediction market AMM near risk threshold -> proceeds repay debt. AMM at heart. No invented oracle/keeper integrations, audited status, live metrics. Automatic liquidation intended to reduce loss, cannot guarantee zero loss due to liquidity/slippage/oracle delays/gaps. Exact eligible assets, LTV, thresholds unspecified and illustrative.

## Design Direction
- **Hero**: short and editorial. Headline `Prediction markets. More possibilities.` Prominent subline `Borrow without posting extra collateral.` No disclaimer clutter in hero.
- **Signature**: intricate original SVG celestial/astronomical linework; PM×AMM heart with orange AMM core.
- **Tone**: editorial, engraved, precise; no generic dashboard, no gradients.

## IA
1. **Editorial nav** - brand, anchors, CTA, mobile/keyboard accessible.
2. **Hero** - oversized centered serif, short copy, celestial SVG, working CTAs.
3. **Interactive YES/NO sample market** - illustrative prices/probabilities, keyboard/focus/mobile.
4. **PM × AMM central heart** - proposed architecture: outcome markets, liquidity, portfolio valuation, risk engine, PM AMM liquidation, settlement/oracle. Scroll-revealed details; hover/focus/tap zoom. Labels proposed.
5. **Portfolio-backed loan demo** - portfolio value + borrow amount + market price stress controls. Shows healthy / at liquidation threshold states, illustrative liquidation proceeds vs debt. Simple assumptions explained. No real wallet/loan/transaction.
6. **Resolution** - market resolution/settlement flow and connection to risk/liquidation architecture; distinct from "extra collateral".
7. **Closing** - concise statement, working CTAs, succinct risk/disclaimer note.

## Interaction & Quality
- Scroll reveal every section (IntersectionObserver), visible by default/reduced motion.
- Hover zoom illustrations/diagram details; keyboard focus and mobile tap equivalents.
- Responsive, visible focus, semantic landmarks, labels, accessible contrast.
- Progressive enhancement; no dependencies.

## Files
- `PLAN.md`, `index.html`, `styles.css`, `script.js`, `README.md`, `self-check.mjs`

## Acceptance Checklist
- [x] Buildless local HTML/CSS/JS, no dependencies.
- [x] Hero exact messaging direction with "Borrow without posting extra collateral".
- [x] No unsecured or no-extra-collateral-misrepresented lending claims; borrowing requires no extra collateral and is portfolio-backed.
- [x] Portfolio-backed demo with stress slider, illustrative assumptions, liquidation risk reduction not guarantee.
- [x] PM×AMM heart with portfolio valuation, risk engine, PM AMM liquidation, settlement.
- [x] Original intricate SVG linework; PALETTE.md applied.
- [x] Scroll reveal, hover zoom + keyboard/mobile equivalents.
- [x] Every CTA works; proposed/illustrative labels; no fake metrics/promises.
- [x] Responsive, reduced motion, visible focus, progressive enhancement.
- [x] README and node assert self-check present and passing.
## Final scroll composition
Centered oversized hero framed by two original orbital engravings. Sticky PM AMM diagram follows four chapters: markets, portfolio value, risk engine, liquidation. Each chapter highlights its architecture node. Native focus and tap mirror hover details and zoom. Portfolio-backed borrowing demo limits initial debt to the illustrative borrowing limit, then applies a price-decline stress.

## Verification
OpenCode implemented the first version; two independent inspection agents reviewed behavior and accessibility. Parent fixed findings and ran desktop/mobile browser checks. See QA.md.

## User visual refinements
Original engraved teal/paper hero and scenic footer assets, supplied halftone cloud texture, exact supplied logo, bold analytical sans typography, chart grid detail. PM AMM represented as central pool; no literal heart graphics. Hero illustration has keyboard/tap zoom control.

User revision: removed the dark closing pitch section and its footer navigation link. Resolution now leads directly into the illustrated footer.

## Latest architecture and footer revision
The architecture uses an interactive pinched wireframe field inspired by the supplied funnel reference. Seven module selections highlight paths and update explanatory copy; scroll chapters update the selected module while explicit focus/hover inspection takes priority. Motion is disabled under reduced motion. Footer uses the supplied logo, ORBIT tagline, Company (About, Blog, Careers, Legal), Product (Web Terminal, Docs), Social (X, Telegram) directly over the landscape image. Links are dummy destinations as explicitly requested. Old footer groups and bottom strip removed.

Latest user revision supersedes interactive architecture: static five-layer exploded protocol plate, all labels visible, no module controls or scroll selection. Lending rebuilt as compact controls/readout panel; resolution becomes a three-step settlement sequence. Hero illustration inset removed and navbar reduced to 64px with tighter padding.

## Newspaper edition
Latest visual direction applies to the entire landing page: bounded broadsheet on paper, green serif headlines, edition line, engraved feature banner, double rules, column dividers, print captions, compact tabular demos, annotated architecture plate and editorial footer. Existing interactions and static architecture behavior preserved. Newspaper overrides live in newspaper.css.

Latest content revision: removed the exploded architecture and replaced it with The Protocol, grounded in AQRA-Whitepaper-Final.pdf Sections III and VI–IX. Navigation and CTA anchors now target #protocol. The section separates performance screening from credit validation, outlines consent and lender review, documents three recovery paths, and identifies Arc Testnet/local evidence limits. Other illustrative loan controls remain unchanged.
