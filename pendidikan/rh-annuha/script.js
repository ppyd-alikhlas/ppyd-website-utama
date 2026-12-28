(() => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Buka menu');
      });
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Buka menu');
      }
    });
  }

  // Accessible, automatically rotating full-width hero carousel.
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('[data-hero-slide]'));
  const count = document.querySelector('[data-hero-count]');
  const previous = document.querySelector('[data-hero-prev]');
  const next = document.querySelector('[data-hero-next]');
  const carousel = document.querySelector('.hero-carousel');
  let activeSlide = 0;
  let carouselTimer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const showSlide = (index) => {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeSlide;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === activeSlide;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (count) count.textContent = String(activeSlide + 1).padStart(2, '0');
  };

  const stopCarousel = () => {
    if (carouselTimer) window.clearInterval(carouselTimer);
    carouselTimer = null;
  };
  const startCarousel = () => {
    stopCarousel();
    if (slides.length > 1 && !reducedMotion) {
      carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 6500);
    }
  };

  if (slides.length) {
    previous?.addEventListener('click', () => { showSlide(activeSlide - 1); startCarousel(); });
    next?.addEventListener('click', () => { showSlide(activeSlide + 1); startCarousel(); });
    dots.forEach((dot) => dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.heroSlide));
      startCarousel();
    }));
    carousel?.addEventListener('mouseenter', stopCarousel);
    carousel?.addEventListener('mouseleave', startCarousel);
    carousel?.addEventListener('focusin', stopCarousel);
    carousel?.addEventListener('focusout', startCarousel);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopCarousel();
      else startCarousel();
    });
    showSlide(0);
    startCarousel();
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();