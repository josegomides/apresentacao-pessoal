export function initTheme() {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  if (!button) return;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let explicit = false;
  try { explicit = ['light', 'dark'].includes(localStorage.getItem('jag-theme')); } catch {}
  const apply = theme => {
    root.dataset.theme = theme;
    const label = theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro';
    button.setAttribute('aria-label', label);
    button.title = label;
  };
  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    explicit = true;
    apply(next);
    try { localStorage.setItem('jag-theme', next); } catch {}
  });
  media.addEventListener?.('change', event => {
    if (!explicit) apply(event.matches ? 'dark' : 'light');
  });
  button.hidden = false;
}
