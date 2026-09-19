/* ===================================================
   Rohan Garje – Portfolio JavaScript
   script.js
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
     1. CURSOR GLOW
  -------------------------------------------------- */
  const cursorGlow = document.getElementById('cursor-glow');
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  });

  /* --------------------------------------------------
     2. NAVBAR – frost on scroll
  -------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const btt    = document.getElementById('btt');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 60);
    btt.classList.toggle('show', scrollY > 400);
  }, { passive: true });

  /* --------------------------------------------------
     3. BACK TO TOP BUTTON
  -------------------------------------------------- */
  btt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------------------------------------------------
     4. MOBILE HAMBURGER MENU
  -------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when any nav link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* --------------------------------------------------
     5. SCROLL FADE-IN (IntersectionObserver)
  -------------------------------------------------- */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach((el) => {
    fadeObserver.observe(el);
  });

  /* --------------------------------------------------
     6. RIPPLE EFFECT on Buttons
  -------------------------------------------------- */
  document.querySelectorAll('.btn-primary, .btn-outline').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');

      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top  - size / 2}px;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s ease-out forwards;
        pointer-events: none;
      `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  /* --------------------------------------------------
     7. ACTIVE NAV LINK on scroll
  -------------------------------------------------- */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    let currentId = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 100) {
        currentId = sec.id;
      }
    });

    navAnchors.forEach((anchor) => {
      anchor.style.color      = '';
      anchor.style.background = '';
      if (anchor.getAttribute('href') === `#${currentId}`) {
        anchor.style.color      = 'var(--clr-electric)';
        anchor.style.background = 'rgba(41, 121, 255, 0.08)';
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav(); // run once on load

  /* --------------------------------------------------
     8. CERTIFICATE LIGHTBOX
  -------------------------------------------------- */
  const certCards   = document.querySelectorAll('.cert-card');
  const lightbox    = document.getElementById('cert-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const btnClose    = document.getElementById('lightbox-close');
  const btnPrev     = document.getElementById('lightbox-prev');
  const btnNext     = document.getElementById('lightbox-next');

  let currentIndex = 0;
  const images = Array.from(certCards).map(card => ({
    src: card.querySelector('img').src,
    alt: card.querySelector('img').alt,
  }));

  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.alt = images[currentIndex].alt;
    lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
    lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
    lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
  }

  certCards.forEach((card, i) => {
    card.addEventListener('click', () => openLightbox(i));
  });

  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', showPrev);
  btnNext.addEventListener('click', showNext);

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   showPrev();
    if (e.key === 'ArrowRight')  showNext();
  });

});
