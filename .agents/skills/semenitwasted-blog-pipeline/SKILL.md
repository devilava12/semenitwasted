---
name: semenitwasted-blog-pipeline
description: >-
  Orchestrate the 4-agent Blueprint -> Write (+ ELI5 + SVG Diagrams / Paper Cut Art) ->
  Fact & SEO Audit (Stage 3A) -> Indonesian Language Edit (Stage 3B) pipeline for researching,
  writing, illustrating, auditing, and publishing blog articles on semenitwasted (blog/*.html +
  blog-data.js), with an optional parallel Historical Story Researcher branch in Stage 1 for
  Veritasium-style foundational history articles. Splits technical SEO/fact verification from
  Indonesian humanization across separate fresh sub-agents so author confirmation bias and split
  attention never leave AI tells, idiom calques, fabricated drama, or schema drift behind.
---

# semenitwasted Multi-Agent Blog Pipeline

Produce or overhaul articles in `blog/*.html` and `blog-data.js` through four isolated agent roles (`Blueprint -> Write -> Fact & SEO Audit -> Indonesian Language Edit`) so strategy, writing, technical SEO/fact auditing, and Indonesian read-aloud humanization never compete in the same context window.

## Why Each Skill Has a Distinct Role in the Pipeline

- **`blog-article-writing` (Phase 1 & Phase 2):** Owns competitive/SERP structure, 4-pillar Information Gain, E-E-A-T, DOM layout (`blog/*.html`), `blog-data.js` schema, and the disclosed **Veritasium Narrative Mode** reference (`references/veritasium-narrative-mode.md`) for foundational *"Apa itu..."* / historical origin articles.
- **`eli5` (Integrated Clarity Lens inside Stage 2 Writer & Stage 3B Language Editor):** Owns plain-language explanation of dense mechanisms for beginner readers (`Pemula`), concrete analogies with stated limits, zero minimizers (*mudah, cukup, jelas, tentu saja*), zero em dashes (`—`), and choosing tables/diagrams when prose hides structure.
- **`paper-cut-art-director` (Visual Direction in Stage 2):** Owns inline blog visuals via two branches: (1) **Default for technical, UI/UX, frontend & product-support posts:** Inline SVG Editorial Diagrams & Extreme-Contrast *Before vs After* Annotated UI Mockups (`references/svg-annotated-diagrams.md`, Light/Dark-mode CSS tokens, readable in 2–3 seconds); (2) **Optional parallel `image-generator` branch for purely reflective essays:** 16:9 monochrome 3D Paper Cut Art WebP (`#F0EDF4`, `#211B28`, `#450D50`, `<100 KB`). Hero cover slots stay manual for **Selenia** Minecraft voxel art (`<!-- TODO: ISI HERO IMAGE -->`, action-only description without physical/clothing details).
- **`blog-curator` (Split Across Two Independent Sequential Sub-Agents in Stage 3):**
  - **Stage 3A — `Fact & SEO Auditor`:** Fresh context dedicated strictly to factual claims, citation URLs, E-E-A-T integrity, technical SEO, JSON-LD `@graph`, exact media/SVG dimensions, channel-name rules, and `blog-data.js` parity.
  - **Stage 3B — `Indonesian Language Editor`:** Fresh context spawned **after Stage 3A finishes**, dedicated strictly to read-aloud Indonesian naturalness (`naskah-id`, *uji ucap alami*, English idiom calques), cross-section sentence rhythm, edit-induced repetition checks, ELI5 minimizer removal, and EYD V / KBBI polish.

---

## Stage 1 — SERP, PAA Content Gap & Topic Cluster Blueprint (`Blueprint Strategist` Sub-Agent)

1. Run the live blog repository index extractor:
   ```powershell
   node ".agents/skills/semenitwasted-blog-pipeline/scripts/extract-blog-context.js" --index
   ```
2. Spawn a read-only **Blueprint Strategist** sub-agent (`TypeName: research`, `Role: Blog Blueprint Strategist`) passing:
   - The user's topic, source material (e.g., video/paper/optional first-person experience notes), and target audience.
   - The live `extract-blog-context.js --index` output.
   - Brief: *"Read `.agents/skills/blog-article-writing/SKILL.md` (Section 02 / Phase 1) — and `.agents/skills/blog-article-writing/references/veritasium-narrative-mode.md` if this is a foundational/historical Narrative Mode topic. First, run `search_web` on the target Indonesian primary query and related beginner/community queries (Google Indonesia SERP, People Also Ask, Reddit/Quora/forum discussions) to inspect the top 3–5 ranking Indonesian pages and real user questions. Audit `blog-data.js` for keyword cannibalization and select 2–4 real existing article slugs for contextual internal links and `.post-navigator`. Produce a compact **Phase 1 Content Blueprint**: (a) **SERP & PAA Content Gap Summary** (what top 3–5 Indonesian results already cover, real PAA/community questions uncovered, and the exact missing angle our article fills); (b) Next `id`, `slug`, `category`, `categoryLabel`, `tags`, and SEO Title/Meta Description (0 em dash, zero channel/media names in `H1`/`<title>`/meta); (c) BLUF (1–2 sentence direct answer — placed in `.post-tldr-card` when Narrative Mode is active); (d) 4 Information Gain pillars (Negative Knowledge, Empirical Benchmark, Friction Story, Decision Framework — weaving in user-supplied first-person notes if provided, never inventing personal stories); (e) Complete `H1` / `H2` / `H3` outline answering the uncovered PAA/gap naturally in prose (mapped to the 4-Act Veritasium Arc when Narrative Mode is active; 0 em dash, 0 chapter clichés like `Pendahuluan`/`Kesimpulan`/`Mengenal`/`Memahami`, practical final H2) + inline SVG diagram plan; (f) Verified primary references & internal link targets."*
3. **Optional Parallel Branch — `Historical Story Researcher` Sub-Agent (Narrative Mode ONLY):**
   - **Trigger:** Spawn **in parallel with Step 2** ONLY when writing a foundational *"Apa itu..."* / historical origin article in **Veritasium Narrative Mode** (do not spawn for standard tutorials, tool comparisons, or non-historical essays).
   - **Dispatch:** Built-in read-only `TypeName: research`, `Role: Historical Story Researcher` (no custom `define_subagent` type needed; zero added sequential latency).
   - **Brief:** *"Read `.agents/skills/blog-article-writing/references/veritasium-narrative-mode.md`. Investigate primary historical archives, oral histories (e.g., Computer History Museum, IEEE, IETF/RFCs), memoirs, contemporaneous interviews, and documented incident reports for the target topic. Deliver a verified **Narrative Dossier** covering: (1) **Human Stakes & Documented Fear** (what exact catastrophe, failure, or loss key figures feared before the solution existed, with verifiable quotes/dates/URLs — zero invented inner monologues); (2) **Dead Ends & Pushback** (real failed early approaches, institutional resistance, or skepticism); (3) **The Breakthrough Moment** (concrete technical insight and mechanism invented); (4) **Modern Echo & Unresolved Trade-Offs** (which historical compromises still affect users/developers today). Mark any unverified gap as `[PERLU RUJUKAN: ...]`."*

**Completion criterion:** Live Indonesian SERP (3–5 top pages) and PAA/community gaps are explicitly documented in the blueprint with zero cannibalization against `blog-data.js` — and, when Narrative Mode is active, a primary-source **Narrative Dossier** is delivered with zero fabricated drama. If the user asked for a blueprint/outline only, present the Stage 1 deliverables and stop for feedback. If the user asked for a full article, proceed directly to Stage 2.

---

## Stage 2 — Write + ELI5 Clarity (`Article Writer` Sub-Agent + Parallel `Art Director`)

1. Fetch the canonical HTML & JSON-LD template summary:
   ```powershell
   node ".agents/skills/semenitwasted-blog-pipeline/scripts/extract-blog-context.js" --template
   ```
2. Spawn a write-capable **Article Writer** sub-agent (`define_subagent` / `invoke_subagent`, `Role: Blog Article Writer`, `EnableWriteTools: true`) passing:
   - The Stage 1 **Content Blueprint** (plus the **Narrative Dossier** when Narrative Mode is active) and `--template` output.
   - Path to the latest reference article (e.g. `blog/ssh-adalah-cara-kerja-dan-kisah-celah-xz-utils.html`).
   - Required skills to read and apply together:
     - `.agents/skills/blog-article-writing/SKILL.md` (Phase 2 execution + Section 04 HTML/DOM & `blog-data.js` rules)
     - `.agents/skills/blog-article-writing/references/veritasium-narrative-mode.md` (**when Narrative Mode is active**: instant BLUF in `.post-tldr-card`, documented Cold Open prose, 4-Act Veritasium Arc, zero fictionalized inner monologues)
     - `.agents/skills/eli5/SKILL.md` (plain-language mechanism explanation, concrete analogies with explicit limits, zero minimizers, zero em dashes `—`, structured tables/lists when comparing 3+ items or steps)
   - Positive binding rules:
     - Write `blog/<slug>.html` matching the canonical DOM (`#readingProgressBar`, `[data-site-chrome]`, `main.post-main#main-content`, `.post-tldr-card`, `article.post-prose`, `<h2 id="referensi">Referensi</h2>`, `.post-navigator`) and JSON-LD `@graph` (`https://semenitwasted.web.id/blog/<slug>` without `.html`).
     - Register the post at the top of `BLOG_POSTS` in `blog-data.js` with accurate Brysbaert 200 WPM reading time.
     - Use contextual internal links to real existing `blog/*.html` slugs in prose and `.post-navigator`, while keeping external citations in `<h2 id="referensi">Referensi</h2>` (and optional attribution `.post-tldr-card`).
3. **Visual branch (inline diagrams & optional Art Director):**
   - **Default (technical, UI/UX, design systems, frontend, product support):** Have the Stage 2 Writer read `.agents/skills/paper-cut-art-director/references/svg-annotated-diagrams.md` and author 1–2 dark-mode-ready inline `<svg>` Editorial Diagrams / Extreme-Contrast *Before vs After* Annotated UI Mockups directly inside `<figure class="post-inline-figure">`.
   - **Reflective fallback (only when a `reflections` essay has no technical flow/UI comparison, or when 3D Paper Cut Art is explicitly requested):** Spawn a parallel `image-generator` sub-agent following `.agents/skills/paper-cut-art-director/SKILL.md` (Bab 01–08), convert to WebP (`<100 KB`) in `assets/blog/`, and embed with exact `width`, `height`, and descriptive `alt`.
   - **Hero cover slot:** Leave `<figure class="post-hero-figure">` as a manual Selenia Minecraft voxel placeholder (`<!-- TODO: ISI HERO IMAGE -->`, `coverImage: ''`) unless the user already supplied a hero image.

**Completion criterion:** `blog/<slug>.html` and `blog-data.js` are written, contain 0 em dashes (`—`) in titles/headings/prose, and link only to real files.

---

## Stage 3 — Split Independent Curation (`Fact & SEO Auditor` -> `Indonesian Language Editor`)

Never let the Writer sub-agent audit its own draft, and never overload one curator with both technical/factual verification and read-aloud Indonesian editing. Run two sequential fresh sub-agents:

1. Run the static mechanical auditor on the draft:
   ```powershell
   node ".agents/skills/semenitwasted-blog-pipeline/scripts/audit-blog.js" "blog/<slug>.html" --strict
   ```
2. **Stage 3A — Spawn `Fact & SEO Auditor` Sub-Agent** (`Role: Fact & SEO Auditor`, `EnableWriteTools: true` when direct fixes are expected, or `TypeName: research` when audit-only) passing `blog/<slug>.html`, `blog-data.js`, and the `audit-blog.js` output:
   - Brief: *"Read `.agents/skills/blog-curator/SKILL.md` (Sections 1, 3, 4, 6, 7, 8, 9, 10). Focus strictly on technical, factual, and schema accuracy — leave stylistic Indonesian polishing for Stage 3B. Verify and fix: (1) Any `FAIL`/`WARN` from `audit-blog.js --strict`; (2) Primary claims, dates, attributions, and citation URLs (never invent first-person experience; mark unverified claims with `[PERLU RUJUKAN: ...]`; in **Veritasium Narrative Mode**, verify every historical figure's depicted fear, conflict, quote, or resistance against primary sources and strip fictionalized inner monologues); (3) Canonical URL (`https://semenitwasted.web.id/blog/<slug>` without `.html`), JSON-LD `@graph` (zero invisible `FAQPage`), `<time datetime>` sync, exact image/SVG dimensions & accessibility (`width`/`height`/`alt`/`role="img"`), zero channel/media names in `<h1>`/`<title>`/meta/schema headline, Selenia action-only hero alt/caption rule, and `blog-data.js` parity."*
   - **Completion criterion (Stage 3A):** Zero factual/citation defects, zero fabricated historical drama, zero schema/canonical/dimension drift, and `blog-data.js` matches HTML.
3. **Stage 3B — Spawn `Indonesian Language Editor` Sub-Agent** (a **separate fresh sub-agent** launched AFTER Stage 3A finishes; `Role: Indonesian Language Editor`, `EnableWriteTools: true`) passing `blog/<slug>.html` and `blog-data.js`:
   - Brief: *"Read `.agents/skills/blog-curator/SKILL.md` (Sections 2 & 11), `.agents/skills/bahasa-indonesia/references/core.md`, and `.agents/skills/eli5/SKILL.md`. Focus 100% on Indonesian naturalness and ELI5 clarity — never alter verified facts, dates, URLs, or technical identifiers. Perform a full end-to-end read-aloud pass and surgically fix: (1) Indonesian AI tells (`naskah-id`: pembuka kosmik, subjek hilang karena kata depan, penghubung 'di mana' tiruan Inggris, pengulangan 'Hal ini', klaim digelembungkan); (2) Subtle English-to-Indonesian idiom/collocation calques that escape static regex (*uji ucap alami*, e.g. 'mata segar', 'retakan kepercayaan', 'keheningan visual', 'tameng legal', 'pikiran panik', 'Audit Bisukan Teks'); (3) Cross-section rhythm & edit-induced repetition (eliminate repeated colon-led decrees like 'Patokannya tegas:' / 'Keputusannya tidak bisa ditawar:', stiff colons in H2/H3, overly symmetric poetic closing triads, and AI melodrama clichés in Narrative Mode like 'takdir berubah selamanya' / 'sejarah pun mencatat' while keeping authentic pacing and tension — then re-scan your own edits to confirm zero newly introduced duplicate phrases); (4) ELI5 clarity (strip subtle minimizers, ground dense terms immediately, keep explicit analogy limits) and EYD V / KBBI accuracy with `repo-natural` terms; (5) Re-sync `wordCount`, `timeRequired`, and `readingTime` across HTML, JSON-LD, and `blog-data.js` if word count shifted."*
   - **Completion criterion (Stage 3B):** Full article reads aloud naturally in Indonesian from intro to closing paragraph, with zero idiom calques, zero cross-section repetitive decrees, and synced word count/reading time.
4. Re-run `audit-blog.js "blog/<slug>.html" --strict` until `0 FAIL, 0 WARN`.
5. Run `node build.js` to auto-inject `AUTO_TOC` & `AUTO_RELATED`, update `index.html`/`404.html`/`sitemap.xml`/`rss.xml`, and verify `validateSEO(dist)` reports `0 issue(s) found`.

**Completion criterion (Stage 3):** Both Stage 3A (`Fact & SEO Auditor`) and Stage 3B (`Indonesian Language Editor`) sign-offs are complete, `audit-blog.js --strict` exits with `0 FAIL, 0 WARN`, and `node build.js` finishes with `0 issue(s) found`.

---

## Stage 4 — Delivery & Transparency Receipt

Report the created/updated files, word count & reading time, curation fixes applied, any `[PERLU RUJUKAN]` items requiring user confirmation, and the mandatory **🧭 Status Skill & Agent** block from `AGENTS.md`.
