/* ============================================
   MAIN.JS - Core Functionality
   Discovery Land Website
   ============================================ */

'use strict';

/* ---- DOM Ready ---- */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSmoothScroll();
  initMobileMenu();
  initFilterTabs();
  initScrollAnimations();
  initFormValidation();
  initSearch();
});

/* ============================================
   NAVIGATION - Scroll-aware sticky header
   ============================================ */
function initNavigation() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }

    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on load
}

/* ============================================
   SMOOTH SCROLLING
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.querySelector('.nav')?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (!hamburger || !mobileMenu) return;

  const toggleMenu = () => {
    const isOpen = hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';

    // Accessibility
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close on link click
  mobileMenu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      toggleMenu();
    }
  });
}

/* ============================================
   FILTER TABS - Communities & Properties
   ============================================ */
function initFilterTabs() {
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const tabs = group.querySelectorAll('.filter-tab');
    const gridId = group.dataset.filterGroup;
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const items = grid.querySelectorAll('[data-category]');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;

        // Filter items with animation
        items.forEach(item => {
          const match = filter === 'all' || item.dataset.category === filter;

          if (match) {
            item.style.display = '';
            // Trigger re-flow for animation
            requestAnimationFrame(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            });
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  });
}

/* ============================================
   SCROLL ANIMATIONS - Intersection Observer
   ============================================ */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ============================================
   FORM VALIDATION
   ============================================ */
function initFormValidation() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }
}

function handleContactSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const fields = {
    name:    form.querySelector('[name="name"]'),
    email:   form.querySelector('[name="email"]'),
    subject: form.querySelector('[name="subject"]'),
    message: form.querySelector('[name="message"]'),
  };

  // Reset errors
  form.querySelectorAll('.form-input--error').forEach(el => el.classList.remove('form-input--error'));
  form.querySelectorAll('.form-error').forEach(el => el.remove());

  let valid = true;

  // Validate name
  if (!fields.name?.value.trim()) {
    showFieldError(fields.name, 'Please enter your name');
    valid = false;
  }

  // Validate email
  if (!fields.email?.value.trim()) {
    showFieldError(fields.email, 'Please enter your email');
    valid = false;
  } else if (!isValidEmail(fields.email.value)) {
    showFieldError(fields.email, 'Please enter a valid email');
    valid = false;
  }

  // Validate message
  if (!fields.message?.value.trim()) {
    showFieldError(fields.message, 'Please enter a message');
    valid = false;
  }

  if (!valid) return;

  // Simulate submission
  const alertSuccess = form.querySelector('.alert--success');
  const alertError = form.querySelector('.alert--error');

  if (alertSuccess) {
    alertSuccess.classList.add('show');
    form.reset();
    setTimeout(() => alertSuccess.classList.remove('show'), 5000);
  }
}

function handleNewsletterSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const emailInput = form.querySelector('[name="newsletter-email"]');
  const alertSuccess = form.querySelector('.alert--success') || form.closest('section')?.querySelector('.alert--success');

  if (!emailInput?.value.trim() || !isValidEmail(emailInput.value)) {
    showFieldError(emailInput, 'Please enter a valid email');
    return;
  }

  if (alertSuccess) {
    alertSuccess.classList.add('show');
    emailInput.value = '';
    setTimeout(() => alertSuccess.classList.remove('show'), 4000);
  }
}

function showFieldError(field, message) {
  if (!field) return;
  field.classList.add('form-input--error');

  const error = document.createElement('div');
  error.className = 'form-error';
  error.textContent = message;
  field.parentElement.appendChild(error);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================================
   SEARCH
   ============================================ */
function initSearch() {
  const searchBtn = document.querySelector('.nav__search');
  if (!searchBtn) return;

  searchBtn.addEventListener('click', () => {
    const query = prompt('Search Discovery Land:');
    if (query && query.trim()) {
      alert(`Search results for "${query.trim()}" would appear here in a full implementation.`);
    }
  });
}

/* ============================================
   WINDOW RESIZE HANDLER
   ============================================ */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 991) {
      const hamburger = document.querySelector('.nav__hamburger');
      const mobileMenu = document.querySelector('.nav__mobile');
      if (hamburger?.classList.contains('active')) {
        hamburger.classList.remove('active');
        mobileMenu?.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  }, 250);
});
