(function () {
  'use strict';
  const shell = document.querySelector('.career-shell');
  if (!shell) return;

  const params = new URLSearchParams(location.search);
  const printing = params.has('print-pdf');
  const status = document.querySelector('[data-deck-status]');
  const themeButton = document.querySelector('[data-deck-theme]');

  function syncDeckImages() {
    const useLight = printing || document.documentElement.dataset.theme === 'light';
    document.querySelectorAll('img.uc-flow-img[data-src-light][data-src-dark]').forEach(function (img) {
      const target = useLight ? img.getAttribute('data-src-light') : img.getAttribute('data-src-dark');
      if (target && img.getAttribute('src') !== target) img.setAttribute('src', target);
    });
  }

  function updateThemeButton() {
    if (!themeButton) return;
    const dark = document.documentElement.dataset.theme !== 'light';
    themeButton.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' theme');
  }
  syncDeckImages();
  if (themeButton) {
    themeButton.hidden = false;
    updateThemeButton();
    themeButton.addEventListener('click', function () {
      const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem('theme', theme); } catch (_) { /* The presentation also works without storage. */ }
      updateThemeButton();
      syncDeckImages();
    });
  }

  const root = document.querySelector('.career-document');
  if (!root) return;
  const wide = window.matchMedia('(min-width: 960px) and (min-height: 600px)');
  const readLink = document.querySelector('[data-deck-read]');
  const presentLink = document.querySelector('[data-deck-present]');
  const controls = document.querySelector('.career-controls');
  const previous = document.querySelector('[data-deck-previous]');
  const next = document.querySelector('[data-deck-next]');
  const overview = document.querySelector('[data-deck-overview]');
  const fullscreen = document.querySelector('[data-deck-fullscreen]');
  let presentation = null;
  let readingFrame = false;

  function sectionId() {
    const current = presentation?.getCurrentSlide();
    if (current?.id) return current.id;
    return location.hash.replace(/^#\/?/, '') || 'introduction';
  }
  function updateLinks() {
    const id = sectionId();
    if (readLink) readLink.href = '?view=read#' + encodeURIComponent(id);
    if (presentLink) {
      presentLink.href = '?view=slides#/' + encodeURIComponent(id);
      presentLink.hidden = !wide.matches || Boolean(presentation);
    }
  }
  updateLinks();
  window.addEventListener('hashchange', updateLinks);

  function trackReadingPosition() {
    readingFrame = false;
    if (presentation || printing) return;
    const sections = Array.from(root.querySelectorAll('section.deck-slide'));
    let active = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= innerHeight * .35) active = section;
    });
    if (active && sectionId() !== active.id) {
      history.replaceState(null, '', location.pathname + location.search + '#' + active.id);
      updateLinks();
    }
  }
  window.addEventListener('scroll', function () {
    if (readingFrame || presentation || printing) return;
    readingFrame = true;
    requestAnimationFrame(trackReadingPosition);
  }, { passive: true });

  function fallbackToReading(error) {
    shell.classList.remove('is-presenting');
    root.classList.remove('reveal');
    if (controls) controls.hidden = true;
    if (status && error) status.textContent = 'The story is available in reading view.';
    const id = sectionId();
    if (location.hash.startsWith('#/')) history.replaceState(null, '', location.pathname + '?view=read#' + id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    updateLinks();
  }

  async function initialise() {
    const shouldPresent = printing || (params.get('view') !== 'read' && wide.matches);
    if (!shouldPresent || typeof window.Reveal !== 'function') {
      fallbackToReading();
      return;
    }
    try {
      root.classList.add('reveal');
      shell.classList.add('is-presenting');
      presentation = new window.Reveal(root, {
        width: 1440,
        height: 810,
        margin: 0,
        center: false,
        hash: true,
        embedded: true,
        controls: false,
        progress: false,
        transition: 'none',
        backgroundTransition: 'none',
        autoAnimate: false,
        autoSlide: 0,
        scrollActivationWidth: null,
        disableLayout: false,
        pdfSeparateFragments: false,
        pdfMaxPagesPerSlide: 1,
        showNotes: false,
        plugins: typeof window.RevealNotes === 'function' ? [window.RevealNotes] : []
      });
      presentation.on('pdf-ready', function () {
        syncDeckImages();
        root.dataset.pdfReady = 'true';
      });
      await presentation.initialize();
      if (controls) controls.hidden = printing;
      if (readLink) readLink.hidden = false;
      function updatePosition() {
        const index = presentation.getIndices().h;
        const total = presentation.getTotalSlides();
        const curEl = document.querySelector('[data-deck-current]');
        const totEl = document.querySelector('[data-deck-total]');
        if (curEl) curEl.textContent = String(index + 1);
        if (totEl) totEl.textContent = String(total);
        previous.disabled = index === 0;
        next.disabled = index >= total - 1;
        updateLinks();
      }
      presentation.on('slidechanged', updatePosition);
      presentation.on('overviewshown', () => overview.setAttribute('aria-pressed', 'true'));
      presentation.on('overviewhidden', () => overview.setAttribute('aria-pressed', 'false'));
      previous.addEventListener('click', () => presentation.prev());
      next.addEventListener('click', () => presentation.next());
      overview.addEventListener('click', () => presentation.toggleOverview());
      fullscreen.addEventListener('click', async function () {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch (_) {
          if (status) status.textContent = 'Fullscreen is unavailable in this browser. The slide controls remain available.';
        }
      });
      document.addEventListener('fullscreenchange', function () {
        fullscreen.setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
        presentation.layout();
      });
      updatePosition();
    } catch (error) {
      if (presentation) {
        try { await presentation.destroy(); } catch (_) { /* Restore the readable document even if initialisation failed. */ }
      }
      presentation = null;
      fallbackToReading(error);
    }
  }
  wide.addEventListener('change', function () {
    if (printing) return;
    if (presentation && !wide.matches) location.replace('?view=read#' + sectionId());
    else updateLinks();
  });
  initialise();
}());
