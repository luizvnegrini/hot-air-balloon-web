/**
 * Hot Air Balloon Web — Main interactions
 * Scroll reveal, nav state, forms, and JS-driven feature animations.
 * Animations use only transform/opacity for 60fps (animation-performance skill).
 * prefers-reduced-motion disables all JS animations.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------ */
  /*  Scroll Reveal (choreographed entrance)                            */
  /* ------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------ */
  /*  Nav scroll state                                                  */
  /* ------------------------------------------------------------------ */
  function initNavScroll() {
    const nav = document.querySelector('.hab-nav');
    if (!nav) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          nav.classList.toggle('is-scrolled', window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /*  Active nav link                                                   */
  /* ------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------ */
  /*  Contact form                                                      */
  /* ------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      let valid = true;

      [name, email, message].forEach((f) => { f.style.borderColor = ''; });

      if (!name.value.trim()) { name.style.borderColor = 'var(--hab-color-error)'; valid = false; }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.style.borderColor = 'var(--hab-color-error)'; valid = false; }
      if (!message.value.trim()) { message.style.borderColor = 'var(--hab-color-error)'; valid = false; }

      if (valid) {
        const btn = form.querySelector('button[type="submit"]');
        const orig = btn.textContent;
        btn.textContent = 'Enviado!';
        btn.disabled = true;
        setTimeout(() => { btn.textContent = orig; btn.disabled = false; form.reset(); }, 3000);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Deletion form (privacy page)                                      */
  /* ------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------ */
  /*  Delete account form                                               */
  /* ------------------------------------------------------------------ */
  function initDeleteAccountForm() {
    const form = document.getElementById('delete-account-form');
    if (!form) return;

    const emailField = form.querySelector('[name="email"]');
    const reasonField = form.querySelector('[name="reason"]');
    const confirmField = form.querySelector('[name="confirm"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const cancelLink = form.querySelector('.hab-btn--secondary');

    function clearErrors() {
      emailField.style.borderColor = '';
      confirmField.parentElement.style.color = '';
      const existingMsg = form.querySelector('.hab-form-message');
      if (existingMsg) existingMsg.remove();
    }

    function showMessage(text, type) {
      const existing = form.querySelector('.hab-form-message');
      if (existing) existing.remove();
      const msg = document.createElement('p');
      msg.className = 'hab-form-message';
      msg.style.cssText = `margin-top:var(--hab-space-4);font-size:var(--hab-font-size-sm);color:${type === 'error' ? 'var(--hab-color-error)' : 'var(--hab-color-accent)'};text-align:center;`;
      msg.textContent = text;
      form.appendChild(msg);
    }

    function validateEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
    }

    // Step 1: submit sends "email with code"
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();
      let valid = true;

      if (!validateEmail(emailField.value)) {
        emailField.style.borderColor = 'var(--hab-color-error)';
        showMessage('Digite um e-mail válido associado à sua conta.', 'error');
        valid = false;
      }
      if (!confirmField.checked) {
        confirmField.parentElement.style.color = 'var(--hab-color-error)';
        if (valid) showMessage('Confirme que entende a irreversibilidade desta ação.', 'error');
        valid = false;
      }
      if (!valid) return;

      // TODO: Integrar com Supabase Edge Function
      // await supabase.functions.invoke('request-account-deletion', { body: { email: emailField.value.trim(), reason: reasonField.value } });
      // O backend envia email com template account_deletion.html contendo código de confirmação

      const origText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando…';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = origText;
        submitBtn.disabled = false;
        showMessage(`Código de confirmação enviado para ${emailField.value.trim()}. Verifique sua caixa de entrada e confirme no aplicativo.`, 'success');
      }, 1500);
    });

    // Real-time validation feedback
    emailField.addEventListener('blur', () => {
      if (emailField.value.trim() && !validateEmail(emailField.value)) {
        emailField.style.borderColor = 'var(--hab-color-error)';
      } else {
        emailField.style.borderColor = '';
      }
    });

    confirmField.addEventListener('change', () => {
      confirmField.parentElement.style.color = '';
    });
  }

  /* ================================================================== */
  /*  FEATURE ANIMATIONS (JS-driven, no giant icons)                    */
  /*  All animations: transform/opacity only, rAF loop, reduced-motion  */
  /* ================================================================== */

  /** Shared: set canvas resolution for retina */
  function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, w: rect.width, h: rect.height };
  }

  /* --- Detection: ascending dot with altitude trail --- */
  function initDetectionAnim(container) {
    const canvas = container.querySelector('.hab-anim-canvas');
    if (!canvas) return;
    const { ctx, w, h } = setupCanvas(canvas);

    let y = h - 30;
    let trail = [];
    const speed = 0.4;

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(48, 209, 88, 0.06)';
      ctx.lineWidth = 1;
      for (let gy = 40; gy < h; gy += 40) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      // Trail
      trail.push({ x: w / 2, y });
      if (trail.length > 60) trail.shift();
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(48, 209, 88, 0.3)';
      ctx.lineWidth = 2;
      trail.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x + Math.sin(i * 0.3) * 8, p.y);
      });
      ctx.stroke();

      // Dot
      ctx.beginPath();
      ctx.arc(w / 2 + Math.sin(trail.length * 0.3) * 8, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#30D158';
      ctx.fill();

      // Pulse ring
      const pulse = (Date.now() % 1500) / 1500;
      ctx.beginPath();
      ctx.arc(w / 2 + Math.sin(trail.length * 0.3) * 8, y, 5 + pulse * 15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(48, 209, 88, ${1 - pulse})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      y -= speed;
      if (y < 30) { y = h - 30; trail = []; }

      requestAnimationFrame(draw);
    }
    draw();
  }

  /* --- Telemetry: waveform showing data streaming --- */
  function initTelemetryAnim(container) {
    const canvas = container.querySelector('.hab-anim-canvas');
    if (!canvas) return;
    const { ctx, w, h } = setupCanvas(canvas);

    let offset = 0;
    const points = 80;

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Background grid
      ctx.strokeStyle = 'rgba(48, 209, 88, 0.04)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 30) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }

      // Waveform
      ctx.beginPath();
      ctx.strokeStyle = '#30D158';
      ctx.lineWidth = 2;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * w;
        const noise = Math.sin((i + offset) * 0.15) * 20 + Math.sin((i + offset) * 0.4) * 10;
        const y = h / 2 + noise;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Fill under curve
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(48, 209, 88, 0.05)';
      ctx.fill();

      offset += 0.8;
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* --- Team: pulsing dots at different positions --- */
  function initTeamAnim(container) {
    const canvas = container.querySelector('.hab-anim-canvas');
    if (!canvas) return;
    const { ctx, w, h } = setupCanvas(canvas);

    const members = [
      { x: w * 0.25, y: h * 0.35, label: 'P1', phase: 0 },
      { x: w * 0.6, y: h * 0.55, label: 'C1', phase: 2 },
      { x: w * 0.75, y: h * 0.3, label: 'C2', phase: 4 },
    ];

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now() / 1000;

      // Connection lines
      ctx.strokeStyle = 'rgba(48, 209, 88, 0.1)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      for (let i = 0; i < members.length; i++) {
        for (let j = i + 1; j < members.length; j++) {
          ctx.beginPath();
          ctx.moveTo(members[i].x, members[i].y);
          ctx.lineTo(members[j].x, members[j].y);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);

      // Members
      members.forEach((m) => {
        const pulse = Math.sin(t * 2 + m.phase) * 0.5 + 0.5;

        // Outer ring
        ctx.beginPath();
        ctx.arc(m.x, m.y, 12 + pulse * 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(48, 209, 88, ${0.15 + pulse * 0.15})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner dot
        ctx.beginPath();
        ctx.arc(m.x, m.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#30D158';
        ctx.fill();

        // Label
        ctx.font = '10px "SF Mono", monospace';
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.textAlign = 'center';
        ctx.fillText(m.label, m.x, m.y + 28);
      });

      requestAnimationFrame(draw);
    }
    draw();
  }

  /* --- Map 3D: parallax on mouse move (CSS layers) --- */
  function initMap3DParallax(container) {
    const back = container.querySelector('.hab-parallax__layer--back');
    const mid = container.querySelector('.hab-parallax__layer--mid');
    const front = container.querySelector('.hab-parallax__layer--front');
    if (!back || !mid || !front) return;

    container.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion.matches) return;
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      back.style.transform = `translate(${x * -8}px, ${y * -5}px)`;
      mid.style.transform = `translate(${x * -16}px, ${y * -10}px)`;
      front.style.transform = `translate(${x * -24}px, ${y * -15}px)`;
    });

    container.addEventListener('mouseleave', () => {
      back.style.transform = '';
      mid.style.transform = '';
      front.style.transform = '';
    });
  }

  /* --- FAI Competition: animated counters --- */
  function initFAICounters(container) {
    const cards = container.querySelectorAll('[data-counter]');
    if (!cards.length) return;

    const targets = {
      qnh: { end: 1013.25, decimals: 2 },
      targets: { end: 12, decimals: 0 },
      radius: { end: 500, decimals: 0 },
      score: { end: 98.7, decimals: 1 },
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);

          cards.forEach((card) => {
            const key = card.dataset.counter;
            const cfg = targets[key];
            if (!cfg) return;

            if (prefersReducedMotion.matches) {
              card.textContent = cfg.end.toFixed(cfg.decimals);
              return;
            }

            const duration = 1200;
            const start = performance.now();

            function tick(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
              card.textContent = (cfg.end * eased).toFixed(cfg.decimals);
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
  }

  /* --- Offline: toggle connected ↔ offline --- */
  function initOfflineAnim(container) {
    const icon = container.querySelector('.hab-offline-indicator__icon');
    const status = container.querySelector('.hab-offline-indicator__status');
    if (!icon || !status) return;

    let isOffline = false;

    setInterval(() => {
      isOffline = !isOffline;
      icon.classList.toggle('is-offline', isOffline);
      status.classList.toggle('is-offline', isOffline);
      status.textContent = isOffline ? 'Offline' : 'Online';
    }, 3000);
  }

  /* ------------------------------------------------------------------ */
  /*  Init all feature animations                                       */
  /* ------------------------------------------------------------------ */
  function initFeatureAnimations() {
    if (prefersReducedMotion.matches) return;

    document.querySelectorAll('[data-anim]').forEach((container) => {
      const type = container.dataset.anim;
      switch (type) {
        case 'detection': initDetectionAnim(container); break;
        case 'telemetry': initTelemetryAnim(container); break;
        case 'team': initTeamAnim(container); break;
        case 'map3d': initMap3DParallax(container); break;
        case 'offline': initOfflineAnim(container); break;
      }
    });

    const metricsGrid = document.querySelector('.hab-metrics-grid');
    if (metricsGrid) initFAICounters(metricsGrid);
  }

  /* ------------------------------------------------------------------ */
  /*  Bootstrap                                                         */
  /* ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initNavScroll();
    initActiveNav();
    initContactForm();
    initDeletionForm();
    initDeleteAccountForm();
    initFeatureAnimations();
  });
})();