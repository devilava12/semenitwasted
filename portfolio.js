/**
 * SEMENITWASTED — Portfolio Engine (portfolio.js)
 * Data-Driven Bento Grid Rendering and Category Filtering
 * Adheres strictly to porfolio_page_spec.md
 */

// --- 27. PORTFOLIO DATA MODEL (Personal Projects) ---
// Tailored to user's guidance:
// "saat ini saya hanya berencana untuk menambahkan personal project saja
// (semua akan saya masukkan dalam bentuk desain web tapi isinya antara desain karakter, icon dan konsep web design)"
const portfolioData = [
  {
    id: "roche-ayocekhpv",
    title: "Roche #AyoCekHPV",
    category: "Web",
    categoryLabel: "Website Design",
    description: "Desain Figma untuk situs #AyoCekHPV, dikerjakan bersama KelolaWeb.com.",
    span: "col-span-6",
    tags: ["Figma", "Website", "KelolaWeb.com"],
    urlText: "semenitwasted.com/portfolio/roche",
    previewType: "roche-case-study",
    featured: false,
    href: "/portfolio/roche/",
    ctaText: "Baca studi kasus"
  },
  {
    id: "selenia-character-experiment",
    title: "Selenia — Character Design Experiment",
    category: "Web",
    categories: ["Web", "Illustration", "Experiment"],
    categoryLabel: "Character · Web Design · Experiments",
    description: "Eksplorasi visual perancangan karakter Selenia dari sketsa kertas, digitalisasi vektor, studi warna, pencahayaan, tekstur, hingga karya render final.",
    span: "col-span-6",
    tags: ["Web Design", "Character", "Experiments", "Illustrator"],
    urlText: "semenitwasted.com/portfolio/eksperimen-1",
    previewType: "selenia-experiment-preview",
    featured: false,
    href: "/portfolio/eksperimen%201/",
    ctaText: "Buka eksperimen"
  },
  {
    id: "artificial-intelligence-icons",
    title: "Artificial Intelligence Icon System",
    category: "Icons",
    categories: ["Icons", "Web"],
    categoryLabel: "Icon Design",
    description: "Sistem ikon vektor bertema AI dengan 50 konsep unik dalam 2 varian gaya (Line & Glyph) di atas grid presisi 76×76 px.",
    span: "col-span-6",
    tags: ["Icon", "Icons", "Vector Art", "AI Icons", "76px Grid"],
    urlText: "semenitwasted.com/portfolio/ai-icons",
    previewType: "ai-icon-grid",
    featured: false,
    href: "/portfolio/artificial%20intelegent%20icon/",
    ctaText: "Jelajahi icon set"
  },
  {
    id: "daune-eco-print",
    title: "Daune Eco Print — Brand Identity",
    category: "Branding",
    categories: ["Branding", "Web"],
    categoryLabel: "Brand Identity · Logo Guideline",
    description: "Perancangan logo botani dan panduan identitas visual untuk brand tekstil eco print Daune di Bali, lengkap dengan palet warna, safe zone, dan simulasi aplikasi.",
    span: "col-span-6",
    tags: ["Branding", "Logo Guideline", "Eco Print", "Typography"],
    urlText: "semenitwasted.com/portfolio/daune",
    previewType: "daune-brand-guide",
    featured: false,
    href: "/portfolio/daune/",
    ctaText: "Buka panduan brand"
  },
  {
    id: "mr-jerem-transport",
    title: "Mr. Jerem Transport — Brand Identity",
    category: "Branding",
    categories: ["Branding", "Web"],
    categoryLabel: "Brand Identity · Logo Guideline",
    description: "Perancangan logo emblem monoline dan panduan identitas visual tahun 2019–2020 untuk layanan transportasi wisata privat Mr. Jerem Transport di Ubud, Bali.",
    span: "col-span-6",
    tags: ["Branding", "Logo Guideline", "Bali Transport", "Emblem"],
    urlText: "semenitwasted.com/portfolio/mr-jerem-transport",
    previewType: "mr-jerem-brand-guide",
    featured: false,
    href: "/portfolio/mr-jerem-transport/",
    ctaText: "Buka panduan brand"
  },
  {
    id: "web-tactile-studio",
    title: "Tactile Neumorphic Web Studio",
    category: "Web",
    categoryLabel: "Web Design",
    description: "Personal web interface exploration focusing on soft tactile surfaces, subtle depth, and editorial typography.",
    span: "col-span-6",
    tags: ["Personal Project", "Web UI", "Soft Neumorphism"],
    urlText: "semenitwasted.com/lab/tactile",
    previewType: "web-layout-1",
    featured: false,
    ctaText: "View Concept →"
  },
  {
    id: "icon-system-vector",
    title: "Minimal Icon System",
    category: "Icons",
    categoryLabel: "Icon Design",
    description: "Structured vector icon set designed with 24px pixel grids, smooth curves, and microstock optimization.",
    span: "col-span-4",
    tags: ["Icon Grid", "Vector Art"],
    urlText: "icons.semenitwasted.com",
    previewType: "icon-grid",
    featured: false,
    ctaText: "Explore Icons →"
  },
  {
    id: "character-avatar-universe",
    title: "Character Design & Avatar",
    category: "Illustration",
    categoryLabel: "Character",
    description: "Original character universe and signature personal brand avatar in playful expressive vector illustrations.",
    span: "col-span-4",
    tags: ["Character Art", "Mascot"],
    urlText: "art.semenitwasted.com/avatar",
    previewType: "character-avatar",
    featured: false,
    ctaText: "View Artwork →"
  },
  {
    id: "branding-visual-identity",
    title: "Personal Brand Identity",
    category: "Branding",
    categoryLabel: "Branding",
    description: "Visual identity guidelines, pastel color palette harmony, and minimalist vector typography system.",
    span: "col-span-4",
    tags: ["Brand Guide", "Typography", "Palette"],
    urlText: "identity.semenitwasted.com",
    previewType: "branding-swatch",
    featured: false,
    ctaText: "View Identity →"
  },
  {
    id: "featured-character-web-fusion",
    title: "Character Meets Web UI",
    category: "Web",
    categoryLabel: "Featured Personal Work",
    description: "A flagship personal exploration fusing expressive character illustration with an interactive modular web canvas. Built to feel tactile, lively, and quietly premium.",
    span: "col-span-6",
    tags: ["Featured", "Character + Web UI", "Interactive Canvas"],
    urlText: "showcase.semenitwasted.com/fusion",
    previewType: "featured-character",
    featured: false,
    ctaText: "Explore Showcase →"
  },
  {
    id: "experiments-ui-playground",
    title: "Playful UI Experiments",
    category: "Experiment",
    categoryLabel: "Experiments",
    description: "Interactive micro-animation sandbox, tactile button physics, and custom state switchers.",
    span: "col-span-6",
    tags: ["UI Labs", "Micro-Interactions", "Prototype"],
    urlText: "labs.semenitwasted.com/physics",
    previewType: "experiment-controls",
    featured: false,
    ctaText: "Play Demo →"
  },
  {
    id: "personal-creative-archive",
    title: "Creative Sketchbook & Archive",
    category: "Personal",
    categoryLabel: "Personal",
    description: "Work-in-progress vector doodles, conceptual draft cards, and creative ideas.",
    span: "col-span-6",
    tags: ["Drafts", "Vector Notes"],
    urlText: "archive.semenitwasted.com",
    previewType: "sketchbook-preview",
    featured: false,
    ctaText: "Open Archive →"
  },
  {
    id: "vector-soundscapes",
    title: "Audio-Visual Sandbox",
    category: "Experiment",
    categoryLabel: "Experiment",
    description: "Conceptual ambient player card blending pastel vector graphics with tactile sound toggles.",
    span: "col-span-6",
    tags: ["Ambient", "Sound & Vector"],
    urlText: "sound.semenitwasted.com",
    previewType: "audio-visual-preview",
    featured: false,
    ctaText: "Listen →"
  }
];

