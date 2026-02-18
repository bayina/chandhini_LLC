/**
 * Chandhini Software Solutions LLC
 * main.js — Interactions & Animations
 *
 * Sections:
 *  1. Theme (dark/light mode toggle + localStorage + prefers-color-scheme)
 *  2. Scroll-aware header (shadow on scroll)
 *  3. Smooth scroll for in-page nav links
 *  4. Mobile menu toggle
 *  5. FAQ accordion (keyboard-accessible)
 *  6. Scroll reveal (IntersectionObserver)
 *  7. Hero fade-in trigger
 *  8. Copy email button + toast
 *  9. Footer year
 */

(function () {
  'use strict';

  /* ══════════════════════════════════════════
     1. THEME TOGGLE
  ══════════════════════════════════════════ */
  const html       = document.documentElement;
  const toggleBtn  = document.getElementById('themeToggle');
  const THEME_KEY  = 'css-theme-pref';

  /**
   * Returns the preferred theme:
   *  - localStorage wins (user set it explicitly)
   *  - falls back to OS preference
   *  - falls back to 'light'
   */
  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  // Apply immediately (no flash)
  applyTheme(getPreferredTheme());

  // Button click
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next    = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // Sync if user changes OS preference while page is open
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });


  /* ══════════════════════════════════════════
     2. SCROLL-AWARE HEADER
  ══════════════════════════════════════════ */
  const header = document.getElementById('site-header');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run on load
  }


  /* ══════════════════════════════════════════
     3. SMOOTH SCROLL (nav & footer links)
  ══════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href   = this.getAttribute('href');
      if (href === '#' || href === '#!') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerH = header ? header.getBoundingClientRect().height : 0;
      const top     = target.getBoundingClientRect().top + window.scrollY - headerH - 8;

      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile menu if open
      closeMobileMenu();

      // Shift focus to target for screen readers
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    });
  });


  /* ══════════════════════════════════════════
     4. MOBILE MENU TOGGLE
  ══════════════════════════════════════════ */
  const menuToggle  = document.getElementById('menuToggle');
  const mobileMenu  = document.getElementById('mobileMenu');

  function openMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.add('is-open');
    mobileMenu.removeAttribute('aria-hidden');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    // Trap not needed for this simple overlay, but move focus to first link
    const firstLink = mobileMenu.querySelector('.mobile-nav-link');
    if (firstLink) firstLink.focus();
  }

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMobileMenu() : openMobileMenu();
    });
  }

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      mobileMenu && mobileMenu.classList.contains('is-open') &&
      !mobileMenu.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });


  /* ══════════════════════════════════════════
     5. FAQ ACCORDION
  ══════════════════════════════════════════ */
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const answerId   = trigger.getAttribute('aria-controls');
      const answer     = document.getElementById(answerId);
      if (!answer) return;

      // Collapse ALL others (accordion behavior)
      faqTriggers.forEach((t) => {
        if (t !== trigger) {
          t.setAttribute('aria-expanded', 'false');
          const aid = t.getAttribute('aria-controls');
          const ans = document.getElementById(aid);
          if (ans) ans.hidden = true;
        }
      });

      // Toggle this one
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        answer.hidden = true;
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
      }
    });

    // Keyboard: Space also triggers (button default)
    trigger.addEventListener('keydown', (e) => {
      // Arrow navigation between FAQ items
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const all    = Array.from(faqTriggers);
        const idx    = all.indexOf(trigger);
        const next   = e.key === 'ArrowDown'
          ? all[(idx + 1) % all.length]
          : all[(idx - 1 + all.length) % all.length];
        if (next) next.focus();
      }
    });
  });


  /* ══════════════════════════════════════════
     6. SCROLL REVEAL (IntersectionObserver)
  ══════════════════════════════════════════ */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target); // fire once
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      revealObserver.observe(el);
    });
  } else {
    // Reduced motion: show everything immediately
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('is-visible');
    });
  }


  /* ══════════════════════════════════════════
     7. HERO FADE-IN
     Triggered immediately since hero is above fold
  ══════════════════════════════════════════ */
  if (!prefersReduced) {
    // Short delay to allow the CSS to settle, then trigger
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.querySelectorAll('.anim-fade-up').forEach((el) => {
          el.classList.add('is-visible');
        });
      }, 80);
    });
  } else {
    document.querySelectorAll('.anim-fade-up').forEach((el) => {
      el.classList.add('is-visible');
    });
  }


  /* ══════════════════════════════════════════
     8. COPY EMAIL BUTTON + TOAST
  ══════════════════════════════════════════ */
  const copyBtn     = document.getElementById('copyEmailBtn');
  const toast       = document.getElementById('toast');
  const toastMsg    = document.getElementById('toastMessage');
  const EMAIL       = 'admin@chandhini.com';
  let toastTimer    = null;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(EMAIL);
          showToast('Email address copied!');
        } else {
          // Fallback for older browsers
          const el = document.createElement('textarea');
          el.value = EMAIL;
          el.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
          document.body.appendChild(el);
          el.select();
          document.execCommand('copy');
          document.body.removeChild(el);
          showToast('Email address copied!');
        }
      } catch {
        showToast('Could not copy — please copy manually');
      }
    });
  }


  /* ══════════════════════════════════════════
     9. FOOTER YEAR
  ══════════════════════════════════════════ */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
