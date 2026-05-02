/* ============================================================
   NYRA — Gen-Z Fashion & Styling Brand
   Master Script  |  script.js
   ============================================================ */

'use strict';

/* ---------- DOM Ready ---------- */
document.addEventListener('DOMContentLoaded', () => {

  /* ░░░░░░░░░  LOADING OVERLAY  ░░░░░░░░░ */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 600);
    });
    // Fallback — hide after 3s regardless
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }

  /* ░░░░░░░░░  NAVBAR — SCROLL SHADOW  ░░░░░░░░░ */
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ░░░░░░░░░  HAMBURGER MENU  ░░░░░░░░░ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ░░░░░░░░░  BACK TO TOP  ░░░░░░░░░ */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ░░░░░░░░░  BUTTON RIPPLE EFFECT  ░░░░░░░░░ */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top  = (e.clientY - rect.top  - size / 2) + 'px';
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  /* ░░░░░░░░░  SCROLL REVEAL (Intersection Observer)  ░░░░░░░░░ */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: just show everything
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* ░░░░░░░░░  CART SYSTEM  ░░░░░░░░░ */
  let cartCount = parseInt(localStorage.getItem('nyra_cart') || '0', 10);
  const cartCountEls = document.querySelectorAll('.cart-count');

  function updateCartUI() {
    cartCountEls.forEach(el => {
      el.textContent = cartCount;
      el.classList.toggle('show', cartCount > 0);
      // Bump animation
      el.classList.remove('bump');
      void el.offsetWidth; // force reflow
      el.classList.add('bump');
    });
    localStorage.setItem('nyra_cart', cartCount);
  }
  updateCartUI();

  /* Add-to-cart buttons */
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
      cartCount++;
      updateCartUI();
      // Button feedback
      const orig = this.textContent;
      this.classList.add('added');
      this.textContent = '✓ Added!';
      setTimeout(() => {
        this.classList.remove('added');
        this.textContent = orig;
      }, 1400);
    });
  });

  /* ░░░░░░░░░  PRODUCT FILTERING (Shop page)  ░░░░░░░░░ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('#shopGrid .product-card');

  if (filterBtns.length && productCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;

        productCards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          if (show) {
            card.style.display = '';
            // Re-trigger reveal animation
            card.classList.remove('visible');
            void card.offsetWidth;
            card.classList.add('visible');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ░░░░░░░░░  WISHLIST TOGGLE  ░░░░░░░░░ */
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', function () {
      const svg = this.querySelector('svg');
      const isFilled = svg.getAttribute('fill') !== 'none';
      if (isFilled) {
        svg.setAttribute('fill', 'none');
        svg.style.color = 'var(--clr-text-lt)';
      } else {
        svg.setAttribute('fill', 'var(--clr-accent)');
        svg.style.color = 'var(--clr-accent)';
      }
      // bounce
      this.style.transform = 'scale(1.25)';
      setTimeout(() => (this.style.transform = ''), 200);
    });
  });

  /* ░░░░░░░░░  CONTACT FORM VALIDATION (About page)  ░░░░░░░░░ */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    const validateField = (input) => {
      const group = input.closest('.form-group');
      let valid = true;

      if (input.required && !input.value.trim()) {
        valid = false;
      }
      if (input.type === 'email' && input.value.trim()) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        valid = emailRe.test(input.value.trim());
      }

      group.classList.toggle('error', !valid);
      return valid;
    };

    // Real-time validation on blur
    contactForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('error')) {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = contactForm.querySelectorAll('input, textarea');
      let allValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) allValid = false;
      });

      if (allValid) {
        contactForm.style.display = 'none';
        if (formSuccess) formSuccess.style.display = 'block';
      }
    });
  }

  /* ░░░░░░░░░  NEWSLETTER FORM  ░░░░░░░░░ */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value.trim()) {
        const btn = newsletterForm.querySelector('.btn');
        const origText = btn.textContent;
        btn.textContent = '🎉 Subscribed!';
        input.value = '';
        input.disabled = true;
        btn.disabled  = true;
        setTimeout(() => {
          btn.textContent = origText;
          input.disabled = false;
          btn.disabled  = false;
        }, 3000);
      }
    });
  }

  /* ░░░░░░░░░  SMOOTH PAGE TRANSITIONS  ░░░░░░░░░ */
  const transitionOverlay = document.querySelector('.page-transition');

  if (transitionOverlay) {
    // Intercept internal navigation links
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      // Only for local pages (not anchors, external, or javascript)
      if (
        href &&
        !href.startsWith('#') &&
        !href.startsWith('http') &&
        !href.startsWith('mailto') &&
        !href.startsWith('javascript') &&
        (href.endsWith('.html') || href === '/')
      ) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          transitionOverlay.classList.add('active');
          setTimeout(() => {
            window.location.href = href;
          }, 500);
        });
      }
    });
  }

  /* ░░░░░░░░░  PARALLAX-LIKE SUBTLE FLOAT FOR HERO BADGES  ░░░░░░░░░ */
  const heroBadges = document.querySelectorAll('.hero-badge');
  if (heroBadges.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      heroBadges.forEach((badge, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        badge.style.transform = `translateY(${Math.sin(scrollY * 0.008) * 8 * dir}px)`;
      });
    }, { passive: true });
  }

}); // end DOMContentLoaded
