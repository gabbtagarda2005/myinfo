/**
 * Mhyles Gabb Aguilar — Ultra-Detailed Portfolio
 * Intersection Observer (AOS-style) fade-in, sticky header blur on scroll, mobile nav
 */

(function () {
  'use strict';

  // ----- Sticky header: transparent by default, blur + background on scroll -----
  const header = document.getElementById('site-header');
  const scrollThreshold = 60;

  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > scrollThreshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll(); // run once on load

  // ----- Intersection Observer: fade-in animations on scroll (AOS-style) -----
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optional: stop observing after reveal (one-time animation)
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -80px 0px', // trigger when element is 80px from bottom of viewport
      threshold: 0.1
    }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ----- Mobile navigation -----
  const menuToggle = document.querySelector('.menu-toggle');
  const navbar = document.querySelector('.navbar');

  function openMenu() {
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    if (navbar) navbar.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    if (navbar) navbar.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (!navbar) return;
    const isOpen = navbar.classList.contains('is-open');
    if (isOpen) closeMenu();
    else openMenu();
  }

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', toggleMenu);

    navbar.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navbar.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  // ----- Footer year -----
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Contact form -----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Replace with Formspree, EmailJS, or your backend
      alert("Thanks! I'll get back to you soon. (Connect a form service to handle submissions.)");
      contactForm.reset();
    });
  }
})();
