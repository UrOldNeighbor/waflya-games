(() => {
  const page = document.documentElement;
  const alternate = document.querySelector('link[rel="alternate"]');
  const current = page.lang;
  let preference;
  try { preference = localStorage.getItem('waflya-language'); } catch {}
  const explicit = new URL(location.href).searchParams.get('lang');
  const supported = value => value === 'ru' || value === 'en';
  document.querySelectorAll('[data-language]').forEach(link => {
    link.addEventListener('click', () => {
      try { localStorage.setItem('waflya-language', link.dataset.language); } catch {}
    });
  });
  if (page.hasAttribute('data-fixed-language') || !alternate) return;
  const browser = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
  const desired = supported(explicit) ? explicit : supported(preference) ? preference : browser.startsWith('ru') ? 'ru' : 'en';
  if (desired !== current) {
    const target = new URL(alternate.href);
    target.search = location.search;
    target.hash = location.hash;
    location.replace(target);
  }
})();