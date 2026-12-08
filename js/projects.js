export function initProjects() {
  const dialog = document.getElementById('projectModal');
  if (!dialog || typeof dialog.showModal !== 'function') return; // detalhes HTML continuam disponíveis
  const title = document.getElementById('modalTitle');
  const category = document.getElementById('modalCategory');
  const content = document.getElementById('modalContent');
  const close = () => dialog.close();
  let opener = null;
  let startedOutside = false;
  document.getElementById('closeModalBtn').addEventListener('click', close);
  document.getElementById('closeModalFooterBtn').addEventListener('click', close);
  const outside = event => {
    const rect = dialog.getBoundingClientRect();
    return event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
  };
  dialog.addEventListener('pointerdown', event => { startedOutside = outside(event); });
  dialog.addEventListener('click', event => { if (startedOutside && outside(event)) close(); startedOutside = false; });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (opener?.isConnected && !opener.closest('[hidden]')) opener.focus({ preventScroll: true });
    opener = null;
  });
  document.querySelectorAll('[data-open-project]').forEach(button => {
    const card = button.closest('.project-card');
    const details = card?.querySelector('.project-details');
    const expanded = details?.querySelector('.project-expanded');
    if (!expanded || !title || !category || !content) return;
    button.addEventListener('click', () => {
      if (dialog.open) return;
      title.textContent = card.querySelector('.project-card__title').textContent;
      category.textContent = card.querySelector('.project-card__category').textContent;
      content.replaceChildren(expanded.cloneNode(true));
      opener = button;
      dialog.showModal();
      document.body.classList.add('modal-open');
      dialog.scrollTop = 0;
      title.focus({ preventScroll: true });
    });
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', `Ver detalhes: ${card.querySelector('.project-card__title').textContent}`);
    button.hidden = false;
    details.hidden = true;
  });
}
