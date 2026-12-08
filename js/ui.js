let toastTimer;
export function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toastText');
  const live = document.getElementById('liveStatus');
  if (!toast || !text || !live) return;
  text.textContent = message;
  live.textContent = message;
  toast.classList.toggle('is-error', isError);
  toast.querySelector('svg')?.toggleAttribute('hidden', isError);
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3500);
}

export async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
  }
  const previous = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  Object.assign(field.style, { position: 'fixed', top: '0', left: '0', opacity: '0', width: '1px', height: '1px' });
  try {
    document.body.append(field);
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, field.value.length);
    return document.execCommand('copy');
  } catch { return false; }
  finally {
    field.remove();
    if (previous?.isConnected && (document.activeElement === document.body || document.activeElement === previous)) previous.focus({ preventScroll: true });
  }
}
