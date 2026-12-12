(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero loaded (for image zoom)
  const hero = document.querySelector('.hero');
  if (hero) requestAnimationFrame(() => hero.classList.add('is-loaded'));

  // Stagger delays
  const setStagger = (selector, step = 90, start = 0) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (!el.style.getPropertyValue('--reveal-delay')) {
        el.style.setProperty('--reveal-delay', `${start + i * step}ms`);
      }
    });
  };
  setStagger('#servicios .service-card.reveal', 90, 40);
  setStagger('#trabajos .work-item.reveal', 90, 40);
  setStagger('#preguntas .faq-item.reveal', 80, 40);

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // FAQ accordion
  const accordion = document.querySelector('[data-accordion]');
  if (accordion) {
    const items = Array.from(accordion.querySelectorAll('.faq-item'));
    const closeItem = (item) => {
      const btn = item.querySelector('.faq-q');
      const panel = item.querySelector('.faq-a');
      if (!btn || !panel) return;
      item.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      panel.setAttribute('aria-hidden', 'true');
    };
    const openItem = (item) => {
      const btn = item.querySelector('.faq-q');
      const panel = item.querySelector('.faq-a');
      if (!btn || !panel) return;
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      panel.setAttribute('aria-hidden', 'false');
    };

    items.forEach((item) => {
      const btn = item.querySelector('.faq-q');
      const panel = item.querySelector('.faq-a');
      if (!btn || !panel) return;
      panel.setAttribute('aria-hidden', 'true');
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        items.forEach(closeItem);
        if (!isOpen) openItem(item);
      });
    });
  }

  // Nav + WhatsApp float on scroll
  const nav = document.querySelector('.nav');
  const wa = document.querySelector('.wa-float');
  if (wa) wa.classList.add('js-ready');
  const onScroll = () => {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 10);
    if (wa) wa.classList.toggle('is-visible', window.scrollY > 280);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();
