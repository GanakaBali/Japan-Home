(() => {
  const photo = document.getElementById('house-photo');
  if (photo) {
    const buttons = [...document.querySelectorAll('[data-house-photo]')];
    const updateLabels = () => {
      const japanese = document.documentElement.lang === 'ja';
      for (const button of buttons) {
        const label = japanese ? button.dataset.labelJa : button.dataset.labelId;
        button.setAttribute('aria-label', label);
        if (button.getAttribute('aria-pressed') === 'true') photo.alt = label;
      }
    };
    for (const button of buttons) {
      button.addEventListener('click', () => {
        for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
        photo.src = button.querySelector('img').src;
        updateLabels();
      });
    }
    new MutationObserver(updateLabels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    updateLabels();
  }
  const menuButton = document.getElementById('menuToggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) { menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); menuButton.textContent = open ? '×' : '☰'; }); nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰'; })); }
  const languageButton = document.getElementById('language');
  if (languageButton && document.querySelector('[data-id][data-ja]')) {
    let language = localStorage.getItem('jhb-language') || 'id';
    const apply = () => { document.documentElement.lang = language === 'id' ? 'id' : 'ja'; document.querySelectorAll('[data-id][data-ja]').forEach(el => { el.innerHTML = language === 'id' ? el.dataset.id : el.dataset.ja; }); document.querySelectorAll('[data-alt-id][data-alt-ja]').forEach(img => { img.alt = language === 'id' ? img.dataset.altId : img.dataset.altJa; }); languageButton.textContent = language === 'id' ? 'ID / JP' : 'JP / ID'; };
    languageButton.addEventListener('click', () => { language = language === 'id' ? 'ja' : 'id'; localStorage.setItem('jhb-language', language); apply(); });
    apply();
  }
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
})();
