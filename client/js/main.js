// main.js — runs on every page

// Apply theme before paint (no flash)
(function () {
  const t = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();

document.addEventListener('DOMContentLoaded', () => {
  // ── Theme toggle ──────────────────────────────────
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const cur = document.documentElement.getAttribute('data-theme');
    themeBtn.textContent = cur === 'dark' ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  // ── Global auth nav update ─────────────────────────
  // Works on EVERY page: finds any .nav-cta-btn or #nav-login-btn
  const user  = JSON.parse(localStorage.getItem('user')  || 'null');
  const token = localStorage.getItem('token');

  // Update the right-side nav button on all pages
  const authBtn = document.getElementById('nav-login-btn') || document.querySelector('.nav-cta-btn');
  if (authBtn && user && token) {
    authBtn.textContent = 'Dashboard';
    authBtn.href = 'dashboard.html';
  }

  // "Start Writing" button — redirect to dashboard if logged in
  const startWritingBtn = document.getElementById('start-writing-btn');
  if (startWritingBtn && user && token) {
    startWritingBtn.textContent = 'Go to Dashboard';
    startWritingBtn.href = 'dashboard.html';
  }

  // ── Fix IntersectionObserver for elements already in viewport ──
  // Small delay ensures DOM is painted before observing
  setTimeout(() => {
    const els = document.querySelectorAll('.card, .cat-card, .stat-card, .section-title, .section-label');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px 60px 0px' });
    els.forEach(el => io.observe(el));
  }, 50);
});