// --- PREVIEW GENERATORS (Render Web Design Mockup Frames) ---
function renderPreviewHTML(item) {
  const browserBar = `
    <div class="browser-top-bar" aria-hidden="true">
      <span class="browser-dot dot-red"></span>
      <span class="browser-dot dot-yellow"></span>
      <span class="browser-dot dot-green"></span>
      <span class="browser-address">${item.urlText || 'semenitwasted.com'}</span>
    </div>
  `;

  let innerContent = '';

  switch (item.previewType) {
    case 'daune-brand-guide':
      innerContent = `
        <div class="preview-content preview-content--daune">
          <img src="portfolio/daune/assets/daune-logo-olive.webp" alt="Logo Daune Eco Print berwarna Olive Green" class="daune-preview-logo" loading="lazy" decoding="async" width="1024" height="429">
          <div class="daune-preview-dots" aria-label="Palet warna resmi Daune">
            <span class="daune-preview-dot daune-preview-dot--forest" title="#4A5A3F Olive Green"></span>
            <span class="daune-preview-dot daune-preview-dot--sage" title="#8BA97B Sage"></span>
            <span class="daune-preview-dot daune-preview-dot--earth" title="#8B6F56 Earth Brown"></span>
            <span class="daune-preview-dot daune-preview-dot--sand" title="#D9C9B3 Beige"></span>
          </div>
        </div>
      `;
      break;

    case 'mr-jerem-brand-guide':
      innerContent = `
        <div class="preview-content preview-content--jerem">
          <img src="portfolio/mr-jerem-transport/assets/mr-jerem-logo-sunset.webp" alt="Logo Mr. Jerem Transport varian Sunset Utama" class="jerem-preview-logo" loading="lazy" decoding="async" width="640" height="640">
          <div class="jerem-preview-dots" aria-label="Palet warna resmi Mr. Jerem Transport">
            <span class="jerem-preview-dot jerem-preview-dot--sunset" title="#F36B21 Bali Sunset Orange"></span>
            <span class="jerem-preview-dot jerem-preview-dot--gold" title="#FFB31B Tropical Gold"></span>
            <span class="jerem-preview-dot jerem-preview-dot--indigo" title="#362864 Deep Bali Indigo"></span>
            <span class="jerem-preview-dot jerem-preview-dot--charcoal" title="#141416 Charcoal Ink"></span>
          </div>
        </div>
      `;
      break;

    case 'roche-case-study':
      innerContent = `
        <div class="preview-content preview-content--roche">
          <img src="portfolio/roche/%23AyocekHPV.webp" alt="Tampilan desain landing page #AyoCekHPV untuk Roche" class="roche-preview-image" loading="lazy" decoding="async" width="2880" height="3504">
        </div>
      `;
      break;

    case 'selenia-experiment-preview':
      innerContent = `
        <div class="preview-content preview-content--selenia">
          <img src="portfolio/eksperimen 1/assets/frame14-overview.png" alt="Tampilan eksplorasi desain karakter Selenia" class="selenia-preview-image" loading="lazy" decoding="async" width="1440" height="2845">
        </div>
      `;
      break;

    case 'character-avatar':
      innerContent = `
        <div class="preview-content">
          <img src="assets/card-center.png" alt="Character Avatar Design" class="preview-artwork-img" loading="lazy">
        </div>
      `;
      break;

    case 'featured-character':
      innerContent = `
        <div class="preview-content">
          <div class="featured-preview-layout">
            <div class="featured-art-side">
              <img src="assets/avatar-illustration.png" alt="Featured Character Artwork" loading="lazy">
            </div>
            <div class="featured-details-side">
              <span class="featured-stat-badge">✦ Interactive Stage Canvas</span>
              <p class="featured-preview-copy">
                Merging 2D vector character assets with real-time responsive CSS grid cards and tactile hover states.
              </p>
              <div class="featured-preview-tags">
                <span class="card-tag card-tag--light">Live Preview</span>
                <span class="card-tag">Figma to Code</span>
              </div>
            </div>
          </div>
        </div>
      `;
      break;

    case 'ai-icon-grid':
      innerContent = `
        <div class="preview-content preview-content--ai-icons">
          <div class="preview-ai-icon-grid" aria-label="AI Icon Grid Preview">
            <div class="mini-ai-box" title="Brain Icon (Line)">
              <img src="portfolio/artificial%20intelegent%20icon/Brain%20icon,%20line%20icon%20style.svg" alt="Brain Icon" width="28" height="28">
            </div>
            <div class="mini-ai-box" title="AI Core Icon (Glyph)">
              <img src="portfolio/artificial%20intelegent%20icon/AI%20icon,%20glyph%20icon%20style.svg" alt="AI Icon" width="28" height="28">
            </div>
            <div class="mini-ai-box" title="Chip Icon (Line)">
              <img src="portfolio/artificial%20intelegent%20icon/Chip%20icon,%20line%20icon%20style.svg" alt="Chip Icon" width="28" height="28">
            </div>
            <div class="mini-ai-box" title="Robot Icon (Glyph)">
              <img src="portfolio/artificial%20intelegent%20icon/Robot%20icon,%20glyph%20icon%20style.svg" alt="Robot Icon" width="28" height="28">
            </div>
            <div class="mini-ai-box" title="Database Icon (Line)">
              <img src="portfolio/artificial%20intelegent%20icon/Database%20icon,%20line%20icon%20style.svg" alt="Database Icon" width="28" height="28">
            </div>
            <div class="mini-ai-box" title="Shield Icon (Glyph)">
              <img src="portfolio/artificial%20intelegent%20icon/Shield%20icon,%20glyph%20icon%20style.svg" alt="Shield Icon" width="28" height="28">
            </div>
          </div>
        </div>
      `;
      break;

    case 'icon-grid':
      innerContent = `
        <div class="preview-content">
          <div class="preview-icon-grid" aria-label="Icon grid showcase">
            <div class="mini-icon-box" title="Adobe Stock Vector">
              <img src="assets/adobe-stock.svg" alt="Adobe Stock" width="22" height="22">
            </div>
            <div class="mini-icon-box" title="Flaticon Icon System">
              <img src="assets/flaticon.svg" alt="Flaticon" width="22" height="22">
            </div>
            <div class="mini-icon-box" title="Noun Project">
              <img src="assets/noun-project.svg" alt="Noun Project" width="22" height="22">
            </div>
            <div class="mini-icon-box" title="Brand Center Mark">
              <img src="assets/logo-center.svg" alt="Logo Mark" width="22" height="22">
            </div>
            <div class="mini-icon-box" title="Canva Resource">
              <img src="assets/canva.svg" alt="Canva" width="22" height="22">
            </div>
            <div class="mini-icon-box" title="Instagram Creative">
              <img src="assets/instagram.svg" alt="Instagram" width="22" height="22">
            </div>
          </div>
        </div>
      `;
      break;

    case 'branding-swatch':
      innerContent = `
        <div class="preview-content preview-content--swatches">
          <div class="preview-swatch-row">
            <div class="preview-swatch preview-swatch--dark" title="#211B28 Core Dark"></div>
            <div class="preview-swatch preview-swatch--shadow" title="#450D50 Shadow Core"></div>
            <div class="preview-swatch preview-swatch--border" title="#E4DCE9 Border Neutral"></div>
            <div class="preview-swatch preview-swatch--light" title="#F0EDF4 Canvas Light"></div>
          </div>
          <div class="preview-caption">
            Rubik Typography · 8px Spacing Matrix
          </div>
        </div>
      `;
      break;

    case 'experiment-controls':
      innerContent = `
        <div class="preview-content">
          <div class="preview-controls">
            <div class="preview-switch-row">
              <span class="preview-control-label">Tactile Switch</span>
              <div class="preview-switch" aria-hidden="true">
                <div class="preview-switch-thumb"></div>
              </div>
            </div>
            <div class="preview-progress" aria-hidden="true">
              <div class="preview-progress-value"></div>
            </div>
          </div>
        </div>
      `;
      break;

    case 'audio-visual-preview':
      innerContent = `
        <div class="preview-content">
          <div class="preview-audio-bars" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
      `;
      break;

    default: // web-layout-1 or generic
      innerContent = `
        <div class="preview-content">
          <div class="preview-web-layout">
            <div class="preview-web-title"></div>
            <div class="preview-web-line preview-web-line--long"></div>
            <div class="preview-web-line preview-web-line--medium"></div>
            <div class="preview-web-actions">
              <div></div><div></div>
            </div>
          </div>
        </div>
      `;
      break;
  }

  return `
    <div class="card-preview-frame card-preview-frame--${item.previewType}">
      ${browserBar}
      ${innerContent}
    </div>
  `;
}

