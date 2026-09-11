/* =========================================================
   Gustavo Rossi Silva · Portfólio
   Sem dependências. Tudo respeita prefers-reduced-motion.
   ========================================================= */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Entrada dos elementos ao rolar ---------- */
  (function reveal() {
    var els = document.querySelectorAll('[data-anim]');

    els.forEach(function (el) {
      var d = el.getAttribute('data-delay');
      if (d) el.style.setProperty('--d', d);
    });

    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    els.forEach(function (el) { obs.observe(el); });
  })();

  /* ---------- Barra de progresso + nav fixa ---------- */
  (function scrollUi() {
    var bar = document.getElementById('progressBar');
    var nav = document.querySelector('.nav');
    var ticking = false;

    function update() {
      var top = window.scrollY || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var pct = height > 0 ? (top / height) * 100 : 0;

      if (bar) bar.style.width = pct + '%';
      if (nav) nav.classList.toggle('is-stuck', top > 10);

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  })();

  /* ---------- Link ativo na navegação ---------- */
  (function activeLink() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var map = new Map();
    links.forEach(function (link) {
      var section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) map.set(section, link);
    });

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (l) { l.classList.remove('is-active'); });
          var link = map.get(entry.target);
          if (link) link.classList.add('is-active');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    map.forEach(function (_, section) { obs.observe(section); });
  })();

  /* ---------- Menu mobile ---------- */
  (function mobileMenu() {
    var burger = document.getElementById('burger');
    var menu = document.getElementById('menuMobile');
    if (!burger || !menu) return;

    function setOpen(open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    }

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && !menu.hidden) setOpen(false);
    });
  })();

  /* ---------- Luz que segue o cursor ---------- */
  (function spotlight() {
    var light = document.getElementById('spotlight');
    if (!light || reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var x = window.innerWidth / 2;
    var y = window.innerHeight / 3;
    var cx = x;
    var cy = y;
    var running = false;

    function loop() {
      cx += (x - cx) * 0.09;
      cy += (y - cy) * 0.09;
      light.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';

      if (Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5) {
        requestAnimationFrame(loop);
      } else {
        running = false;
      }
    }

    window.addEventListener(
      'pointermove',
      function (e) {
        x = e.clientX;
        y = e.clientY;
        light.style.opacity = '1';
        if (!running) {
          running = true;
          requestAnimationFrame(loop);
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', function () {
      light.style.opacity = '0';
    });
  })();

  /* ---------- Copiar e-mail ---------- */
  (function copyMail() {
    var btn = document.getElementById('copyMail');
    var toast = document.getElementById('toast');
    if (!btn) return;

    var timer;

    function show(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('is-on');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('is-on'); }, 2600);
    }

    btn.addEventListener('click', function () {
      var mail = btn.getAttribute('data-mail');

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(mail).then(
          function () { show('E-mail copiado: ' + mail); },
          function () { show(mail); }
        );
        return;
      }

      var tmp = document.createElement('textarea');
      tmp.value = mail;
      tmp.setAttribute('readonly', '');
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand('copy');
        show('E-mail copiado: ' + mail);
      } catch (err) {
        show(mail);
      }
      document.body.removeChild(tmp);
    });
  })();

  /* ---------- Ano do rodapé ---------- */
  (function year() {
    var el = document.getElementById('ano');
    if (el) el.textContent = String(new Date().getFullYear());
  })();
})();
