/* ─── ANIMATIONS.JS (Lightweight) ─── */
/* Three.js REMOVED — pure CSS + minimal GSAP only on homepage */

document.addEventListener('DOMContentLoaded', () => {
  const isHome = location.pathname === '/' || location.pathname.endsWith('index.html');
  if (isHome) {
    animateHero();
    initThreeJS(); // only homepage
  }
  revealOnScroll(); // lightweight IntersectionObserver
  cardTilt();
});

function animateHero() {
  if (typeof gsap === 'undefined') return;
  gsap.fromTo('.hero-badge', { y:16, opacity:0 }, { y:0, opacity:1, duration:.6, ease:'power2.out' });
  gsap.fromTo('.hero-title', { y:40, opacity:0 }, { y:0, opacity:1, duration:.9, ease:'power3.out', delay:.1 });
  gsap.fromTo('.hero-sub',   { y:24, opacity:0 }, { y:0, opacity:1, duration:.8, ease:'power2.out', delay:.35 });
  gsap.fromTo('.hero-btns',  { y:20, opacity:0 }, { y:0, opacity:1, duration:.7, ease:'power2.out', delay:.55 });
}

/* Native IntersectionObserver — zero JS overhead vs GSAP ScrollTrigger */
function revealOnScroll() {
  const els = document.querySelectorAll('.card, .cat-card, .stat-card, .section-title, .section-label');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
}

/* Subtle card tilt on mouse — very cheap */
function cardTilt() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
      card.style.transform = `translateY(-8px) rotateY(${x}deg) rotateX(${y}deg)`;
    }, { passive: true });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; }, { passive: true });
  });
}

/* Three.js — ONLY on homepage, minimal settings */
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const W = window.innerWidth, H = window.innerHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setSize(W, H);
  renderer.setPixelRatio(1); // always 1 — no Retina scaling

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 50);
  camera.position.z = 5;

  // 500 particles only
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(500 * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 16;
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.035, color: 0x7c6ff7, transparent: true, opacity: 0.45 })));

  let frame = 0;
  const clock = new THREE.Clock();
  (function tick() {
    requestAnimationFrame(tick);
    if (++frame % 3 !== 0) return; // render every 3rd frame ~20fps
    scene.children[0].rotation.y = clock.getElapsedTime() * 0.02;
    renderer.render(scene, camera);
  })();

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }, { passive: true });
}
