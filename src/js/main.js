/**
 * Hot Air Balloon Web — Main interactions
 * Scroll reveal, form validation, smooth nav
 */

(function () {
 'use strict';

 // Scroll reveal via IntersectionObserver
 function initScrollReveal() {
   const elements = document.querySelectorAll('.hab-reveal');
   if (!elements.length) return;

   const observer = new IntersectionObserver(
     (entries) => {
       entries.forEach((entry) => {
         if (entry.isIntersecting) {
           entry.target.classList.add('is-visible');
           observer.unobserve(entry.target);
         }
       });
     },
     { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
   );

   elements.forEach((el) => observer.observe(el));
 }

 // Contact form validation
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
       // TODO: integrate with Supabase Edge Function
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

 // Data deletion form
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

     // TODO: integrate with Supabase → Discord webhook
     const btn = form.querySelector('button[type="submit"]');
     btn.textContent = 'Solicitação enviada';
     btn.disabled = true;
   });
 }

 // Active nav link on scroll
 function initActiveNav() {
   const sections = document.querySelectorAll('section[id]');
   const links = document.querySelectorAll('.hab-nav__links a[href^="#"]');
   if (!sections.length || !links.length) return;

   const observer = new IntersectionObserver(
     (entries) => {
       entries.forEach((entry) => {
         if (entry.isIntersecting) {
           links.forEach((link) => link.style.color = '');
           const active = document.querySelector(
             `.hab-nav__links a[href="#${entry.target.id}"]`
           );
           if (active) active.style.color = 'var(--hab-color-accent)';
         }
       });
     },
     { threshold: 0.3 }
   );

   sections.forEach((section) => observer.observe(section));
 }

 // Init on DOM ready
 document.addEventListener('DOMContentLoaded', () => {
   initScrollReveal();
   initContactForm();
   initDeletionForm();
   initActiveNav();
 });
})();