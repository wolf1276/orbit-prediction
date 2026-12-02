(() => {
  document.documentElement.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-placeholder]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      document.querySelector('.footer-link-status').textContent = `${link.getAttribute('aria-label') || link.textContent.trim()} — coming soon.`;
    });
  });

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks) {
    const closeNav = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      navLinks.classList.remove('is-open');
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
      navLinks.classList.toggle('is-open', !open);
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((el) => observer.observe(el));
  }

  // Zoomable tap/click for touch/keyboard parity
  document.querySelectorAll('.zoomable').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('button,a,input,label,[role=button]')) return;
      el.classList.toggle('is-zoomed');
    });
    el.addEventListener('keydown', (e) => {
      if (e.target !== el) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.classList.toggle('is-zoomed');
      }
    });
  });

  // Sample market
  const choices = document.querySelectorAll('.choice-btn');
  const yesProb = document.getElementById('yes-prob');
  const noProb = document.getElementById('no-prob');
  const oddsFill = document.getElementById('odds-fill');
  const yesPrice = document.getElementById('yes-price');
  const noPrice = document.getElementById('no-price');
  const selectedPosition = document.getElementById('selected-position');
  const illustrativePayout = document.getElementById('illustrative-payout');
  const marketChange = document.getElementById('market-change');

  const marketState = {
    yes: { prob: 62, payout: '161 units', change: 'YES costs 62¢. If correct, each share settles at 1 unit; otherwise it settles at zero.' },
    no: { prob: 38, payout: '263 units', change: 'NO costs 38¢. If correct, each share settles at 1 unit; otherwise it settles at zero.' }
  };

  function setMarket(choice) {
    const state = marketState[choice];
    const yes = 62;
    const no = 38;
    if (yesProb) yesProb.textContent = yes + '%';
    if (noProb) noProb.textContent = no + '%';
    if (oddsFill) oddsFill.style.width = yes + '%';
    if (yesPrice) yesPrice.textContent = yes + '¢';
    if (noPrice) noPrice.textContent = no + '¢';
    if (selectedPosition) selectedPosition.textContent = choice.toUpperCase();
    if (illustrativePayout) illustrativePayout.textContent = state.payout;
    if (marketChange) marketChange.textContent = state.change;
    choices.forEach((btn) => {
      const active = btn.dataset.choice === choice;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }
  choices.forEach((btn) => btn.addEventListener('click', () => setMarket(btn.dataset.choice)));

  // Portfolio-backed loan demo
  const portfolio = document.getElementById('portfolio-value');
  const borrow = document.getElementById('borrow-amount');
  const stress = document.getElementById('stress');
  const portfolioOut = document.getElementById('portfolio-value-out');
  const borrowOut = document.getElementById('borrow-amount-out');
  const stressOut = document.getElementById('stress-out');
  const stressedValue = document.getElementById('stressed-value');
  const borrowLimit = document.getElementById('borrow-limit');
  const debtRatio = document.getElementById('debt-ratio');
  const liquidationPath = document.getElementById('liquidation-path');
  const loanStatus = document.getElementById('loan-status');
  const statusLabel = document.getElementById('status-label');
  const statusDetail = document.getElementById('status-detail');

  const fmt = (n) => Math.round(n).toLocaleString('en-US') + ' units';

  function updateLoanDemo() {
    if (!portfolio || !borrow || !stress) return;
    const p = Number(portfolio.value);
    // Keep newly requested debt within the illustrative origination limit.
    borrow.max = String(p * 0.5);
    borrow.value = String(Math.min(Number(borrow.value), p * 0.5));
    const b = Number(borrow.value);
    const s = Number(stress.value) / 100;
    const stressed = p * (1 - s);
    const limit = p * 0.5;
    const ratio = stressed > 0 ? (b / stressed) * 100 : 999;

    if (portfolioOut) portfolioOut.textContent = fmt(p);
    if (borrowOut) borrowOut.textContent = fmt(b);
    if (stressOut) stressOut.textContent = Math.round(s * 100) + '%';
    if (stressedValue) stressedValue.textContent = fmt(stressed);
    if (borrowLimit) borrowLimit.textContent = fmt(limit);
    if (debtRatio) debtRatio.textContent = (stressed > 0 ? ratio.toFixed(1) : '—') + '%';

    let state = 'healthy';
    let label = 'Healthy';
    let detail = 'Borrow amount is within the illustrative limit and below the liquidation threshold.';
    let path = 'No liquidation triggered';

    if (ratio >= 80) {
      state = 'risk';
      label = 'At liquidation threshold';
      detail = 'Stressed debt ratio has reached the illustrative 80% threshold. Automated PM AMM liquidation is intended to reduce loss.';
      const repay = Math.min(b, stressed * 0.95);
      path = `Illustrative AMM liquidation targets ~${fmt(repay)} toward debt`;
    } else if (ratio >= 65) {
      state = 'warn';
      label = 'Monitor closely';
      detail = 'Health is narrowing under stress. Additional market stress could move the position toward liquidation.';
      path = 'No liquidation triggered; risk monitoring active';
    }

    if (loanStatus) loanStatus.dataset.state = state;
    if (statusLabel) statusLabel.textContent = label;
    if (statusDetail) statusDetail.textContent = detail;
    if (liquidationPath) liquidationPath.textContent = path;
  }

  [portfolio, borrow, stress].forEach((el) => {
    if (el) el.addEventListener('input', updateLoanDemo);
  });
  updateLoanDemo();
  setMarket('yes');
})();
