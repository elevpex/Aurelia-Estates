document.addEventListener('DOMContentLoaded', function() {
  // Navigation toggle
  var navToggle = document.querySelector('.site-nav__toggle');
  var navLinks = document.getElementById('primary-navigation');
  var body = document.body;
  var navOverlay = null;

  function createOverlay() {
    navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
  }

  function openNav() {
    body.classList.add('nav-open');
    navToggle.classList.add('site-nav__toggle--open');
    navToggle.setAttribute('aria-expanded', 'true');
    body.style.overflow = 'hidden';
  }

  function closeNav() {
    body.classList.remove('nav-open');
    navToggle.classList.remove('site-nav__toggle--open');
    navToggle.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  }

  function toggleNav() {
    if (body.classList.contains('nav-open')) {
      closeNav();
    } else {
      openNav();
    }
  }

  if (navToggle) {
    createOverlay();
    navToggle.addEventListener('click', toggleNav);
    if (navOverlay) {
      navOverlay.addEventListener('click', closeNav);
    }
    var navLinkElements = navLinks.querySelectorAll('.site-nav__link');
    navLinkElements.forEach(function(link) {
      link.addEventListener('click', closeNav);
    });
  }

  // Smooth scrolling
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = link.getAttribute('href');
      if (href !== '#') {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Intersection Observer for fade-in animations
  var fadeElements = document.querySelectorAll('.fade-in-up');
  var observerOptions = {
    threshold: 0.18
  };

  function handleIntersection(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }

  var observer = new IntersectionObserver(handleIntersection, observerOptions);

  if (window.IntersectionObserver) {
    fadeElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback: add is-visible to all
    fadeElements.forEach(function(el) {
      el.classList.add('is-visible');
    });
  }

  // Parallax effect
  var parallaxBg = document.querySelector('.parallax-bg');
  var lastScrollY = window.scrollY;
  var ticking = false;

  function updateParallax() {
    var scrollY = window.scrollY;
    var offset = Math.min(scrollY * 0.12, 60);
    if (parallaxBg) {
      parallaxBg.style.transform = 'translateY(-' + offset + 'px) scale(1.04)';
    }
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick);

  // Footer year
  var footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
});