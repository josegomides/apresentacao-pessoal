function setupFilters(buttonAttr, itemSelector, categoryAttr, statusId) {
  const buttons = [...document.querySelectorAll(`[${buttonAttr}]`)];
  const items = [...document.querySelectorAll(itemSelector)];
  const status = document.getElementById(statusId);
  if (!buttons.length || !status) return;
  function apply(selected) {
    const value = selected.getAttribute(buttonAttr);
    buttons.forEach(button => {
      const active = button === selected;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    items.forEach(item => {
      const show = value === 'all' || item.getAttribute(categoryAttr) === value;
      item.hidden = !show;
      if (show) visible++;
    });
    status.textContent = visible ? `${visible} ${visible === 1 ? 'resultado' : 'resultados'}` : 'Nenhum resultado nesta categoria.';
    status.classList.toggle('sr-only', visible > 0);
    document.dispatchEvent(new Event('portfolio:layout'));
  }
  buttons.forEach(button => button.addEventListener('click', () => apply(button)));
  buttons[0].closest('.filter-bar').hidden = false;
}
export function initFilters() {
  setupFilters('data-timeline-filter', '#timelineList .timeline-item', 'data-category', 'timelineStatus');
  setupFilters('data-project-filter', '#projectsGrid .project-card', 'data-project-category', 'projectsStatus');
}
