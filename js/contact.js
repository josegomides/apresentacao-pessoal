import { copyText, showToast } from './ui.js';

export function initContact() {
  const form = document.getElementById('contactForm');
  const fieldset = document.getElementById('contactFields');
  const fields = ['Nome', 'Assunto', 'Mensagem'].map(name => document.getElementById(`input${name}`));
  const preview = document.getElementById('messagePreview');
  const content = document.getElementById('previewContent');
  const mail = document.getElementById('mailtoLink');
  const hint = document.getElementById('mailtoHint');
  const direct = document.querySelector('.contact-card a[href^="mailto:"]');
  const copyEmail = document.getElementById('copyEmailBtn');
  const copyMessage = document.getElementById('copyMessageBtn');
  const clear = document.getElementById('clearPreviewBtn');
  if (!direct) return;
  const email = direct.getAttribute('href').slice(7);
  if (copyEmail) {
    copyEmail.addEventListener('click', async () => {
      const ok = await copyText(email);
      showToast(ok ? 'E-mail copiado!' : 'Não foi possível copiar. Selecione o endereço manualmente.', !ok);
    });
    copyEmail.hidden = false;
  }
  if (![form, fieldset, ...fields, preview, content, mail, hint, copyMessage, clear].every(Boolean)) return;
  let formatted = '';
  const invalidate = () => {
    formatted = '';
    preview.hidden = true;
    content.textContent = '';
    mail.removeAttribute('href');
    mail.hidden = true;
    hint.hidden = true;
  };
  const validate = field => {
    const valid = field.value.trim().length > 0 && field.value.length <= field.maxLength;
    field.setAttribute('aria-invalid', String(!valid));
    field.closest('.form-group').classList.toggle('has-error', !valid);
    return valid;
  };
  form.addEventListener('input', event => {
    invalidate();
    if (fields.includes(event.target) && event.target.hasAttribute('aria-invalid')) validate(event.target);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    invalidate();
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      showToast('Confira os campos destacados.', true);
      return;
    }
    const [name, subject, message] = fields.map(field => field.value.trim());
    const body = `Olá José Antônio,\n\n${message}\n\nAtenciosamente,\n${name}`;
    formatted = `Para: ${email}\nAssunto: ${subject}\n\n${body}`;
    content.textContent = formatted;
    try {
      const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;
      // Limite conservador de URL; não garante suporte em todos os clientes.
      if (url.length <= 2000) { mail.href = url; mail.hidden = false; }
      else hint.hidden = false;
    } catch { hint.hidden = false; }
    preview.hidden = false;
    showToast('Prévia pronta. Nenhuma mensagem foi enviada.');
    document.dispatchEvent(new Event('portfolio:layout'));
  });
  copyMessage.addEventListener('click', async () => {
    if (!formatted) return;
    const ok = await copyText(formatted);
    showToast(ok ? 'Mensagem copiada!' : 'Não foi possível copiar. Selecione a prévia manualmente.', !ok);
  });
  clear.addEventListener('click', () => {
    form.reset(); invalidate();
    fields.forEach(field => {
      field.removeAttribute('aria-invalid');
      field.closest('.form-group').classList.remove('has-error');
    });
    fields[0].focus();
  });
  fieldset.disabled = false;
  form.hidden = false;
  document.getElementById('contactFallback').hidden = true;
}
