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