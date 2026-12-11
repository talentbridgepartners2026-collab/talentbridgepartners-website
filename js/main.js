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

// Reveal-on-scroll
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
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
