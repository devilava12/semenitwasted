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

  document.addEventListener('DOMContentLoaded', () => {
    resolveFileProtocolLinks();
    initScrollReveal();
    initLogoStage();
    initToastAndCopy();
  });
})();
