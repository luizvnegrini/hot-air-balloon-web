/* ============================================
 Hot Air Balloon - Main JS
 State-based i18n + functional forms
 ============================================ */

const SUPABASE_URL = 'https://smjajnglbckhklsbrivi.supabase.co'
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtamFqbmdsYmNraGtsc2JyaXZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NTE1NjMsImV4cCI6MjEwMzQyNzU2M30._QqGTEY-HgfUw0-JD74qQQJS6u2pW574dMTSrycfQHQ'

// ---- Mobile Nav Toggle ----
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.hab-nav__toggle')
  const mobile = document.querySelector('.hab-nav__mobile')

  if (toggle && mobile) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true'
      toggle.setAttribute('aria-expanded', String(!expanded))
      mobile.classList.toggle('is-open', !expanded)
    })

    mobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false')
        mobile.classList.remove('is-open')
      })
    })
  }

  // ---- Scroll Reveal ----
  const revealElements = document.querySelectorAll('.hab-reveal')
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
  const contactForm = document.getElementById('contactForm') || document.getElementById('contact-form')
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault()

      const nameEl = document.getElementById('contactName') || document.getElementById('name')
      const emailEl = document.getElementById('contactEmail') || document.getElementById('email')
      const messageEl = document.getElementById('contactMessage') || document.getElementById('message')
      const statusEl = document.getElementById('contactStatus') || document.getElementById('contact-status')
      const submitBtn = document.getElementById('contactSubmit') || contactForm.querySelector('button[type="submit"]')

      const name = nameEl ? nameEl.value.trim() : ''
      const email = emailEl ? emailEl.value.trim() : ''
      const message = messageEl ? messageEl.value.trim() : ''

      const lang = window._habLang ? window._habLang.getLang() : 'pt'
      const t = window._habT || function () { return '' }

      if (!name || !email || !message) {
        showStatus(statusEl, t('contact.error.required'), 'error')
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showStatus(statusEl, t('contact.error.email'), 'error')
        return
      }

      submitBtn.disabled = true
      const originalText = submitBtn.textContent
      submitBtn.textContent = t('contact.sending')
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
          showStatus(statusEl, data.message || t('contact.success'), 'success')
          contactForm.reset()
        } else {
          showStatus(statusEl, data.error || t('contact.error.generic'), 'error')
        }
      } catch (err) {
        console.error('[contact] Error:', err)
        showStatus(statusEl, t('contact.error.connection'), 'error')
      } finally {
        submitBtn.disabled = false
        submitBtn.textContent = originalText
      }
    })
  }
})

function showStatus(el, message, type) {
  if (!el) return
  el.textContent = message
  el.className = 'hab-form-status'
  if (type === 'success') el.classList.add('hab-form-status--success')
  if (type === 'error') el.classList.add('hab-form-status--error')
}

// ---- Language Selector (state-based, no redirect) ----
;(function () {
  var STORAGE_KEY = 'hab-lang'
  var DEFAULT_LANG = 'pt'
  var SUPPORTED = ['en', 'pt']

  function getLang() {
    var stored = localStorage.getItem(STORAGE_KEY)
    return stored && SUPPORTED.indexOf(stored) !== -1 ? stored : DEFAULT_LANG
  }

  function applyTranslations(lang) {
    var translations = window._habTranslations
    if (!translations || !translations[lang]) return

    var dict = translations[lang]

    // Helper for translation lookup
    window._habT = function (key) {
      return dict[key] || key
    }

    // Update all elements with data-i18n attribute
    var elements = document.querySelectorAll('[data-i18n]')
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i]
      var key = el.getAttribute('data-i18n')
      var value = dict[key]
      if (value === undefined) continue

      var attr = el.getAttribute('data-i18n-attr')
      if (attr) {
        el.setAttribute(attr, value)
      } else if (el.getAttribute('data-i18n-html') === 'true') {
        el.innerHTML = value
      } else {
        el.textContent = value
      }
    }

    // Update placeholders
    var placeholders = document.querySelectorAll('[data-i18n-placeholder]')
    for (var j = 0; j < placeholders.length; j++) {
      var pel = placeholders[j]
      var pkey = pel.getAttribute('data-i18n-placeholder')
      if (dict[pkey] !== undefined) {
        pel.setAttribute('placeholder', dict[pkey])
      }
    }

    // Update document lang
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'

    // Update meta tags
    var titleEl = document.querySelector('title')
    var metaTitleKey = document.body.getAttribute('data-page')
    if (titleEl && metaTitleKey && dict['meta.title.' + metaTitleKey]) {
      titleEl.textContent = dict['meta.title.' + metaTitleKey]
    }

    var descEl = document.querySelector('meta[name="description"]')
    if (descEl && metaTitleKey && dict['meta.description.' + metaTitleKey]) {
      descEl.setAttribute('content', dict['meta.description.' + metaTitleKey])
    }

    var ogTitleEl = document.querySelector('meta[property="og:title"]')
    if (ogTitleEl && metaTitleKey && dict['meta.title.' + metaTitleKey]) {
      ogTitleEl.setAttribute('content', dict['meta.title.' + metaTitleKey])
    }

    var ogDescEl = document.querySelector('meta[property="og:description"]')
    if (ogDescEl && metaTitleKey && dict['meta.description.' + metaTitleKey]) {
      ogDescEl.setAttribute('content', dict['meta.description.' + metaTitleKey])
    }

    var ogLocaleEl = document.querySelector('meta[property="og:locale"]')
    if (ogLocaleEl) {
      ogLocaleEl.setAttribute('content', lang === 'pt' ? 'pt_BR' : 'en_US')
    }
  }

  // Expose API
  window._habLang = {
    getLang: getLang,
    setLang: function (lang) {
      if (SUPPORTED.indexOf(lang) === -1) return
      localStorage.setItem(STORAGE_KEY, lang)
      applyTranslations(lang)
      updateSelectorUI(lang)
    },
    SUPPORTED: SUPPORTED
  }

  function updateSelectorUI(lang) {
    var buttons = document.querySelectorAll('.hab-lang-selector button')
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i]
      var btnLang = btn.getAttribute('data-lang')
      btn.setAttribute('aria-pressed', btnLang === lang ? 'true' : 'false')
      if (btnLang === lang) {
        btn.classList.add('is-active')
      } else {
        btn.classList.remove('is-active')
      }
    }
  }

  // Initialize on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', function () {
    var langApi = window._habLang
    if (!langApi) return

    var lang = langApi.getLang()

    // Apply translations immediately
    applyTranslations(lang)

    // Inject language selector into nav
    var navInners = document.querySelectorAll('.hab-nav__inner')
    for (var i = 0; i < navInners.length; i++) {
      var nav = navInners[i]
      if (nav.querySelector('.hab-lang-selector')) continue

      var selector = document.createElement('div')
      selector.className = 'hab-lang-selector'
      selector.setAttribute('role', 'group')
      selector.setAttribute('aria-label', 'Language')

      for (var j = 0; j < langApi.SUPPORTED.length; j++) {
        (function (l) {
          var btn = document.createElement('button')
          btn.type = 'button'
          btn.textContent = l === 'en' ? 'EN' : 'PT'
          btn.setAttribute('data-lang', l)
          btn.setAttribute('aria-pressed', l === lang ? 'true' : 'false')
          if (l === lang) btn.classList.add('is-active')
          btn.addEventListener('click', function () { langApi.setLang(l) })
          selector.appendChild(btn)
        })(langApi.SUPPORTED[j])
      }

      nav.appendChild(selector)
    }
  })
})()