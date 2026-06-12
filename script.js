// ── NAV scroll ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Parallax hero grid ──
const heroGrid = document.getElementById('heroGrid');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    heroGrid.style.transform = `perspective(600px) rotateX(12deg) translateY(${y * 0.3}px)`;
  }
});

// ── Intersection observer for reveals ──
const observerOpts = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, observerOpts);

document.querySelectorAll('.timeline-entry, .project-card, .edu-entry').forEach(el => {
  observer.observe(el);
});

// Typewriter key blink effect
const spacebar = document.getElementById('spacebar-key');
const allRects = Array.from(document.querySelectorAll('.typewriter-svg rect')).filter(r => r !== spacebar);
const keys = allRects.filter(r => {
  const w = parseFloat(r.getAttribute('width') || 0);
  return w >= 8 && w <= 20;
});

const getKeyColor = (el) => {
  const own = el.getAttribute('fill');
  if (own && own !== 'none') return own;
  const g = el.closest('g');
  return g ? g.getAttribute('fill') : null;
};

let keyInterval = setInterval(() => {
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const orig = getKeyColor(randomKey) || '#e8e0d0';
  randomKey.setAttribute('fill', '#c0392b');
  setTimeout(() => { randomKey.setAttribute('fill', orig); }, 130);
}, 260);

setTimeout(() => clearInterval(keyInterval), 9000);

// Paper feed animation
const paper = document.querySelector('.paper-strip');
const svgEl = document.querySelector('.typewriter-svg');

function startPaperFeed() {
  const svgH = svgEl.getBoundingClientRect().height;
  const scale = svgH / 180;
  const platenTopPx = 84 * scale;
  const paperH = paper.getBoundingClientRect().height || 50;
  const startTop = platenTopPx;
  const endTop = platenTopPx - paperH - 10;

  paper.style.opacity = '1';
  paper.style.top = startTop + 'px';
  paper.style.transition = 'none';

  setTimeout(() => {
    paper.style.transition = `top 3500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
    paper.style.top = endTop + 'px';
  }, 800);
}

if (document.readyState === 'complete') {
  startPaperFeed();
} else {
  window.addEventListener('load', startPaperFeed);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});