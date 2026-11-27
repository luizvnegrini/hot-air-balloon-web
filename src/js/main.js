/**
 * Hot Air Balloon Web — Main interactions
 * Scroll reveal (choreographed), form validation, active nav, nav scroll state
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initScrollReveal() {
    const elements = document.querySelectorAll('.hab-reveal');
    if (!elements.length) return;

    if (prefersReducedMotion.matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initNavScroll() {
    const nav = document.querySelector('.hab-nav');
    if (!nav) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 20) {
            nav.classList.add('is-scrolled');
          } else {
            nav.classList.remove('is-scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      let valid = true;

      [name, email, message].forEach((field) => {
        field.style.borderColor = '';
      });

      if (!name.value.trim()) {
        name.style.borderColor = 'var(--hab-color-error)';
        valid = false;
      }

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = 'var(--hab-color-error)';
        valid = false;
      }

      if (!message.value.trim()) {
        message.style.borderColor = 'var(--hab-color-error)';
        valid = false;
      }

      if (valid) {
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Enviado!';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });
  }

  function initDeletionForm() {
    const form = document.getElementById('deletion-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('[name="email"]');
      const confirm = form.querySelector('[name="confirm"]');

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = 'var(--hab-color-error)';
        return;
      }

      if (!confirm.checked) {
        confirm.parentElement.style.color = 'var(--hab-color-error)';
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Solicitação enviada';
      btn.disabled = true;
    });
  }

  function initDeleteAccountForm() {
    const form = document.getElementById('delete-account-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('[name="email"]');
      const confirm = form.querySelector('[name="confirm"]');
      let valid = true;

      // Reset borders
      [email, confirm].forEach((el) => {
        if (el.type === 'checkbox') {
          el.parentElement.style.color = '';
        } else {
          el.style.borderColor = '';
        }
      });

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = 'var(--hab-color-error)';
        valid = false;
      }

      if (!confirm.checked) {
        confirm.parentElement.style.color = 'var(--hab-color-error)';
        valid = false;
      }

      if (!valid) return;

      // TODO: Integrar com Supabase Edge Function para exclusão real
      // const response = await supabase.functions.invoke('delete-account', { body: { email, reason } });

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Solicitação recebida';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
      }, 4000);
    });
  }

  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.hab-nav__links a[href^="#"]');
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((link) => link.classList.remove('active'));
            const active = document.querySelector(
              `.hab-nav__links a[href="#${entry.target.id}"]`
            );
            if (active) active.classList.add('active');
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initNavScroll();
    initContactForm();
    initDeletionForm();
    initDeleteAccountForm();
    initActiveNav();
  });
})();