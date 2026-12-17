(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const scrollBar = document.getElementById('scrollBar');

  /* ---------- sticky header + progress ---------- */
  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    header.classList.toggle('is-scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) scrollBar.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', '打开导航菜单');
  };

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- count up ---------- */
  const counters = document.querySelectorAll('.count');
  const animateCount = (el) => {
    const target = Number(el.dataset.target || 0);
    if (!target || reduced) {
      el.textContent = String(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    const tick = now => {
      const p = Math.min(1, (now - start) / duration);
      el.textContent = String(Math.round(target * easeOut(p)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.8 });
    counters.forEach(el => countObserver.observe(el));
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- active nav ---------- */
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')].filter(a => !a.classList.contains('nav-cta'));
  const sections = navLinks
    .map(a => ({ link: a, section: document.querySelector(a.getAttribute('href')) }))
    .filter(x => x.section);

  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => a.classList.remove('is-active'));
        const found = sections.find(x => x.section === entry.target);
        if (found) found.link.classList.add('is-active');
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(x => activeObserver.observe(x.section));
  }

  /* ---------- guess chips ---------- */
  document.querySelectorAll('.guess-options').forEach(group => {
    const buttons = group.querySelectorAll('button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('picked'));
        btn.classList.add('picked');
      });
    });
  });

  /* ---------- subtle hero glow follow ---------- */
  const hero = document.querySelector('.hero');
  const glowA = document.querySelector('.glow-a');
  const glowB = document.querySelector('.glow-b');
  if (hero && glowA && !reduced && window.matchMedia('(pointer:fine)').matches) {
    let raf = null;
    hero.addEventListener('pointermove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        glowA.style.translate = `${x * 28}px ${y * 22}px`;
        if (glowB) glowB.style.translate = `${-x * 18}px ${-y * 14}px`;
        raf = null;
      });
    });
    hero.addEventListener('pointerleave', () => {
      glowA.style.translate = '0 0';
      if (glowB) glowB.style.translate = '0 0';
    });
  }

  /* ---------- graceful anchor offset for browsers without scroll-padding ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - (window.innerWidth > 980 ? 76 : 64);
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });
})();