// --- RESOLVE CLEAN URLS (Supports Cloudflare Pages, local server & file://) ---
function resolvePortfolioHref(href) {
  if (!href) return '';
  if (window.location.protocol === 'file:' && href.startsWith('/')) {
    const relative = href.replace(/^\//, '');
    if (relative.endsWith('/')) return `${relative}index.html`;
    return relative.includes('.') ? relative : `${relative}.html`;
  }
  return href;
}

// --- CONCEPT PREVIEW MODAL (Zero Dead Ends for In-Progress Concepts) ---
let activeModalTrigger = null;

function ensureConceptModal() {
  let backdrop = document.getElementById('portfolioConceptModal');
  if (backdrop) return backdrop;

  backdrop = document.createElement('div');
  backdrop.id = 'portfolioConceptModal';
  backdrop.className = 'portfolio-modal-backdrop';
  backdrop.hidden = true;
  backdrop.innerHTML = `
    <div class="portfolio-modal" role="dialog" aria-modal="true" aria-labelledby="portfolioModalTitle" tabindex="-1">
      <div class="portfolio-modal-header">
        <div class="portfolio-modal-badges">
          <span class="card-category-label" id="portfolioModalCategory"></span>
          <span class="portfolio-modal-status">Konsep · Segera Hadir</span>
        </div>
        <button type="button" class="portfolio-modal-close" aria-label="Tutup pratinjau konsep">✕</button>
      </div>
      <div class="portfolio-modal-preview" id="portfolioModalPreview"></div>
      <div class="portfolio-modal-body">
        <h2 class="portfolio-modal-title" id="portfolioModalTitle"></h2>
        <p class="portfolio-modal-desc" id="portfolioModalDesc"></p>
        <div class="card-tags" id="portfolioModalTags"></div>
        <p class="portfolio-modal-note">
          Halaman studi kasus lengkap untuk konsep ini sedang disiapkan. Kamu tetap bisa melihat pratinjau ringkasnya di sini atau menghubungi saya jika ingin berdiskusi tentang eksplorasi ini.
        </p>
      </div>
      <div class="portfolio-modal-actions">
        <button type="button" class="btn-secondary portfolio-modal-dismiss">Tutup</button>
        <a href="/contact" class="btn-primary portfolio-modal-contact">Diskusikan Ide Ini →</a>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeModal = () => {
    backdrop.classList.remove('is-open');
    document.body.classList.remove('portfolio-modal-open');
    backdrop.hidden = true;
    if (activeModalTrigger && typeof activeModalTrigger.focus === 'function') {
      activeModalTrigger.focus();
      activeModalTrigger = null;
    }
  };

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeModal();
  });

  backdrop.querySelector('.portfolio-modal-close').addEventListener('click', closeModal);
  backdrop.querySelector('.portfolio-modal-dismiss').addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !backdrop.hidden) {
      closeModal();
    }
  });

  return backdrop;
}

function openConceptModal(item, triggerEl) {
  const backdrop = ensureConceptModal();
  activeModalTrigger = triggerEl || document.activeElement;

  backdrop.querySelector('#portfolioModalCategory').textContent = item.categoryLabel || item.category;
  backdrop.querySelector('#portfolioModalTitle').textContent = item.title;
  backdrop.querySelector('#portfolioModalDesc').textContent = item.description;
  backdrop.querySelector('#portfolioModalPreview').innerHTML = renderPreviewHTML(item);
  backdrop.querySelector('#portfolioModalTags').innerHTML = item.tags
    .map(t => `<span class="card-tag">${t}</span>`)
    .join('');

  const contactLink = backdrop.querySelector('.portfolio-modal-contact');
  contactLink.setAttribute('href', resolvePortfolioHref('/contact'));

  backdrop.hidden = false;
  document.body.classList.add('portfolio-modal-open');
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    backdrop.querySelector('.portfolio-modal-close').focus();
  });
}

// --- RENDER BENTO GRID CARDS ---
function renderBentoGrid(items) {
  const gridContainer = document.getElementById('portfolioGrid');
  if (!gridContainer) return;

  gridContainer.innerHTML = '';

  items.forEach(item => {
    const cardEl = document.createElement('article');
    const isFeatured = item.featured ? 'card-featured' : '';
    const hasHref = Boolean(item.href);
    const resolvedHref = resolvePortfolioHref(item.href);
    const stateClass = hasHref ? 'bento-card--clickable' : 'bento-card--clickable bento-card--concept';
    cardEl.className = `bento-card ${item.span} ${isFeatured} ${stateClass}`.trim();
    cardEl.setAttribute('data-category', item.category);

    const tagsHtml = item.tags.map(t => `<span class="card-tag">${t}</span>`).join('');

    const cleanCtaText = (item.ctaText || (hasHref ? 'View Project' : 'Lihat Konsep')).replace(/\s*→\s*$/, '');
    const actionHtml = hasHref
      ? `<a class="card-case-link card-stretched-link" href="${resolvedHref}">${cleanCtaText} <span aria-hidden="true">→</span></a>`
      : `<button type="button" class="card-case-link card-case-link--concept card-stretched-link" data-concept-id="${item.id}">${cleanCtaText} <span aria-hidden="true">→</span></button>`;

    const ctaIconHtml = `<span class="card-cta-icon" aria-hidden="true">→</span>`;

    cardEl.innerHTML = `
      <div class="card-top-meta">
        <span class="card-category-label">${item.categoryLabel}</span>
        ${ctaIconHtml}
      </div>
      
      ${renderPreviewHTML(item)}

      <div class="card-content-wrap">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-description">${item.description}</p>
        <div class="card-tags">
          ${tagsHtml}
        </div>
        ${actionHtml}
      </div>
    `;

    if (!hasHref) {
      const conceptBtn = cardEl.querySelector('[data-concept-id]');
      if (conceptBtn) {
        conceptBtn.addEventListener('click', () => openConceptModal(item, conceptBtn));
      }
    }

    gridContainer.appendChild(cardEl);
  });
}

// --- INITIALIZE PAGE ---
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial Render of all cards
  renderBentoGrid(portfolioData);

  // 2. Category Filter Handler
  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      const selectedCategory = pill.getAttribute('data-filter');

      if (selectedCategory === 'all') {
        renderBentoGrid(portfolioData);
      } else {
        const target = selectedCategory.toLowerCase();
        const filtered = portfolioData.filter(item => {
          const cat = (item.category || '').toLowerCase();
          const cats = Array.isArray(item.categories) ? item.categories.map(c => c.toLowerCase()) : [];
          return cat === target || cats.includes(target);
        });
        renderBentoGrid(filtered);
      }
    });
  });

});
