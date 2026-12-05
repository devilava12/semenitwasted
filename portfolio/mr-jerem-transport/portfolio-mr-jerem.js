/**
 * SEMENITWASTED — Mr. Jerem Transport Brand Guideline Interactions
 * Vanilla JS · Zero Dependencies · Cloudflare Pages & file:// Compatible
 */

(function () {
  'use strict';

  const LOGO_VARIANTS = {
    sunset: {
      src: 'assets/mr-jerem-logo-sunset.webp',
      alt: 'Pratinjau interaktif logo Mr. Jerem Transport varian Sunset Utama',
      caption: 'Sunset Utama (#F36B21 → #FFB31B → #FFD90A) · 640 × 640 px WebP',
      recommendedBgs: ['sand', 'cream', 'indigo', 'dark'],
      warnText: 'Gunakan Latar Kontras'
    },
    twilight: {
      src: 'assets/mr-jerem-logo-twilight.webp',
      alt: 'Pratinjau interaktif logo Mr. Jerem Transport varian Twilight Dusk',
      caption: 'Twilight Dusk (#E76C2A → #56315A → #362864) · 640 × 640 px WebP',
      recommendedBgs: ['sand', 'cream', 'dark'],
      warnText: 'Gunakan Sunset Utama / Latar Terang pada Bidang Indigo'
    },
    'black-badge': {
      src: 'assets/mr-jerem-logo-black-badge.webp',
      alt: 'Pratinjau interaktif logo Mr. Jerem Transport varian Solid Black Badge',
      caption: 'Solid Black Badge (#141416) · 640 × 640 px WebP',
      recommendedBgs: ['sand', 'cream'],
      warnText: 'Gunakan Varian Sunset / Latar Terang'
    },
    'line-black': {
      src: 'assets/mr-jerem-logo-line-black.webp',
      alt: 'Pratinjau interaktif logo Mr. Jerem Transport varian Monochrome Line Art',
      caption: 'Monochrome Line Art (Garis Hitam Transparan) · 640 × 640 px WebP',
      recommendedBgs: ['sand', 'cream'],
      warnText: 'Khusus Permukaan Terang (Stempel / Nota / Sablon)'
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
    const stage = document.getElementById('jeremLogoStage');
    const img = document.getElementById('jeremStageImg');
    const caption = document.getElementById('jeremStageCaption');
    const contrastBadge = document.getElementById('jeremContrastStatus');
    const variantTabs = Array.from(document.querySelectorAll('[data-logo-variant]'));
    const bgButtons = Array.from(document.querySelectorAll('[data-stage-bg]'));

    if (!stage || !img || !variantTabs.length || !bgButtons.length) return;

    let currentVariant = 'sunset';
    let currentBg = 'sand';

    function updateStage() {
      const spec = LOGO_VARIANTS[currentVariant] || LOGO_VARIANTS.sunset;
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
          : '<span aria-hidden="true">!</span> ' + spec.warnText;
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
    const toast = document.getElementById('jeremToast');
    const toastMsg = document.getElementById('jeremToastMessage');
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

  const LIGHTBOX_THEMES = {
    sand: { label: 'Akrilik Warm Sand (#FFF9F2)', tone: 'light' },
    cream: { label: 'Akrilik Tropical Cream (#F5E6D3)', tone: 'light' },
    indigo: { label: 'Akrilik Bali Indigo (#1D2240)', tone: 'dark' },
    dark: { label: 'Akrilik Charcoal (#141218)', tone: 'dark' }
  };

  const LIGHTBOX_PRESETS = {
    hero: { y: -22, x: 10 },
    front: { y: 0, x: 0 },
    side: { y: -76, x: 6 },
    back: { y: 180, x: 8 }
  };

  function initSignage3D() {
    const viewport = document.getElementById('jeremNeonViewport');
    const interactive = document.getElementById('jeremNeonInteractive');
    const rig = document.getElementById('jeremNeonRig');
    const logoImg = document.getElementById('jeremNeonLogoImg');
    const angleEl = document.getElementById('jeremNeonAngle');
    const captionEl = document.getElementById('jeremNeonCaption');
    const contrastEl = document.getElementById('jeremNeonContrast');
    const lightBtn = document.getElementById('jeremNeonLightBtn');
    const gridBtn = document.getElementById('jeremNeonGridBtn');
    const spinBtn = document.getElementById('jeremNeonSpinBtn');
    const logoTabs = Array.from(document.querySelectorAll('[data-nb-logo]'));
    const boxButtons = Array.from(document.querySelectorAll('[data-nb-box]'));
    const presetButtons = Array.from(document.querySelectorAll('[data-nb-preset]'));

    if (!viewport || !interactive || !rig || !logoImg) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentLogo = 'sunset';
    let currentBox = 'sand';
    let isNight = true;
    let showGrid = false;
    let autoSpin = false;

    let curY = LIGHTBOX_PRESETS.hero.y;
    let curX = LIGHTBOX_PRESETS.hero.x;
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
      const logoSpec = LOGO_VARIANTS[currentLogo] || LOGO_VARIANTS.sunset;
      const boxSpec = LIGHTBOX_THEMES[currentBox] || LIGHTBOX_THEMES.sand;

      logoImg.src = logoSpec.src;
      logoImg.alt = 'Logo Mr. Jerem Transport varian ' + currentLogo + ' pada Lightbox Signage 3D';

      viewport.setAttribute('data-box', currentBox);
      viewport.setAttribute('data-logo-mode', currentLogo === 'sunset' || currentLogo === 'twilight' ? 'luminous' : 'mono');
      viewport.setAttribute('data-lighting', isNight ? 'night' : 'day');
      viewport.setAttribute('data-show-grid', String(showGrid));

      if (captionEl) {
        const shortLogo = logoSpec.caption.split(' (')[0];
        captionEl.textContent = shortLogo + ' · ' + boxSpec.label + ' · Proporsi 3x × 3x';
      }

      if (contrastEl) {
        const isRecommended = logoSpec.recommendedBgs.includes(currentBox);
        contrastEl.classList.toggle('is-ok', isRecommended);
        contrastEl.classList.toggle('is-warn', !isRecommended);
        contrastEl.innerHTML = isRecommended
          ? '<span aria-hidden="true">✓</span> Kontras Direkomendasikan'
          : '<span aria-hidden="true">!</span> ' + logoSpec.warnText;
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
        if (!boxKey || !LIGHTBOX_THEMES[boxKey]) return;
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
      const preset = LIGHTBOX_PRESETS[key];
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
    initSignage3D();
    initToastAndCopy();
  });
})();
