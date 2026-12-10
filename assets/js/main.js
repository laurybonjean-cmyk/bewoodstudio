/* ==========================================================================
   Bewood studio — scripts (JavaScript natif, sans dépendance)
   ========================================================================== */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');

  /* ---------- Header : ombre au défilement ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- Apparition au défilement ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Année dans le pied de page ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Réalisations : filtres ---------- */
  const filterBar = document.querySelector('[data-filters]');
  if (filterBar) {
    const items = [...document.querySelectorAll('[data-project]')];
    const count = document.querySelector('[data-count]');
    const empty = document.querySelector('[data-empty]');
    const apply = (value) => {
      let visible = 0;
      items.forEach((item) => {
        const tags = item.dataset.tags.split(' ');
        const show = value === 'tous' || tags.includes(value);
        item.hidden = !show;
        if (show) visible++;
      });
      if (count) count.textContent = `${visible} projet${visible > 1 ? 's' : ''}`;
      if (empty) empty.hidden = visible !== 0;
    };
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filterBar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply(btn.dataset.filter);
      const url = new URL(window.location);
      btn.dataset.filter === 'tous' ? url.searchParams.delete('filtre') : url.searchParams.set('filtre', btn.dataset.filter);
      history.replaceState(null, '', url);
    });
    const initial = new URLSearchParams(window.location.search).get('filtre');
    const initialBtn = initial && filterBar.querySelector(`[data-filter="${CSS.escape(initial)}"]`);
    if (initialBtn) initialBtn.click(); else apply('tous');
  }

  /* ---------- Réalisations : fenêtre de détail ---------- */
  const modal = document.getElementById('project-modal');
  if (modal && typeof modal.showModal === 'function') {
    const fill = (card) => {
      const img = card.querySelector('img');
      const mImg = modal.querySelector('[data-m-img]');
      mImg.src = img.currentSrc || img.src;
      mImg.alt = img.alt;
      modal.querySelector('[data-m-tag]').textContent = card.dataset.category;
      modal.querySelector('[data-m-title]').textContent = card.dataset.title;
      modal.querySelector('[data-m-text]').textContent = card.dataset.description;
      modal.querySelector('[data-m-material]').textContent = card.dataset.material;
      modal.querySelector('[data-m-technique]').textContent = card.dataset.technique;
    };
    let lastFocus = null;
    document.querySelectorAll('[data-project]').forEach((card) => {
      card.addEventListener('click', () => { lastFocus = card; fill(card); modal.showModal(); });
    });
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-m-close]')) modal.close(); });
    modal.addEventListener('close', () => lastFocus && lastFocus.focus());
  }

  /* ---------- Formulaire de contact ---------- */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const status = form.querySelector('.form__status');
    const submit = form.querySelector('[type="submit"]');
    const messages = {
      valueMissing: 'Ce champ est obligatoire.',
      typeMismatch: 'Adresse e-mail invalide.',
      patternMismatch: 'Format invalide.',
      tooShort: 'Merci de détailler un peu plus votre projet (20 caractères minimum).'
    };
    const validateField = (field) => {
      const wrap = field.closest('.field');
      if (!wrap) {
        const ok = field.checkValidity();
        const box = field.closest('.check');
        if (box) box.style.color = ok ? '' : '#B3261E';
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      const err = wrap.querySelector('.field__error');
      let msg = '';
      for (const key of Object.keys(messages)) { if (field.validity[key]) { msg = messages[key]; break; } }
      wrap.classList.toggle('has-error', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    };
    form.querySelectorAll('input, textarea, select').forEach((f) => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('input', () => f.closest('.field.has-error') && validateField(f));
    });

    // Pré-sélection depuis l'URL (?materiau=bois ou ?projet=...)
    const params = new URLSearchParams(window.location.search);
    const mat = params.get('materiau');
    if (mat && form.materiau) form.materiau.value = mat;
    const proj = params.get('projet');
    if (proj && form.message && !form.message.value) form.message.value = `Bonjour, j'aimerais un projet similaire à « ${proj} ». `;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form__status';
      const fields = [...form.querySelectorAll('input, textarea, select')].filter((f) => f.willValidate);
      const ok = fields.map(validateField).every(Boolean);
      if (!ok) {
        const first = form.querySelector('[aria-invalid="true"]');
        first && first.focus();
        return;
      }
      if (form._honey && form._honey.value) return; // anti-spam

      const label = submit.innerHTML;
      submit.disabled = true;
      submit.textContent = 'Envoi en cours…';
      try {
        const res = await fetch(form.dataset.endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        status.textContent = 'Merci ! Votre demande a bien été envoyée. Nous revenons vers vous sous 48 h ouvrées.';
        status.classList.add('is-success');
      } catch (err) {
        status.innerHTML = 'Oups, l\'envoi n\'a pas fonctionné. Écrivez-nous directement à <a href="mailto:' + form.dataset.email + '">' + form.dataset.email + '</a>.';
        status.classList.add('is-error');
      } finally {
        submit.disabled = false;
        submit.innerHTML = label;
        status.focus();
      }
    });
  }
})();

/* Vidéo : bouton pause / lecture */
(() => {
  const btn = document.querySelector('[data-video-toggle]');
  const video = document.querySelector('.video-band__media');
  if (!btn || !video) return;
  btn.addEventListener('click', () => {
    if (video.paused) { video.play(); btn.classList.remove('is-paused'); btn.setAttribute('aria-label', 'Mettre la vidéo en pause'); }
    else { video.pause(); btn.classList.add('is-paused'); btn.setAttribute('aria-label', 'Lire la vidéo'); }
  });
})();
