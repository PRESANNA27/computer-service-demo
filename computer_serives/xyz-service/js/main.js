/* ===== XYZ Computer & Mobile Service Centre — main.js ===== */

'use strict';

/* ── Navbar scroll effect & active link ── */
(function initNav() {
  const nav    = document.querySelector('.xyz-nav');
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.innerHTML = links.classList.contains('open')
        ? '<i class="bi bi-x-lg"></i>'
        : '<i class="bi bi-list"></i>';
    });

    // Close on link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.innerHTML = '<i class="bi bi-list"></i>';
      });
    });
  }

  // Active link
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();


/* ── Scroll Reveal ── */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => observer.observe(el));
})();


/* ── Counter Animation ── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const dur    = 1800;
      const step   = 16;
      const inc    = target / (dur / step);
      let   cur    = 0;
      const timer  = setInterval(() => {
        cur += inc;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = Math.floor(cur).toLocaleString() + suffix;
      }, step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ── Form Validation — Book / Contact ── */
function validateField(input) {
  const wrapper = input.closest('.form-group') || input.parentElement;
  const errEl   = wrapper.querySelector('.form-error');
  const val     = input.value.trim();
  let   msg     = '';

  if (input.required && !val) {
    msg = 'This field is required.';
  } else if (input.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    msg = 'Enter a valid email address.';
  } else if (input.type === 'tel' && val && !/^[+\d\s\-()]{7,15}$/.test(val)) {
    msg = 'Enter a valid phone number.';
  }

  if (errEl) errEl.textContent = msg;
  input.classList.toggle('error', !!msg);
  return !msg;
}

document.querySelectorAll('.validated-form').forEach(form => {
  const inputs  = form.querySelectorAll('[required], [data-validate]');
  const success = form.querySelector('.form-success-msg');

  // Live validation
  inputs.forEach(inp => inp.addEventListener('blur', () => validateField(inp)));

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    inputs.forEach(inp => { if (!validateField(inp)) valid = false; });

    if (valid) {
      if (success) { success.style.display = 'block'; }
      form.reset();
      setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    }
  });
});


/* ── WhatsApp Float Button ── */
(function initWhatsApp() {
  const btn = document.querySelector('.whatsapp-float');
  if (!btn) return;

  // Show tooltip on hover
  btn.setAttribute('title', 'Chat with us on WhatsApp');

  // Dynamic tooltip bubble
  const bubble = document.createElement('div');
  bubble.className = 'wa-bubble';
  bubble.textContent = 'Chat with us!';
  Object.assign(bubble.style, {
    position: 'absolute',
    right: '68px', bottom: '50%',
    transform: 'translateY(50%)',
    background: '#fff',
    color: '#111',
    padding: '.4rem .85rem',
    borderRadius: '8px',
    fontSize: '.82rem',
    fontWeight: '500',
    boxShadow: '0 4px 16px rgba(0,0,0,.15)',
    whiteSpace: 'nowrap',
    opacity: '0',
    transition: 'opacity .25s',
    pointerEvents: 'none',
  });
  btn.style.position = 'fixed';
  btn.appendChild(bubble);

  btn.addEventListener('mouseenter', () => bubble.style.opacity = '1');
  btn.addEventListener('mouseleave', () => bubble.style.opacity = '0');
})();


/* ── Smooth Anchor Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});


/* ── Simple Testimonial Auto-Scroll (home) ── */
(function initTestimonialScroll() {
  const track = document.querySelector('.testimonial-track');
  if (!track) return;

  let pos = 0;
  const cards = track.querySelectorAll('.testimonial-card');
  const CARD_W = 340;
  let idx = 0;

  const dots = document.querySelectorAll('.t-dot');
  function go(n) {
    idx = (n + cards.length) % cards.length;
    pos = idx * (CARD_W + 24);
    track.style.transform = `translateX(-${pos}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  document.querySelector('.t-prev')?.addEventListener('click', () => go(idx - 1));
  document.querySelector('.t-next')?.addEventListener('click', () => go(idx + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  const auto = setInterval(() => go(idx + 1), 4500);
  track.closest('.testimonial-slider')?.addEventListener('mouseenter', () => clearInterval(auto));
})();


/* ── Product Enquiry modal-less handler ── */
document.querySelectorAll('.enquire-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.product || 'Product';
    const phone = '919999999999'; // replace with real number
    const msg  = encodeURIComponent(`Hi! I'm interested in: ${name}. Please share more details.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  });
});
