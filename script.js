/**
 * EMBER & OAK — Restaurant Website
 * script.js | Vanilla JavaScript (ES6+)
 * Task FS-1 | Teyzix Core Internship
 *
 * Features:
 *  - Loading screen animation
 *  - Navbar scroll behaviour
 *  - Hamburger mobile menu
 *  - Dark / light mode toggle (persists in localStorage)
 *  - Menu category tabs
 *  - Scroll-reveal animations (IntersectionObserver)
 *  - Reservation form validation with real-time feedback
 */

'use strict';

/* ──────────────────────────────────────────────
   1. LOADING SCREEN
────────────────────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Hide loader after page is fully loaded
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Remove from DOM after transition
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }, 900); // slight delay so the animation is visible
  });
})();


/* ──────────────────────────────────────────────
   2. NAVBAR — scroll state
────────────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load in case page is refreshed mid-scroll
})();


/* ──────────────────────────────────────────────
   3. HAMBURGER MENU
────────────────────────────────────────────── */
(function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close on nav link click
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    }
  });
})();


/* ──────────────────────────────────────────────
   4. DARK / LIGHT MODE TOGGLE
────────────────────────────────────────────── */
(function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const html      = document.documentElement;

  // Read saved preference or use system preference
  const saved  = localStorage.getItem('eo-theme');
  const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const initial = saved || system;

  html.setAttribute('data-theme', initial);

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('eo-theme', next);
  });
})();


/* ──────────────────────────────────────────────
   5. MENU TABS
────────────────────────────────────────────── */
(function initMenuTabs() {
  const tabs   = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.tab-panel');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update tab states
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', false);
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', true);

      // Update panel states
      panels.forEach(panel => {
        const isTarget = panel.id === `panel-${target}`;
        panel.hidden = !isTarget;
        if (isTarget) panel.classList.add('active');
        else          panel.classList.remove('active');
      });

      // Re-trigger reveal animations on newly shown panel cards
      const activePanel = document.getElementById(`panel-${target}`);
      if (activePanel) {
        activePanel.querySelectorAll('.menu-card.reveal').forEach(card => {
          card.classList.remove('visible');
          // Small delay so IntersectionObserver picks it up fresh
          setTimeout(() => observer.observe(card), 50);
        });
      }
    });
  });
})();


/* ──────────────────────────────────────────────
   6. SCROLL-REVEAL ANIMATIONS
────────────────────────────────────────────── */
let observer;
(function initReveal() {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        const siblings = entry.target.parentElement?.querySelectorAll('.reveal');
        let delay = 0;
        if (siblings) {
          siblings.forEach((el, idx) => { if (el === entry.target) delay = idx * 80; });
        }
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


/* ──────────────────────────────────────────────
   7. RESERVATION FORM — Validation & Submission
────────────────────────────────────────────── */
(function initForm() {
  const form       = document.getElementById('reservationForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn  = document.getElementById('submitBtn');
  if (!form) return;

  // Set min date to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ── Validators ──
  const validators = {
    name: (v) => {
      if (!v.trim()) return 'Please enter your full name.';
      if (v.trim().length < 2) return 'Name must be at least 2 characters.';
      return '';
    },
    email: (v) => {
      if (!v.trim()) return 'Please enter your email address.';
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(v.trim())) return 'Please enter a valid email address.';
      return '';
    },
    date: (v) => {
      if (!v) return 'Please select a date.';
      const chosen = new Date(v);
      const today  = new Date();
      today.setHours(0,0,0,0);
      if (chosen < today) return 'Please select a future date.';
      return '';
    },
    time: (v) => {
      if (!v) return 'Please select a preferred time.';
      return '';
    },
  };

  // ── Show / clear field error ──
  function showError(fieldId, msg) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}-error`);
    if (!field) return;
    if (msg) {
      field.classList.add('error');
      field.classList.remove('valid');
      if (error) error.textContent = msg;
    } else {
      field.classList.remove('error');
      field.classList.add('valid');
      if (error) error.textContent = '';
    }
  }

  // ── Real-time validation on blur ──
  ['name', 'email', 'date', 'time'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => {
      const msg = validators[id] ? validators[id](el.value) : '';
      showError(id, msg);
    });
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const msg = validators[id] ? validators[id](el.value) : '';
        showError(id, msg);
      }
    });
  });

  // ── Form submission ──
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all required fields
    let hasError = false;
    ['name', 'email', 'date', 'time'].forEach(id => {
      const el  = document.getElementById(id);
      if (!el) return;
      const msg = validators[id] ? validators[id](el.value) : '';
      showError(id, msg);
      if (msg) hasError = true;
    });

    if (hasError) {
      // Focus first error field
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // Simulate async submission
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      form.hidden = true;
      successMsg.hidden = false;
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1600);
  });
})();


/* ──────────────────────────────────────────────
   8. SMOOTH ANCHOR OFFSET (account for fixed nav)
────────────────────────────────────────────── */
(function initSmoothScroll() {
  const navH = 68;
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
