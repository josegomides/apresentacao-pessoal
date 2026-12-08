export function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!navbar || !toggle || !drawer) return;
  const desktop = window.matchMedia('(min-width: 1080px)');
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = [...new Set(links.map(link => link.hash))]
    .map(hash => document.getElementById(hash.slice(1))).filter(Boolean);
  let active = null;
  let scheduled = false;
  const setOpen = (open, restoreFocus = false) => {
    drawer.classList.toggle('is-open', open);
    drawer.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    document.getElementById('menuIconOpen').style.display = open ? 'none' : 'block';
    document.getElementById('menuIconClose').style.display = open ? 'block' : 'none';
    if (restoreFocus && !desktop.matches) toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
  drawer.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) {
      destination.setAttribute('tabindex', '-1');
      destination.focus({ preventScroll: true });
    }
    setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open') && !document.querySelector('dialog[open]')) {
      event.preventDefault(); setOpen(false, true);
    }
  });
  document.addEventListener('click', event => {
    if (drawer.classList.contains('is-open') && !drawer.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false, drawer.contains(document.activeElement));
    }
  });
  desktop.addEventListener?.('change', () => {
    const hadFocus = drawer.contains(document.activeElement) || document.activeElement === toggle;
    setOpen(false);
    if (desktop.matches && hadFocus) navbar.querySelector('.brand')?.focus();
  });
  const update = () => {
    scheduled = false;
    const y = window.scrollY;
    const offset = navbar.offsetHeight + 36;
    let current = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section.id;
    }
    if (y > 0 && y + window.innerHeight >= document.documentElement.scrollHeight - 3) current = sections.at(-1)?.id || current;
    navbar.classList.toggle('is-scrolled', y > 12);
    if (current === active) return;
    active = current;
    for (const link of links) {
      const selected = link.hash === `#${current}`;
      link.classList.toggle('is-active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('portfolio:layout', schedule);
  drawer.classList.add('is-enhanced');
  setOpen(false);
  toggle.hidden = false;
  update();
}
