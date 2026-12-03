/**
 * SEMENITWASTED — Daune Eco Print Brand Guideline Interactions
 * Vanilla JS · Zero Dependencies · Cloudflare Pages & file:// Compatible
 */

(function () {
  'use strict';

  const LOGO_VARIANTS = {
    olive: {
      src: 'assets/daune-logo-olive.webp',
      alt: 'Pratinjau interaktif logo Daune Eco Print varian Olive Utama',
      caption: 'Varian Utama (Olive Green penuh) · 1024 × 429 px WebP',
      recommendedBgs: ['linen', 'sand']
    },
    sage: {
      src: 'assets/daune-logo-sage.webp',
      alt: 'Pratinjau interaktif logo Daune Eco Print varian Aksen Sage',
      caption: 'Varian Aksen Sage ("ECO PRINT" Sage) · 1024 × 429 px WebP',
      recommendedBgs: ['linen', 'sand']
    },
    earth: {
      src: 'assets/daune-logo-earth.webp',
      alt: 'Pratinjau interaktif logo Daune Eco Print varian Aksen Earth Brown',
      caption: 'Varian Aksen Earth Brown ("ECO PRINT" Earth) · 1024 × 429 px WebP',
      recommendedBgs: ['linen', 'sand']
    },
    white: {
      src: 'assets/daune-logo-white.webp',
      alt: 'Pratinjau interaktif logo Daune Eco Print varian Reverse Putih',
      caption: 'Varian Reverse Putih (Latar gelap & foto) · 1024 × 429 px WebP',
      recommendedBgs: ['forest', 'dark']
    }
  };

  function resolveFileProtocolLinks() {
    if (window.location.protocol !== 'file:') return;
    const links = document.querySelectorAll('a[data-internal-link]');
    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      const clean = href.replace(/^\//, '');
      if (clean.endsWith('/')) {
        link.setAttribute('href', '../../' + clean + 'index.html');
      } else if (clean.includes('.')) {
        link.setAttribute('href', '../../' + clean);
      } else {
        link.setAttribute('href', '../../' + clean + '.html');
      }
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initLogoStage() {
    const stage = document.getElementById('dauneLogoStage');
    const img = document.getElementById('dauneStageImg');
    const caption = document.getElementById('dauneStageCaption');
    const contrastBadge = document.getElementById('dauneContrastStatus');
    const variantTabs = Array.from(document.querySelectorAll('[data-logo-variant]'));
    const bgButtons = Array.from(document.querySelectorAll('[data-stage-bg]'));

    if (!stage || !img || !variantTabs.length || !bgButtons.length) return;

    let currentVariant = 'olive';
    let currentBg = 'linen';

    function updateStage() {
      const spec = LOGO_VARIANTS[currentVariant] || LOGO_VARIANTS.olive;
      img.src = spec.src;
      img.alt = spec.alt;
      stage.setAttribute('data-bg', currentBg);

      if (caption) {
        caption.textContent = spec.caption;
      }

      if (contrastBadge) {
        const isRecommended = spec.recommendedBgs.includes(currentBg);
        contrastBadge.classList.toggle('is-ok', isRecommended);
        contrastBadge.classList.toggle('is-warn', !isRecommended);
        contrastBadge.innerHTML = isRecommended
          ? '<span aria-hidden="true">✓</span> Kontras Direkomendasikan'
          : '<span aria-hidden="true">!</span> Gunakan Varian Reverse / Latar Terang';
      }
    }

    function selectVariant(variantKey, focusTab) {
      if (!LOGO_VARIANTS[variantKey]) return;
      currentVariant = variantKey;
      variantTabs.forEach((tab) => {
        const active = tab.getAttribute('data-logo-variant') === variantKey;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
        if (active && focusTab) tab.focus();
      });
      updateStage();
    }

    variantTabs.forEach((tab, index) => {
      tab.setAttribute('tabindex', tab.classList.contains('is-active') ? '0' : '-1');

      tab.addEventListener('click', () => {
        selectVariant(tab.getAttribute('data-logo-variant'), false);
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = -1;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % variantTabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + variantTabs.length) % variantTabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = variantTabs.length - 1;

        if (nextIndex !== -1) {
          event.preventDefault();
          const targetKey = variantTabs[nextIndex].getAttribute('data-logo-variant');
          selectVariant(targetKey, true);
        }
      });
    });

    bgButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const bgKey = btn.getAttribute('data-stage-bg');
        if (!bgKey) return;
        currentBg = bgKey;
        bgButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateStage();
      });
    });

    updateStage();
  }

  function initToastAndCopy() {
    const toast = document.getElementById('dauneToast');
    const toastMsg = document.getElementById('dauneToastMessage');
    const copyBtns = document.querySelectorAll('[data-copy-hex]');
    let toastTimer = null;

    function showToast(message) {
      if (!toast || !toastMsg) return;
      toastMsg.textContent = message;
      toast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.hidden = true;
      }, 2400);
    }

    function copyTextFallback(text) {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(input);
      }
    }

    copyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const hex = btn.getAttribute('data-copy-hex');
        if (!hex) return;

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(hex).then(
            () => showToast('Kode warna ' + hex + ' disalin'),
            () => {
              copyTextFallback(hex);
              showToast('Kode warna ' + hex + ' disalin');
            }
          );
        } else {
          copyTextFallback(hex);
          showToast('Kode warna ' + hex + ' disalin');
        }
      });
    });
  }

  const NEON_BOX_THEMES = {
    linen: { label: 'Akrilik Linen (#FCFAF6)', tone: 'light' },
    sand: { label: 'Akrilik Beige (#D9C9B3)', tone: 'light' },
    forest: { label: 'Akrilik Olive (#4A5A3F)', tone: 'dark' },
    earth: { label: 'Akrilik Earth (#8B6F56)', tone: 'dark' },
    dark: { label: 'Akrilik Gelap (#211B28)', tone: 'dark' }
  };

  const NEON_PRESETS = {
    hero: { y: -22, x: 10 },
    front: { y: 0, x: 0 },
    side: { y: -76, x: 6 },
    back: { y: 180, x: 8 }
  };

  function initNeonBox3D() {
    const viewport = document.getElementById('dauneNeonViewport');
    const interactive = document.getElementById('dauneNeonInteractive');
    const rig = document.getElementById('dauneNeonRig');
    const logoImg = document.getElementById('dauneNeonLogoImg');
    const angleEl = document.getElementById('dauneNeonAngle');
    const captionEl = document.getElementById('dauneNeonCaption');
    const contrastEl = document.getElementById('dauneNeonContrast');
    const lightBtn = document.getElementById('dauneNeonLightBtn');
    const gridBtn = document.getElementById('dauneNeonGridBtn');
    const spinBtn = document.getElementById('dauneNeonSpinBtn');
    const logoTabs = Array.from(document.querySelectorAll('[data-nb-logo]'));
    const boxButtons = Array.from(document.querySelectorAll('[data-nb-box]'));
    const presetButtons = Array.from(document.querySelectorAll('[data-nb-preset]'));

    if (!viewport || !interactive || !rig || !logoImg) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentLogo = 'olive';
    let currentBox = 'linen';
    let isNight = true;
    let showGrid = false;
    let autoSpin = false;

    let curY = NEON_PRESETS.hero.y;
    let curX = NEON_PRESETS.hero.x;
    let targetY = curY;
    let targetX = curX;
    let rafId = null;

    let dragging = false;
    let activePointerId = null;
    let lastX = 0;
    let lastY = 0;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function normalizeAngle(deg) {
      let a = ((deg + 180) % 360 + 360) % 360 - 180;
      if (a === -180) a = 180;
      return Math.round(a);
    }

    function applyTransform() {
      rig.style.transform =
        'rotateX(' + curX.toFixed(2) + 'deg) rotateY(' + curY.toFixed(2) + 'deg)';
      if (angleEl) {
        angleEl.textContent =
          'Y: ' + normalizeAngle(curY) + '° · X: ' + Math.round(curX) + '°';
      }
    }

    function tick() {
      rafId = null;
      if (autoSpin && !dragging && !prefersReduced) {
        targetY += 0.35;
      }

      if (prefersReduced) {
        curY = targetY;
        curX = targetX;
      } else {
        curY += (targetY - curY) * 0.14;
        curX += (targetX - curX) * 0.14;
      }

      applyTransform();

      const stillMoving =
        Math.abs(targetY - curY) > 0.04 || Math.abs(targetX - curX) > 0.04;
      if (stillMoving || (autoSpin && !dragging && !prefersReduced)) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function ensureLoop() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function setPresetActive(key) {
      presetButtons.forEach((btn) => {
        const active = key !== null && btn.getAttribute('data-nb-preset') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    function setAutoSpin(enabled) {
      autoSpin = enabled && !prefersReduced;
      if (spinBtn) {
        spinBtn.classList.toggle('is-active', autoSpin);
        spinBtn.setAttribute('aria-pressed', String(autoSpin));
      }
      if (autoSpin) {
        setPresetActive(null);
        ensureLoop();
      }
    }

    function updateVisuals() {
      const logoSpec = LOGO_VARIANTS[currentLogo] || LOGO_VARIANTS.olive;
      const boxSpec = NEON_BOX_THEMES[currentBox] || NEON_BOX_THEMES.linen;

      logoImg.src = logoSpec.src;
      logoImg.alt = 'Logo Daune Eco Print varian ' + currentLogo + ' pada Neon Box 3D';

      viewport.setAttribute('data-box', currentBox);
      viewport.setAttribute('data-logo-mode', currentLogo === 'white' ? 'white' : 'dark');
      viewport.setAttribute('data-lighting', isNight ? 'night' : 'day');
      viewport.setAttribute('data-show-grid', String(showGrid));

      if (captionEl) {
        const shortLogo = logoSpec.caption.split(' · ')[0];
        captionEl.textContent = shortLogo + ' · ' + boxSpec.label + ' · Proporsi 6.77x × 4x';
      }

      if (contrastEl) {
        const isRecommended =
          (currentLogo === 'white' && boxSpec.tone === 'dark') ||
          (currentLogo !== 'white' && boxSpec.tone === 'light');
        contrastEl.classList.toggle('is-ok', isRecommended);
        contrastEl.classList.toggle('is-warn', !isRecommended);
        contrastEl.innerHTML = isRecommended
          ? '<span aria-hidden="true">✓</span> Kontras Direkomendasikan'
          : '<span aria-hidden="true">!</span> Gunakan Varian Reverse / Akrilik Terang';
      }
    }

    function selectLogo(variantKey, focusTab) {
      if (!LOGO_VARIANTS[variantKey]) return;
      currentLogo = variantKey;
      logoTabs.forEach((tab) => {
        const active = tab.getAttribute('data-nb-logo') === variantKey;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
        if (active && focusTab) tab.focus();
      });
      updateVisuals();
    }

    logoTabs.forEach((tab, index) => {
      tab.setAttribute('tabindex', tab.classList.contains('is-active') ? '0' : '-1');

      tab.addEventListener('click', () => {
        selectLogo(tab.getAttribute('data-nb-logo'), false);
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = -1;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % logoTabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + logoTabs.length) % logoTabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = logoTabs.length - 1;

        if (nextIndex !== -1) {
          event.preventDefault();
          selectLogo(logoTabs[nextIndex].getAttribute('data-nb-logo'), true);
        }
      });
    });

    boxButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const boxKey = btn.getAttribute('data-nb-box');
        if (!boxKey || !NEON_BOX_THEMES[boxKey]) return;
        currentBox = boxKey;
        boxButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateVisuals();
      });
    });

    function goToPreset(key) {
      const preset = NEON_PRESETS[key];
      if (!preset) return;
      setAutoSpin(false);
      const currentNorm = normalizeAngle(targetY);
      let delta = preset.y - currentNorm;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      targetY += delta;
      targetX = preset.x;
      setPresetActive(key);
      ensureLoop();
    }

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        goToPreset(btn.getAttribute('data-nb-preset'));
      });
    });

    if (lightBtn) {
      lightBtn.addEventListener('click', () => {
        isNight = !isNight;
        lightBtn.classList.toggle('is-active', isNight);
        lightBtn.setAttribute('aria-pressed', String(isNight));
        lightBtn.innerHTML = isNight
          ? '<span aria-hidden="true">☀</span><span>Lampu Nyala</span>'
          : '<span aria-hidden="true">◐</span><span>Mode Siang</span>';
        updateVisuals();
      });
    }

    if (gridBtn) {
      gridBtn.addEventListener('click', () => {
        showGrid = !showGrid;
        gridBtn.classList.toggle('is-active', showGrid);
        gridBtn.setAttribute('aria-pressed', String(showGrid));
        updateVisuals();
      });
    }

    if (spinBtn) {
      if (prefersReduced) {
        spinBtn.disabled = true;
        spinBtn.title = 'Dinonaktifkan saat preferensi reduced motion aktif';
      }
      spinBtn.addEventListener('click', () => {
        setAutoSpin(!autoSpin);
      });
    }

    interactive.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      dragging = true;
      activePointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      setAutoSpin(false);
      setPresetActive(null);
      interactive.classList.add('is-dragging');
      if (typeof interactive.setPointerCapture === 'function') {
        interactive.setPointerCapture(event.pointerId);
      }
    });

    interactive.addEventListener('pointermove', (event) => {
      if (!dragging || event.pointerId !== activePointerId) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      targetY += dx * 0.48;
      targetX = clamp(targetX - dy * 0.36, -62, 62);
      ensureLoop();
    });

    function endDrag(event) {
      if (!dragging || (activePointerId !== null && event.pointerId !== activePointerId)) return;
      dragging = false;
      activePointerId = null;
      interactive.classList.remove('is-dragging');
    }

    interactive.addEventListener('pointerup', endDrag);
    interactive.addEventListener('pointercancel', endDrag);

    interactive.addEventListener('keydown', (event) => {
      let handled = true;
      if (event.key === 'ArrowRight') {
        targetY += 14;
      } else if (event.key === 'ArrowLeft') {
        targetY -= 14;
      } else if (event.key === 'ArrowUp') {
        targetX = clamp(targetX + 10, -62, 62);
      } else if (event.key === 'ArrowDown') {
        targetX = clamp(targetX - 10, -62, 62);
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        goToPreset('hero');
        return;
      } else {
        handled = false;
      }

      if (handled) {
        event.preventDefault();
        setAutoSpin(false);
        if (event.key !== 'r' && event.key !== 'R') setPresetActive(null);
        ensureLoop();
      }
    });

    updateVisuals();
    applyTransform();
  }

  document.addEventListener('DOMContentLoaded', () => {
    resolveFileProtocolLinks();
    initScrollReveal();
    initLogoStage();
    initNeonBox3D();
    initToastAndCopy();
  });
})();
