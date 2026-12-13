(() => {
  const hero = document.querySelector('.hero');
  const slides = [
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=88',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=88',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=88'
  ];
  if (hero) {
    let current = 0;
    const dots = [...document.querySelectorAll('[data-slide-to]')];
    const show = (n) => { current = (n + slides.length) % slides.length; hero.style.setProperty('--hero-image', `url("${slides[current]}")`); dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current))); };
    document.querySelectorAll('[data-slide-step]').forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.slideStep))));
    dots.forEach(dot => dot.addEventListener('click', () => show(Number(dot.dataset.slideTo))));
    show(0);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { let timer = setInterval(() => show(current + 1), 6500); hero.addEventListener('mouseenter', () => clearInterval(timer), { once: true }); }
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
