const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

// Scroll progress bar + header state
const header = document.querySelector('.site-header');
const bar = document.createElement('div');
bar.className = 'progress';
bar.setAttribute('aria-hidden', 'true');
document.body.prepend(bar);
let ticking = false;
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
  header?.classList.toggle('scrolled', scrollY > 12);
  ticking = false;
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Staggered reveal-on-scroll
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      const el = e.target;
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      const idx = Math.max(0, siblings.indexOf(el));
      setTimeout(() => el.classList.add('in'), Math.min(idx, 8) * 90 + i * 20);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
}

// Cursor spotlight on cards
if (finePointer && !reduceMotion) {
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Gentle 3D tilt on the hero architecture card
  const stack = document.querySelector('.stack-card');
  if (stack) {
    stack.addEventListener('pointermove', (e) => {
      const r = stack.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stack.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    stack.addEventListener('pointerleave', () => { stack.style.transform = ''; });
  }
}

// Contact form: compose an email (static hosting, no backend)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.reportValidity()) return;
    const v = (id) => (form.elements[id]?.value || '').trim();
    const subject = `Website enquiry: ${v('interest')}${v('company') ? ' (' + v('company') + ')' : ''}`;
    const body = [
      `Name: ${v('name')}`,
      `Email: ${v('email')}`,
      `Company: ${v('company')}`,
      `Current Maximo version: ${v('version')}`,
      `Interested in: ${v('interest')}`,
      '',
      v('message'),
    ].join('\n');
    window.location.href = `mailto:info@talentbridgepartners.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
