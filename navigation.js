(() => {
  const header = document.querySelector('.landing .site-header');
  const nav = header.querySelector('.nav');
  const menu = header.querySelector('.nav-links');
  const toggle = header.querySelector('.nav-toggle');
  const shell = header.querySelector('.nav-shell');
  const triggers = [...menu.querySelectorAll('.nav-trigger')];
  const panels = triggers.map(trigger => document.getElementById(trigger.getAttribute('aria-controls')));
  const desktop = matchMedia('(min-width: 761px)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  let active = -1;
  let pinned = false;
  let exitTimer;

  function measure() {
    if (!desktop.matches || active < 0) return;
    shell.style.setProperty('--nav-width', panels[active].offsetWidth + 'px');
    shell.style.setProperty('--nav-height', panels[active].offsetHeight + 'px');
  }

  function select(index) {
    clearTimeout(exitTimer);
    if (active === index) return;
    const switching = active >= 0 && index >= 0;
    active = index;
    triggers.forEach((trigger, position) => {
      const current = position === index;
      trigger.setAttribute('aria-expanded', String(current));
      panels[position].inert = !current;
      panels[position].classList.toggle('is-current', current);
    });
    if (index >= 0) showPreview(panels[index], 0);
    shell.classList.toggle('is-sized', switching);
    header.classList.toggle('is-disclosed', index >= 0);
    measure();
    if (index < 0) pinned = false;
  }

  function setMobileMenu(open) {
    if (!open) select(-1);
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  function scheduleExit() {
    clearTimeout(exitTimer);
    exitTimer = setTimeout(() => {
      if (!pinned && !menu.contains(document.activeElement)) select(-1);
    }, 120);
  }

  function showPreview(panel, index) {
    panel.querySelectorAll('.nav-preview img').forEach((image, position) => {
      image.classList.toggle('is-current', index === position);
    });
  }

  const observer = new ResizeObserver(measure);
  panels.forEach((panel, index) => {
    observer.observe(panel);
    panel.querySelectorAll('.nav-panel-links a').forEach(link => {
      const label = [...link.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
      const roll = document.createElement('span');
      const original = document.createElement('span');
      const copy = document.createElement('span');
      roll.className = 'nav-roll';
      original.textContent = copy.textContent = label.textContent;
      copy.setAttribute('aria-hidden', 'true');
      roll.append(original, copy);
      label.replaceWith(roll);

      const preview = () => showPreview(panel, Number(link.dataset.preview ?? 0));
      link.addEventListener('focus', preview);
      link.addEventListener('pointerenter', event => {
        if (hover.matches && event.pointerType === 'mouse') preview();
      });
      link.addEventListener('click', () => {
        setMobileMenu(false);
        // Section links move focus through their native fragment navigation.
        if (link.hash === '') (desktop.matches ? triggers[index] : toggle).focus({ preventScroll: true });
      });
    });
  });

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !desktop.matches || !hover.matches) return;
      clearTimeout(exitTimer);
      if (active >= 0 && panels[active].contains(document.activeElement)) return;
      if (active !== index) pinned = false;
      select(index);
    });

    trigger.addEventListener('click', event => {
      const hovered = desktop.matches && hover.matches && event.pointerType === 'mouse';
      if (active === index && (pinned || !hovered)) {
        select(-1);
      } else {
        pinned = true;
        select(index);
      }
    });
  });

  toggle.addEventListener('click', () => setMobileMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('pointerenter', () => clearTimeout(exitTimer));
  menu.addEventListener('pointerleave', event => {
    if (desktop.matches && hover.matches && event.pointerType === 'mouse') scheduleExit();
  });
  header.querySelector('.brand').addEventListener('pointerenter', event => {
    if (desktop.matches && hover.matches && event.pointerType === 'mouse') scheduleExit();
  });

  document.addEventListener('focusin', event => {
    // Keep a sibling trigger in place between pointerdown and click on mobile.
    if (active >= 0 && !panels[active].contains(event.target) && !triggers.includes(event.target)) select(-1);
    if (!header.contains(event.target)) setMobileMenu(false);
  });

  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target)) setMobileMenu(false);
  });

  window.addEventListener('scroll', () => {
    if (active >= 0 && header.getBoundingClientRect().bottom <= 0) setMobileMenu(false);
  }, { passive: true });

  header.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (active >= 0) {
        const trigger = triggers[active];
        select(-1);
        trigger.focus();
      } else if (menu.classList.contains('is-open')) {
        setMobileMenu(false);
        toggle.focus();
      } else {
        return;
      }
      event.preventDefault();
    }
    if (event.key !== 'Tab' || active < 0) return;

    const links = [...panels[active].querySelectorAll('a')];
    const target = event.target;
    let next;
    if (!event.shiftKey && target === triggers[active]) next = links[0];
    if (event.shiftKey && target === links[0]) next = triggers[active];
    if (event.shiftKey && target === triggers[active]) select(-1);
    if (!event.shiftKey && target === links.at(-1)) {
      next = triggers[active + 1];
      if (next) select(-1);
    }
    if (next) {
      event.preventDefault();
      next.focus();
    }
  });

  desktop.addEventListener('change', () => setMobileMenu(false));
})();
