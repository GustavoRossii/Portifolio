// Revela elementos ao rolar a página
(function () {
  const els = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach((el) => obs.observe(el));
})();

// Destaca o link da seção atual na navegação
(function () {
  const links = document.querySelectorAll('.nav__links a');
  const map = new Map();
  links.forEach((l) => {
    const id = l.getAttribute('href').slice(1);
    const sec = document.getElementById(id);
    if (sec) map.set(sec, l);
  });

  if (!('IntersectionObserver' in window) || map.size === 0) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = map.get(entry.target);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((l) => l.style.removeProperty('color'));
          link.style.color = 'var(--accent)';
        }
      });
    },
    { threshold: 0.5 }
  );

  map.forEach((_, sec) => obs.observe(sec));
})();
