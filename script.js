(() => {
  document.documentElement.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const endcap = document.querySelector('.footer-endcap');
  if (endcap) {
    const spacer = document.querySelector('.footer-spacer');
    const foreground = document.querySelector('.landing-foreground');
    const backToTop = endcap.querySelector('.footer-back-to-top');
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const clamp = value => Math.min(1, Math.max(0, value));
    let frame = 0;

    function updateReveal() {
      frame = 0;
      const height = spacer.offsetHeight;
      const seam = spacer.getBoundingClientRect().top;
      const progress = height ? clamp((window.innerHeight - seam) / height) : 1;
      const opening = clamp((progress - 0.38) / (0.97 - 0.38));
      const easedOpening = opening * opening * (3 - 2 * opening);
      endcap.style.setProperty('--footer-opening', easedOpening);

      // Leave an active keyboard target available if the reader scrolls away.
      endcap.inert = !!height && seam >= window.innerHeight && !endcap.contains(document.activeElement);
      backToTop.inert = !!height && seam > backToTop.getBoundingClientRect().top - 6
        && document.activeElement !== backToTop;
    }

    function queueReveal() {
      if (!frame) frame = window.requestAnimationFrame(updateReveal);
    }

    function fitReveal() {
      document.body.classList.toggle('has-footer-reveal', motion.matches);
      if (endcap.offsetHeight > spacer.offsetHeight) {
        document.body.classList.remove('has-footer-reveal');
      }
      updateReveal();
    }

    fitReveal();
    document.fonts.ready.then(fitReveal);
    new ResizeObserver(queueReveal).observe(foreground);
    window.addEventListener('scroll', queueReveal, { passive: true });
    window.addEventListener('resize', fitReveal);
    window.addEventListener('pageshow', fitReveal);
    motion.addEventListener('change', fitReveal);
    backToTop.addEventListener('focusout', queueReveal);
  }

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks && !navLinks.querySelector('.nav-trigger')) {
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
      label = 'Liquidation';
      detail = 'Stressed debt ratio has reached the illustrative 80% threshold. Automated PM AMM liquidation is intended to reduce loss.';
      const repay = Math.min(b, stressed * 0.95);
      path = `Illustrative AMM liquidation targets ~${fmt(repay)} toward debt`;
    } else if (ratio >= 65) {
      state = 'warn';
      label = 'Monitor';
      detail = 'Health is narrowing under stress. Additional market stress could move the position toward liquidation.';
      path = 'No liquidation triggered; risk monitoring active';
    }

    if (loanStatus) {
      if (loanStatus.dataset.state !== state && !reduceMotion) {
        loanStatus.animate([{opacity: .45}, {opacity: 1}], {duration: 250});
      }
      loanStatus.dataset.state = state;
      document.getElementById('status-icon').textContent = {healthy: '✓', warn: '△', risk: '!'}[state];
      document.getElementById('gauge-marker').style.left = Math.min(ratio / 125 * 100, 100) + '%';
    }
    if (statusLabel) statusLabel.textContent = label;
    if (statusDetail) statusDetail.textContent = detail;
    if (liquidationPath) liquidationPath.textContent = path;
  }

  [portfolio, borrow, stress].forEach((el) => {
    if (el) el.addEventListener('input', () => {
      document.querySelectorAll('[data-preset]').forEach(button => button.setAttribute('aria-pressed', 'false'));
      updateLoanDemo();
    });
  });
  updateLoanDemo();

  document.querySelectorAll('[data-preset]').forEach(button => {
    button.addEventListener('click', () => {
      const preset = button.dataset.preset;
      portfolio.value = '10000';
      borrow.value = preset === 'liquidation' ? '5000' : '3000';
      stress.value = ['drawdown', 'liquidation'].includes(preset) ? '60' : '15';
      document.querySelectorAll('[data-preset]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.preset === (preset === 'reset' ? 'baseline' : preset))));
      updateLoanDemo();
    });
  });
  const replay = document.querySelector('.replay');
  if (replay) replay.addEventListener('click', () => {
    if (reduceMotion) return;
    document.querySelectorAll('.resolution-steps li').forEach((step, index) => {
      step.getAnimations().forEach(animation => animation.cancel());
      step.animate([{opacity: .35, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 300, delay: index * 300, fill: 'backwards'});
    });
    const connector = document.querySelector('.connector path');
    connector.getAnimations().forEach(animation => animation.cancel());
    connector.animate([{strokeDashoffset: 200}, {strokeDashoffset: 0}], {duration: 900});
  });
})();
