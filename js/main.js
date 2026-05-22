/* ============================================
   VANCITY ADVENTURE — Main JS
   ============================================ */

// ── Nav scroll behavior ──
const nav = document.querySelector('.nav');
function updateNav() {
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ── Mobile hamburger ──
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.nav-mobile');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Active nav link ──
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ── Animated counters ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ── Intersection Observer for fade-ups and counters ──
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Fade-up
      if (entry.target.classList.contains('fade-up')) {
        entry.target.classList.add('visible');
      }
      // Counter
      if (entry.target.classList.contains('stat-number') && !entry.target.dataset.done) {
        entry.target.dataset.done = '1';
        animateCounter(entry.target);
      }
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up, .stat-number').forEach(el => io.observe(el));

// ── Tabs ──
document.querySelectorAll('.tabs-nav').forEach(nav => {
  nav.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      const container = btn.closest('.tabs-wrapper') || document;

      nav.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      container.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.dataset.tab === target);
      });
    });
  });
});

// ── Email form ──
document.querySelectorAll('.email-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn = form.querySelector('button');
    if (!input.value) return;
    btn.textContent = 'Thanks!';
    btn.disabled = true;
    input.value = '';
    setTimeout(() => {
      btn.textContent = 'Join Now';
      btn.disabled = false;
    }, 3000);
  });
});

// ── Smooth reveal on page load ──
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
});
