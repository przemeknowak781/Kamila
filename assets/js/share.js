export function initShare() {
  document.querySelectorAll('[data-copy-link]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = btn.dataset.url || window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        const original = btn.textContent;
        btn.textContent = 'Skopiowano!';
        setTimeout(() => { btn.textContent = original; }, 2000);
      } catch {
        // fallback silent
      }
    });
  });
}
