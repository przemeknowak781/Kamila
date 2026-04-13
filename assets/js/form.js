// Contact form submit via Formspree (static-server compatible)
// Setup: replace FORMSPREE_ENDPOINT with real endpoint from formspree.io
export function initForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot anti-spam
    const honeypot = form.querySelector('[name="website"]');
    if (honeypot && honeypot.value) return;

    // HTML5 validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (status) status.textContent = 'Wysyłam…';
    if (submitBtn) submitBtn.disabled = true;

    try {
      const data = new FormData(form);
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.reset();
        if (status) status.textContent = 'Dzięki. Odpowiem w ciągu 24h.';
      } else {
        if (status) status.textContent = 'Ups, coś poszło nie tak. Spróbuj ponownie lub napisz mailem.';
      }
    } catch {
      if (status) status.textContent = 'Brak połączenia. Sprawdź internet i spróbuj ponownie.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
