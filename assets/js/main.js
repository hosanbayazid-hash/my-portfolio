(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Preloader ---------- */
  // Hide as soon as the page is usable (don't wait for every image), max 2.5s
  function hidePreloader() {
    const p = $('#preloader');
    if (p && !p.classList.contains('hide')) { p.classList.add('hide'); setTimeout(() => p.remove(), 600); }
  }
  if (document.readyState !== 'loading') setTimeout(hidePreloader, 200);
  else document.addEventListener('DOMContentLoaded', () => setTimeout(hidePreloader, 200));
  setTimeout(hidePreloader, 2500);

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const themeBtn = $('#themeToggle');
  const metaTheme = $('meta[name="theme-color"]');

  function applyThemeIcon() {
    if (!themeBtn) return;
    const dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = dark ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0a0b14' : '#eef1fb');
  }
  applyThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      applyThemeIcon();
    });
  }

  /* ---------- Navbar: scroll state + mobile menu ---------- */
  const header = $('#header');
  const navToggle = $('#navToggle');

  function setMenu(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
  }

  if (navToggle) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenu(!header.classList.contains('menu-open'));
    });
  }

  $$('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (header && header.classList.contains('menu-open') && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Scroll: progress, header, back-to-top ---------- */
  const progress = $('#scrollProgress');
  const toTop = $('#toTop');

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('scrolled', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 500);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Scrollspy ---------- */
  const navLinks = $$('#navLinks a[href^="#"]');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- Reveal-once helper ---------- */
  function onReveal(elements, cb, threshold = 0.4) {
    if (!elements.length) return;
    if (!('IntersectionObserver' in window)) { elements.forEach(cb); return; }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { cb(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold });
    elements.forEach(el => io.observe(el));
  }

  /* ---------- Animated counters ---------- */
  onReveal($$('[data-count]'), (el) => {
    const end = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(end * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  /* ---------- Skill bars ---------- */
  onReveal($$('.bar span[data-width]'), (el) => { el.style.width = el.dataset.width + '%'; }, 0.2);

  /* ---------- Typed.js ---------- */
  const typedEl = $('.typed');
  if (typedEl && window.Typed) {
    new Typed('.typed', {
      strings: typedEl.dataset.typedItems.split(',').map(s => s.trim()),
      loop: true,
      typeSpeed: 70,
      backSpeed: 35,
      backDelay: 1800
    });
  }

  /* ---------- AOS ---------- */
  if (window.AOS) AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
  window.addEventListener('load', () => { if (window.AOS) AOS.refresh(); });

  /* ---------- Projects (data from assets/js/projects.js) ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const projects = window.PROJECTS || [];

  const grid = $('#projectGrid');
  if (grid && projects.length) {
    grid.innerHTML = projects.map((p, i) => {
      const g = 'g-' + p.slug;
      const [first, ...rest] = p.gallery;
      return `
      <div class="col-lg-4 col-md-6 project-item" data-category="${p.filters.join(' ')}" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
        <article class="project-card glass glass-hover">
          <a href="${first.src}" class="project-thumb glightbox" data-gallery="${g}" data-title="${esc(p.title)}" data-description="${esc(first.label)}" aria-label="Open ${esc(p.title)} gallery">
            <img src="${p.cover}" alt="${esc(p.title)}, front view" loading="lazy">
            <img src="${p.hover}" alt="" class="hover-img" loading="lazy" aria-hidden="true">
            <span class="views-badge"><i class="bi bi-images"></i> ${p.gallery.length} views</span>
          </a>
          ${rest.map(x => `<a href="${x.src}" class="glightbox d-none" data-gallery="${g}" data-title="${esc(p.title)}" data-description="${esc(x.label)}" tabindex="-1" aria-hidden="true"></a>`).join('')}
          <div class="project-body">
            <span class="cat">${esc(p.category)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
            <a href="portfolio-details.html?p=${p.slug}" class="case-link">View case study <i class="bi bi-arrow-right"></i></a>
          </div>
        </article>
      </div>`;
    }).join('');
  }

  /* ---------- Project details page ---------- */
  const detail = $('#projectDetail');
  if (detail && projects.length) {
    const slug = new URLSearchParams(location.search).get('p');
    let idx = projects.findIndex(p => p.slug === slug);
    if (idx < 0) idx = 0;
    const p = projects[idx];
    const prev = projects[(idx - 1 + projects.length) % projects.length];
    const next = projects[(idx + 1) % projects.length];

    document.title = p.title + ' | Bayazid Hosan';
    $$('[data-project-title]').forEach(el => el.textContent = p.title);

    detail.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-7">
          <div class="viewer glass">
            <a href="${p.gallery[0].src}" class="viewer-main" id="viewerMain" aria-label="Open full screen">
              <img src="${p.gallery[0].src}" alt="${esc(p.title)}, ${esc(p.gallery[0].label)}" id="viewerImg">
              <span class="viewer-label" id="viewerLabel">${esc(p.gallery[0].label)}</span>
              <span class="viewer-zoom"><i class="bi bi-arrows-fullscreen"></i></span>
            </a>
            <div class="viewer-thumbs">
              ${p.gallery.map((x, i) => `
                <button class="${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="${esc(x.label)}">
                  <img src="${x.src}" alt="" loading="lazy" class="${x.wide ? 'wide' : ''}">
                </button>`).join('')}
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="side-card glass">
            <span class="cat-badge">${esc(p.category)}</span>
            <h2 class="detail-title">${esc(p.title)}</h2>
            <p class="detail-desc">${esc(p.description)}</p>
            <h4 class="detail-sub">Key Details / Technical Focus</h4>
            <ul class="check-list">${p.details.map(d => `<li><i class="bi bi-check2-circle"></i>${esc(d)}</li>`).join('')}</ul>
            <div class="tags mt-3">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a href="assets/Bayazid_Hosan_Portfolio.pdf" class="btn-glow btn-sm" target="_blank" rel="noopener"><i class="bi bi-file-earmark-pdf"></i> Full Portfolio</a>
              <a href="index.html#portfolio" class="btn-ghost btn-sm"><i class="bi bi-grid"></i> All Projects</a>
            </div>
          </div>
        </div>
      </div>

      <div class="project-nav">
        <a href="portfolio-details.html?p=${prev.slug}" class="glass glass-hover"><i class="bi bi-arrow-left"></i><span><small>Previous</small>${esc(prev.title)}</span></a>
        <a href="portfolio-details.html?p=${next.slug}" class="glass glass-hover next"><span><small>Next</small>${esc(next.title)}</span><i class="bi bi-arrow-right"></i></a>
      </div>`;

    // Thumbnail switching
    const main = $('#viewerMain'), img = $('#viewerImg'), label = $('#viewerLabel');
    let current = 0;
    const lb = window.GLightbox ? GLightbox({
      elements: p.gallery.map(x => ({ href: x.src, type: 'image', title: p.title, description: x.label })),
      loop: true
    }) : null;
    main.addEventListener('click', (e) => { if (lb) { e.preventDefault(); lb.openAt(current); } });
    $$('.viewer-thumbs button', detail).forEach(btn => {
      btn.addEventListener('click', () => {
        current = +btn.dataset.i;
        const x = p.gallery[current];
        $$('.viewer-thumbs button', detail).forEach(b => b.classList.toggle('active', b === btn));
        img.src = x.src;
        img.alt = p.title + ', ' + x.label;
        img.classList.toggle('wide', !!x.wide);
        label.textContent = x.label;
        main.href = x.src;
      });
    });
  }

  /* ---------- Lightbox ---------- */
  if (window.GLightbox) GLightbox({ selector: '.glightbox', loop: true });

  /* ---------- Project filter ---------- */
  const filterBar = $('#projectFilters');
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      $$('button', filterBar).forEach(b => b.classList.toggle('active', b === btn));
      const f = btn.dataset.filter;
      $$('#projectGrid .project-item').forEach(item => {
        const show = f === 'all' || item.dataset.category.split(' ').includes(f);
        item.classList.toggle('is-hidden', !show);
      });
      if (window.AOS) AOS.refresh();
    });
  }

  /* ---------- Swiper (inner pages) ---------- */
  window.addEventListener('load', () => {
    if (!window.Swiper) return;
    $$('.init-swiper').forEach(el => {
      const cfg = $('.swiper-config', el);
      new Swiper(el, cfg ? JSON.parse(cfg.textContent.trim()) : {});
    });
  });

  /* ---------- Contact form (Formspree, mailto fallback) ---------- */
  const form = $('#contactForm');
  if (form) {
    const status = $('#formStatus');
    const btnText = $('button[type="submit"] span', form);

    function show(msg, ok) {
      status.textContent = msg;
      status.className = 'form-status show ' + (ok ? 'ok' : 'err');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);

      // Not configured yet: open the visitor's email app instead
      if (form.action.includes('YOUR_FORM_ID')) {
        const to = form.dataset.mailto;
        const body = `${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`;
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
        return;
      }

      btnText.textContent = 'Sending...';
      try {
        const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
        form.reset();
        show('Thanks! Your message has been sent. I will get back to you soon.', true);
      } catch {
        show('Sorry, something went wrong. Please email me directly.', false);
      } finally {
        btnText.textContent = 'Send Message';
      }
    });
  }

  /* ---------- Footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

})();
