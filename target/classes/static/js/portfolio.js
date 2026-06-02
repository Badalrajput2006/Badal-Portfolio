/**
 * portfolio.js — Badal Rajput Portfolio
 * Canvas mouse-trail + scroll reveal animations
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Canvas Mouse-Trail Reveal (Hero section) ───────────── */
  const hero   = document.getElementById('hero');
  const canvas = document.getElementById('heroCanvas');

  if (hero && canvas) {
    const ctx    = canvas.getContext('2d');
    const cfg    = document.getElementById('imgCfg');

    const TRAIL_LENGTH = 60;
    const HEAD_RADIUS  = 180;

    let mouse  = { x: -9999, y: -9999 };
    let smooth = { x: -9999, y: -9999 };
    let trail  = [];
    let rafId  = null;

    const bottom = new Image();
    const top    = new Image();
    bottom.src   = cfg.dataset.bottom;
    top.src      = cfg.dataset.top;

    function resize() {
      canvas.width  = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    });

    function draw() {
      const { width, height } = canvas;
      smooth.x += (mouse.x - smooth.x) * 0.13;
      smooth.y += (mouse.y - smooth.y) * 0.13;

      trail.unshift({ x: smooth.x, y: smooth.y });
      if (trail.length > TRAIL_LENGTH) trail.length = TRAIL_LENGTH;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(bottom, 0, 0, width, height);

      const offscreen  = document.createElement('canvas');
      offscreen.width  = width;
      offscreen.height = height;
      const off        = offscreen.getContext('2d');

      for (let i = 0; i < trail.length; i++) {
        const t     = 1 - i / trail.length;
        const r     = HEAD_RADIUS * (0.25 + 0.75 * t);
        const alpha = Math.pow(t, 1.5);
        off.beginPath();
        off.arc(trail[i].x, trail[i].y, r, 0, Math.PI * 2);
        off.fillStyle = `rgba(0,0,0,${alpha})`;
        off.fill();
      }

      off.globalCompositeOperation = 'source-in';
      off.drawImage(top, 0, 0, width, height);
      ctx.drawImage(offscreen, 0, 0);

      if (trail.length > 0) {
        const head = trail[0];
        const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, HEAD_RADIUS * 1.4);
        glow.addColorStop(0,   'rgba(192,0,26,0.22)');
        glow.addColorStop(0.5, 'rgba(192,0,26,0.11)');
        glow.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(head.x, head.y, HEAD_RADIUS * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    let loaded = 0;
    const onLoad = () => { if (++loaded === 2) draw(); };
    bottom.onload = onLoad;
    top.onload    = onLoad;
  }

  /* ── Scroll Reveal for sections ─────────────────────────── */
  const revealEls = document.querySelectorAll(
    '.skill-card, .project-card, .platform-card, .cert-item, .edu-item, .about-grid > div'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
    observer.observe(el);
  });

  /* ── Navbar scroll shadow ────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(0,0,0,0.92)';
    } else {
      navbar.style.background = 'rgba(0,0,0,0.6)';
    }
  });

  /* ── Active nav link highlight on scroll ─────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current
        ? '#fff' : '';
    });
  });

  /* ── Cleanup ─────────────────────────────────────────────── */
  window.addEventListener('beforeunload', () => {
    if (typeof rafId !== 'undefined' && rafId) cancelAnimationFrame(rafId);
  });

});
