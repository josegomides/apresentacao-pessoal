/* Aplicado antes da renderização para evitar flash de tema. */
(() => {
  let theme = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    const stored = localStorage.getItem('jag-theme');
    if (stored === 'dark' || stored === 'light') theme = stored;
  } catch { /* Mantém a preferência do sistema. */ }
  document.documentElement.dataset.theme = theme;
})();
