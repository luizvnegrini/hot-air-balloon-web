<<<<<<< Updated upstream
/* ============================================
 Hot Air Balloon — Main JS
 PicsOfMe clone style with functional forms
 ============================================ */

const SUPABASE_URL = 'https://smjajnglbckhklsbrivi.supabase.co'
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtamFqbmdsYmNraGtsc2JyaXZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NTE1NjMsImV4cCI6MjEwMzQyNzU2M30._QqGTEY-HgfUw0-JD74qQQJS6u2pW574dMTSrycfQHQ'

// ---- Mobile Nav Toggle ----
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.pom-nav__toggle')
  const mobile = document.querySelector('.pom-nav__mobile')

  if (toggle && mobile) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true'
      toggle.setAttribute('aria-expanded', String(!expanded))
      mobile.classList.toggle('is-open', !expanded)
    })

    // Close mobile nav on link click
    mobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false')
        mobile.classList.remove('is-open')
      })
    })
  }

  // ---- Scroll Reveal ----
  const revealElements = document.querySelectorAll('.pom-reveal')
  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })

    revealElements.forEach(el => observer.observe(el))
  }

  // ---- Contact Form ----
  const contactForm = document.getElementById('contactForm')
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault()

      const name = document.getElementById('contactName').value.trim()
      const email = document.getElementById('contactEmail').value.trim()
      const message = document.getElementById('contactMessage').value.trim()
      const statusEl = document.getElementById('contactStatus')
      const submitBtn = document.getElementById('contactSubmit')

      // Validate
      if (!name || !email || !message) {
        showStatus(statusEl, 'Preencha todos os campos.', 'error')
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showStatus(statusEl, 'E-mail inválido.', 'error')
        return
      }

      // Disable button
      submitBtn.disabled = true
      submitBtn.textContent = 'Enviando...'
      showStatus(statusEl, '', '')

      try {
        const response = await fetch(`${SUPABASE_URL}/functions/v1/send-contact-email`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${ANON_KEY}`,
          },
          body: JSON.stringify({ name, email, message }),
        })

        const data = await response.json()

        if (response.ok) {
          showStatus(statusEl, data.message || 'Mensagem enviada com sucesso!', 'success')
          contactForm.reset()
        } else {
          showStatus(statusEl, data.error || 'Erro ao enviar mensagem.', 'error')
        }
      } catch (err) {
        console.error('[contact] Error:', err)
        showStatus(statusEl, 'Erro de conexão. Tente novamente.', 'error')
      } finally {
        submitBtn.disabled = false
        submitBtn.textContent = 'Enviar mensagem'
      }
    })
  }
})

function showStatus(el, message, type) {
  if (!el) return
  el.textContent = message
  el.className = 'pom-form-status'
  if (type === 'success') el.classList.add('pom-form-status--success')
  if (type === 'error') el.classList.add('pom-form-status--error')
}
=======
/**
 * Hot Air Balloon Web — Main interactions
 * Scroll reveal, form validation, smooth nav, language selector
 */

(function () {
  'use strict';

  // --- Language selector with auto-redirect (runs before DOMContentLoaded) ---
  var STORAGE_KEY = 'hab-lang';
  var DEFAULT_LANG = 'en';
  var SUPPORTED = ['en', 'pt'];

  // Page mapping: base filename (no .html) -> { en: file, pt: file }
  var PAGE_MAP = {
    'index':            { en: 'index-en.html',        pt: 'index.html' },
    'index-en':         { en: 'index-en.html',        pt: 'index.html' },
    'contact':          { en: 'contact-en.html',      pt: 'contact.html' },
    'contact-en':       { en: 'contact-en.html',      pt: 'contact.html' },
    'privacy':          { en: 'privacy.html',         pt: 'privacy-pt.html' },
    'privacy-en':       { en: 'privacy.html',         pt: 'privacy-pt.html' },
    'privacy-pt':       { en: 'privacy.html',         pt: 'privacy-pt.html' },
    'terms':            { en: 'terms-en.html',        pt: 'terms.html' },
    'terms-en':         { en: 'terms-en.html',        pt: 'terms.html' },
    'delete-account':   { en: 'delete-account-en.html', pt: 'delete-account.html' },
    'delete-account-en':{ en: 'delete-account-en.html', pt: 'delete-account.html' }
  };

  function getLang() {
    var stored = localStorage.getItem(STORAGE_KEY);
    return stored && SUPPORTED.indexOf(stored) !== -1 ? stored : DEFAULT_LANG;
  }

  function getPageBase() {
    var path = window.location.pathname;
    var file = path.split('/').pop() || 'index.html';
    return file.replace(/\.html$/, '') || 'index';
  }

  function redirectToLang(lang) {
    var base = getPageBase();
    var mapping = PAGE_MAP[base];
    if (!mapping) return;
    var target = mapping[lang];
    if (!target) return;
    var parts = window.location.pathname.split('/');
    parts[parts.length - 1] = target;
    var newPath = parts.join('/');
    if (newPath !== window.location.pathname) {
      window.location.replace(newPath + window.location.hash);
    }
  }

  // Auto-redirect on page load (before DOM ready)
  var currentLang = getLang();
  redirectToLang(currentLang);

  // Expose API for the selector buttons
  window._habLang = {
    getLang: getLang,
    setLang: function (lang) {
      if (SUPPORTED.indexOf(lang) === -1) return;
      localStorage.setItem(STORAGE_KEY, lang);
      redirectToLang(lang);
    },
    SUPPORTED: SUPPORTED
  };

  // --- Scroll reveal via IntersectionObserver ---
  function initScrollReveal() {
    var elements = document.querySelectorAll('.hab-reveal');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }

  // --- Contact form validation ---
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var valid = true;

      [name, email, message].forEach(function (field) {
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
        var btn = form.querySelector('button[type="submit"]');
        var originalText = btn.textContent;
        var langApi = window._habLang;
        var lang = langApi ? langApi.getLang() : 'en';
        btn.textContent = lang === 'pt' ? 'Enviado!' : 'Sent!';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });
  }

  // --- Data deletion form ---
  function initDeletionForm() {
    var form = document.getElementById('deletion-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('[name="email"]');
      var confirm = form.querySelector('[name="confirm"]');

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = 'var(--hab-color-error)';
        return;
      }

      if (!confirm.checked) {
        confirm.parentElement.style.color = 'var(--hab-color-error)';
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      var langApi = window._habLang;
      var lang = langApi ? langApi.getLang() : 'en';
      btn.textContent = lang === 'pt' ? 'Solicitação enviada' : 'Request sent';
      btn.disabled = true;
    });
  }

  // --- Active nav link on scroll ---
  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var links = document.querySelectorAll('.hab-nav__links a[href^="#"]');
    if (!sections.length || !links.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            links.forEach(function (link) { link.style.color = ''; });
            var active = document.querySelector(
              '.hab-nav__links a[href="#' + entry.target.id + '"]'
            );
            if (active) active.style.color = 'var(--hab-color-accent)';
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(function (section) { observer.observe(section); });
  }

  // --- Language selector UI injection ---
  function initLanguageSelector() {
    var langApi = window._habLang;
    if (!langApi) return;

    var lang = langApi.getLang();
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    var navInners = document.querySelectorAll('.hab-nav__inner');
    for (var i = 0; i < navInners.length; i++) {
      var nav = navInners[i];
      if (nav.querySelector('.hab-lang-selector')) continue;

      var selector = document.createElement('div');
      selector.className = 'hab-lang-selector';
      selector.setAttribute('role', 'group');
      selector.setAttribute('aria-label', 'Language');

      for (var j = 0; j < langApi.SUPPORTED.length; j++) {
        (function (l) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = l === 'en' ? 'EN' : 'PT';
          btn.setAttribute('aria-pressed', l === lang ? 'true' : 'false');
          if (l === lang) btn.classList.add('is-active');
          btn.addEventListener('click', function () { langApi.setLang(l); });
          selector.appendChild(btn);
        })(langApi.SUPPORTED[j]);
      }

      nav.appendChild(selector);
    }
  }

  // --- Init on DOM ready ---
  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSelector();
    initScrollReveal();
    initContactForm();
    initDeletionForm();
    initActiveNav();
  });
})();
>>>>>>> Stashed changes
