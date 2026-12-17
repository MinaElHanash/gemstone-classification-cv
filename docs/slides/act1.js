/* ==========================================================================
   ACT I — Motivation, Dataset & Paper Segmentation Theory
   Slides S01–S10 · Total Target Duration: 6:00 (360s / 6.0 min)
   ========================================================================== */

(function () {
  'use strict';

  window.GemDeck.registerAct({
    id: 'act1',
    order: 1,
    title: 'Act I · Motivation, Dataset & Paper Segmentation',
    shortTitle: 'ACT I · FOUNDATION',
    defaultSpeaker: 'speaker1',
    slides: [
      /* ====================================================================
         S01 · Title Hero (40s · Both)
         ==================================================================== */
      {
        id: 'act1-s01-title',
        title: 'Automatic Gemstone Classification Using Computer Vision',
        breadcrumb: 'Title',
        speaker: 'both',
        duration: 0.67,
        durationSec: 40,
        hideHud: true,
        notes:
          '<strong>Talking Points (40s · Joint Opening):</strong><br/>' +
          '1. Welcome Dr. Mohamed Atef and colleagues to our ECE465 Signal Processing for Multimedia presentation.<br/>' +
          '2. Introduce both team members: Sherif Emad Naem (ID: 23P0417) as Speaker 1 (Image Processing) and Mina Shohdy ElHanash (ID: 2300435) as Speaker 2 (ML &amp; Deep Learning).<br/>' +
          '3. Frame our two-part journey: we first faithfully reproduce and audit Chow &amp; Reyes-Aldasoro (<em>Minerals</em>, 2022), then resolve its two core bottlenecks—label-dependent segmentation and frozen CNN layers—to reach <strong>79.93% Top-1 / 96.83% Top-5</strong> with zero test leakage.',
        html: `
          <div class="hero-layout">
            <div class="stack-md">
              <div class="row-center" style="flex-wrap:wrap; gap:12px;" data-anim="fade-down" data-delay="60">
                <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">ECE465 · Signal Processing for Multimedia</span>
                <span class="pill pill-gold" style="font-size:18px; padding:8px 18px;">December 11, 2026</span>
                <span class="pill" style="font-size:18px; padding:8px 18px; background:rgba(148,163,184,0.12); border-color:var(--border-default); color:var(--text-primary);">Supervisor: Dr. Mohamed Atef</span>
              </div>

              <div class="stack-sm">
                <h1 class="hero-title" style="font-size:66px; line-height:1.06;" data-anim="fade-up" data-delay="140">
                  Automatic <span class="gradient-prism">Gemstone</span><br />Classification Using<br />Computer Vision
                </h1>
                <p class="hero-subtitle" style="font-size:26px; color:var(--text-secondary); font-weight:500;" data-anim="fade-up" data-delay="220">
                  Blind Dual-Pipeline Segmentation &amp; Deep Learning
                </p>
              </div>

              <div class="hero-meta-grid" data-anim="stagger" data-delay="320" style="margin-top:10px; gap:20px;">
                <div class="card card-accent-amethyst" style="padding:24px 26px;">
                  <div class="row-between" style="gap:10px;">
                    <span class="card-label text-amethyst" style="font-size:18px;">Speaker 2 · Features, ML &amp; DL</span>
                    <span class="pill" style="background:rgba(168,85,247,0.14); border-color:rgba(168,85,247,0.4); color:#d8b4fe; font-family:var(--font-mono); font-size:18px; padding:4px 12px;">ID: 2300435</span>
                  </div>
                  <div class="section-heading" style="font-size:30px; margin-top:12px;">Mina Shohdy ElHanash</div>
                  <div class="caption-text" style="font-size:20px; margin-top:6px;">Features, Classical ML, Unfrozen CNNs &amp; Ensemble</div>
                </div>
                <div class="card card-accent-emerald" style="padding:24px 26px;">
                  <div class="row-between" style="gap:10px;">
                    <span class="card-label text-emerald" style="font-size:18px;">Speaker 1 · Image Processing</span>
                    <span class="pill" style="background:rgba(16,185,129,0.14); border-color:rgba(16,185,129,0.4); color:#6ee7b7; font-family:var(--font-mono); font-size:18px; padding:4px 12px;">ID: 23P0417</span>
                  </div>
                  <div class="section-heading" style="font-size:30px; margin-top:12px;">Sherif Emad Naem</div>
                  <div class="caption-text" style="font-size:20px; margin-top:6px;">Dataset, 11-Step Otsu &amp; Blind Quality Gate</div>
                </div>
              </div>
            </div>

            <div class="hero-visual">
              <svg viewBox="0 0 480 560" width="460" height="536" aria-hidden="true">
                <defs>
                  <radialGradient id="s01GemHalo" cx="50%" cy="48%" r="48%">
                    <stop offset="0%" stop-color="rgba(56,189,248,0.22)" />
                    <stop offset="55%" stop-color="rgba(16,185,129,0.08)" />
                    <stop offset="100%" stop-color="rgba(7,10,18,0)" />
                  </radialGradient>
                  <linearGradient id="s01FacetFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="rgba(56,189,248,0.20)" />
                    <stop offset="48%" stop-color="rgba(16,185,129,0.14)" />
                    <stop offset="100%" stop-color="rgba(168,85,247,0.20)" />
                  </linearGradient>
                  <linearGradient id="s01EdgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#38bdf8" />
                    <stop offset="50%" stop-color="#10b981" />
                    <stop offset="100%" stop-color="#a855f7" />
                  </linearGradient>
                  <linearGradient id="s01CrownFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="rgba(255,255,255,0.12)" />
                    <stop offset="100%" stop-color="rgba(56,189,248,0.02)" />
                  </linearGradient>
                </defs>

                <!-- Ambient refractive halo -->
                <circle cx="240" cy="262" r="218" fill="url(#s01GemHalo)" data-anim="fade-in" data-delay="120" />
                <circle cx="240" cy="262" r="194" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="1" stroke-dasharray="5 7" data-anim="fade-in" data-delay="220" />

                <!-- Outer crystal silhouette -->
                <polygon points="240,36 402,158 352,412 240,492 128,412 78,158"
                         fill="url(#s01FacetFill)" stroke="url(#s01EdgeGrad)" stroke-width="2.4"
                         data-anim="draw-svg" data-delay="180" data-duration="1100" />

                <!-- Crown table highlight -->
                <polygon points="240,102 334,172 302,350 240,408 178,350 146,172"
                         fill="url(#s01CrownFill)" stroke="none" data-anim="fade-in" data-delay="520" />

                <!-- Geometric internal facet lines -->
                <g stroke="rgba(125,211,252,0.72)" stroke-width="1.35" fill="none"
                   data-anim="draw-svg" data-delay="360" data-duration="900" data-stagger="45">
                  <polygon points="240,102 334,172 302,350 240,408 178,350 146,172" />
                  <line x1="240" y1="36" x2="240" y2="102" />
                  <line x1="402" y1="158" x2="334" y2="172" />
                  <line x1="352" y1="412" x2="302" y2="350" />
                  <line x1="240" y1="492" x2="240" y2="408" />
                  <line x1="128" y1="412" x2="178" y2="350" />
                  <line x1="78" y1="158" x2="146" y2="172" />
                  <line x1="146" y1="172" x2="334" y2="172" />
                  <line x1="178" y1="350" x2="302" y2="350" />
                  <line x1="240" y1="102" x2="302" y2="350" />
                  <line x1="240" y1="102" x2="178" y2="350" />
                  <line x1="146" y1="172" x2="240" y2="408" />
                  <line x1="334" y1="172" x2="240" y2="408" />
                </g>

                <!-- Refractive core pulse -->
                <circle cx="240" cy="250" r="14" fill="rgba(56,189,248,0.18)" data-anim="fade-in" data-delay="680" />
                <circle cx="240" cy="250" r="6.5" fill="#38bdf8" data-anim="pulse-node" style="transform-origin:240px 250px;" />

                <!-- Clean bottom telemetry badges inside SVG canvas -->
                <g data-anim="fade-up" data-delay="620" font-family="var(--font-mono)">
                  <rect x="8" y="512" width="144" height="38" rx="19" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.45)" />
                  <text x="80" y="537" text-anchor="middle" fill="#6ee7b7" font-size="16" font-weight="600">68 CLASSES</text>

                  <rect x="164" y="512" width="152" height="38" rx="19" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.45)" />
                  <text x="240" y="537" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="600">ZERO LEAKAGE</text>

                  <rect x="328" y="512" width="144" height="38" rx="19" fill="rgba(168,85,247,0.16)" stroke="rgba(168,85,247,0.45)" />
                  <text x="400" y="537" text-anchor="middle" fill="#d8b4fe" font-size="16" font-weight="600">79.93% TOP-1</text>
                </g>
              </svg>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S02 · The Naked-Eye Challenge (45s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s02-naked-eye',
        title: 'Why the Naked Eye Fails',
        breadcrumb: 'Naked-Eye Challenge',
        speaker: 'speaker1',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Talking Points (45s · Speaker 1):</strong><br/>' +
          '1. Engage the audience immediately: look at these two pairs—<strong>Topaz vs. Aquamarine</strong> on the left, and <strong>Emerald vs. Tsavorite</strong> on the right. Different mineral families, vastly different market values, yet visually near-identical at a glance.<br/>' +
          '2. Quantify the difficulty: across 68 classes, random guessing yields only <strong>1.47%</strong>.<br/>' +
          '3. Highlight the Chow &amp; Reyes-Aldasoro (2022) human benchmark on the 284 test photos: even the <strong>best certified gemmologist</strong> achieved only <strong>66.9%</strong>—and needed <strong>175 minutes</strong> (nearly 3 hours!). Experts #2 and #3 scored <strong>46.8%</strong> (97 min) and <strong>42.6%</strong> (42 min), averaging just <strong>52.1%</strong>.<br/>' +
          '<strong>Anticipated Q&amp;A Cue (Dr. Atef):</strong> Experts were evaluated strictly on 2D RGB photographs without touching the stone, measuring refractive index, or inspecting under a loupe—the exact same optical constraint given to our CV pipeline.',
        html: `
          <div class="slide-header" style="margin-bottom:24px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Problem Statement</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Why the Naked Eye Fails</h2>
              <p class="slide-subtitle" data-anim="fade-up" data-delay="180">Certified experts averaged just 52.1% on 2D photos.</p>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="220">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">68 Classes · 1.47% Chance</span>
            </div>
          </div>

          <div class="slide-body" style="gap:24px;">
            <div class="grid-2 flex-1" style="gap:28px;">
              <div class="media-frame" data-anim="scale-in" data-delay="200">
                <div class="media-frame-viewport" style="padding:0; background:#090d16; position:relative;">
                  <img src="assets/raw_materials/01_hard_to_distinguish/topaz_vs_aquamarine.jpg"
                       alt="Side-by-side comparison of Topaz and Aquamarine gemstones"
                       style="width:100%; height:100%; object-fit:cover; object-position:center 42%; border-radius:0;" />
                  <span style="position:absolute; bottom:16px; left:22%; transform:translateX(-50%); padding:6px 18px; border-radius:999px; background:rgba(7,10,18,0.88); border:1.5px solid rgba(56,189,248,0.55); font-family:var(--font-mono); font-size:18px; font-weight:700; letter-spacing:0.08em; color:#e0f2fe;">TOPAZ</span>
                  <span style="position:absolute; bottom:16px; left:74%; transform:translateX(-50%); padding:6px 18px; border-radius:999px; background:rgba(7,10,18,0.88); border:1.5px solid rgba(56,189,248,0.55); font-family:var(--font-mono); font-size:18px; font-weight:700; letter-spacing:0.08em; color:#e0f2fe;">AQUAMARINE</span>
                </div>
                <div class="media-frame-caption" style="padding:14px 22px; font-size:22px;">
                  <strong>Blue Lookalikes</strong>
                  <span class="pill pill-sapphire" style="font-size:18px; padding:5px 14px;">Silicate vs. Beryl</span>
                </div>
              </div>

              <div class="media-frame" data-anim="scale-in" data-delay="280">
                <div class="media-frame-viewport" style="padding:0; background:#090d16; position:relative; overflow:hidden;">
                  <img src="assets/raw_materials/01_hard_to_distinguish/emerald_vs_tsavorite.jpg"
                       alt="Side-by-side comparison of Emerald and Tsavorite gemstones"
                       style="width:100%; height:100%; object-fit:cover; object-position:center 16%; transform:scale(1.18); transform-origin:center 28%; border-radius:0;" />
                  <span style="position:absolute; bottom:16px; left:26%; transform:translateX(-50%); padding:6px 18px; border-radius:999px; background:rgba(7,10,18,0.88); border:1.5px solid rgba(16,185,129,0.55); font-family:var(--font-mono); font-size:18px; font-weight:700; letter-spacing:0.08em; color:#d1fae5;">EMERALD</span>
                  <span style="position:absolute; bottom:16px; left:74%; transform:translateX(-50%); padding:6px 18px; border-radius:999px; background:rgba(7,10,18,0.88); border:1.5px solid rgba(16,185,129,0.55); font-family:var(--font-mono); font-size:18px; font-weight:700; letter-spacing:0.08em; color:#d1fae5;">TSAVORITE</span>
                </div>
                <div class="media-frame-caption" style="padding:14px 22px; font-size:22px;">
                  <strong>Green Lookalikes</strong>
                  <span class="pill pill-emerald" style="font-size:18px; padding:5px 14px;">Beryl vs. Garnet</span>
                </div>
              </div>
            </div>

            <div class="grid-4" data-anim="stagger" data-delay="360" style="gap:20px; flex-shrink:0;">
              <div class="kpi-card card-accent-sapphire" style="padding:20px 24px; gap:8px;">
                <div class="card-label" style="font-size:18px;">Target Space</div>
                <div class="kpi-value kpi-value-sm text-sapphire" style="font-size:52px;" data-anim="counter" data-to="68" data-delay="420">0</div>
                <div class="kpi-sub" style="font-size:18px;">1.47% random guess</div>
              </div>
              <div class="kpi-card card-accent-gold" style="padding:20px 24px; gap:8px;">
                <div class="card-label" style="font-size:18px;">Best Expert (#1)</div>
                <div class="kpi-value kpi-value-sm text-gold" style="font-size:52px;" data-anim="counter" data-to="66.9" data-decimals="1" data-suffix="%" data-delay="480">0%</div>
                <div class="kpi-sub" style="font-size:18px;">175 min · 190/284</div>
              </div>
              <div class="kpi-card card-accent-ruby" style="padding:20px 24px; gap:8px;">
                <div class="card-label" style="font-size:18px;">Expert #2</div>
                <div class="kpi-value kpi-value-sm text-ruby" style="font-size:52px;" data-anim="counter" data-to="46.8" data-decimals="1" data-suffix="%" data-delay="540">0%</div>
                <div class="kpi-sub" style="font-size:18px;">97 min · 133/284</div>
              </div>
              <div class="kpi-card card-accent-ruby" style="padding:20px 24px; gap:8px;">
                <div class="card-label" style="font-size:18px;">Expert #3</div>
                <div class="kpi-value kpi-value-sm text-ruby" style="font-size:52px;" data-anim="counter" data-to="42.6" data-decimals="1" data-suffix="%" data-delay="600">0%</div>
                <div class="kpi-sub" style="font-size:18px;">42 min · 121/284</div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S03 · Traditional Lab Instruments Don't Scale (35s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s03-lab-instruments',
        title: "Lab Instruments Don't Scale",
        breadcrumb: 'Lab Hardware',
        speaker: 'speaker1',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Speaker 1):</strong><br/>' +
          '1. If the naked eye fails, how do gemological labs identify stones today? Specialized benchtop hardware.<br/>' +
          '2. Walk across the 4 instruments: a benchtop <strong>Refractometer</strong> ($500–$1.5k) measures Refractive Index but requires a flat polished facet and toxic contact liquid.<br/>' +
          '3. Conclusive spectroscopy—<strong>Raman</strong> ($40k–$150k), <strong>FTIR</strong> ($15k–$60k), and <strong>ED-XRF</strong> ($15k–$50k)—gives definitive mineral, synthetic, and trace-element proof, but demands $15k–$150k+ in shielded lab hardware and trained gemmologists.<br/>' +
          '<strong>Transition:</strong> And what about cheaper classical mineral tests? Let&rsquo;s look at why those are even worse for jewelry.',
        html: `
          <div class="slide-header" style="margin-bottom:24px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Industry Bottlenecks</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Lab Instruments Don&rsquo;t Scale</h2>
              <p class="slide-subtitle" data-anim="fade-up" data-delay="180">Definitive verification demands $15k&ndash;$150k+ hardware and lab experts.</p>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="220">
              <span class="pill pill-ruby" style="font-size:18px; padding:8px 18px;">Costly · Lab-Only</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="grid-4 flex-1" data-anim="stagger" data-delay="200" style="gap:22px;">
              <div class="card card-accent-gold" style="padding:18px; display:flex; flex-direction:column; gap:16px; overflow:hidden;">
                <div style="flex:1; min-height:0; border-radius:12px; overflow:hidden; background:#090d16;">
                  <img src="assets/raw_materials/03_manual_methods/tool_refractometer.jpg" alt="Gemmological Refractometer"
                       style="width:100%; height:100%; object-fit:cover; object-position:center 38%;" />
                </div>
                <div class="stack-xs" style="gap:10px; flex-shrink:0;">
                  <div class="section-heading" style="font-size:28px;">Refractometer</div>
                  <div><span class="pill pill-gold" style="font-size:18px; padding:5px 14px;">$500&ndash;$1.5k</span></div>
                  <p class="body-sm" style="font-size:21px; line-height:1.35;">Needs flat facet &amp; contact liquid.</p>
                </div>
              </div>

              <div class="card card-accent-ruby" style="padding:18px; display:flex; flex-direction:column; gap:16px; overflow:hidden;">
                <div style="flex:1; min-height:0; border-radius:12px; overflow:hidden; background:#090d16;">
                  <img src="assets/raw_materials/03_manual_methods/tool_raman_spectrometer.jpg" alt="Raman Spectrometer"
                       style="width:100%; height:100%; object-fit:cover; object-position:center 40%;" />
                </div>
                <div class="stack-xs" style="gap:10px; flex-shrink:0;">
                  <div class="section-heading" style="font-size:28px;">Raman Spec.</div>
                  <div><span class="pill pill-ruby" style="font-size:18px; padding:5px 14px;">$40k&ndash;$150k</span></div>
                  <p class="body-sm" style="font-size:21px; line-height:1.35;">Laser scattering; lab-only footprint.</p>
                </div>
              </div>

              <div class="card card-accent-amethyst" style="padding:18px; display:flex; flex-direction:column; gap:16px; overflow:hidden;">
                <div style="flex:1; min-height:0; border-radius:12px; overflow:hidden; background:#090d16;">
                  <img src="assets/raw_materials/03_manual_methods/tool_ftir_spectrometer.jpg" alt="FTIR Spectrometer"
                       style="width:100%; height:100%; object-fit:cover; object-position:center 42%;" />
                </div>
                <div class="stack-xs" style="gap:10px; flex-shrink:0;">
                  <div class="section-heading" style="font-size:28px;">FTIR Spec.</div>
                  <div><span class="pill pill-amethyst" style="font-size:18px; padding:5px 14px;">$15k&ndash;$60k</span></div>
                  <p class="body-sm" style="font-size:21px; line-height:1.35;">Infrared checks synthetics &amp; origin.</p>
                </div>
              </div>

              <div class="card card-accent-sapphire" style="padding:18px; display:flex; flex-direction:column; gap:16px; overflow:hidden;">
                <div style="flex:1; min-height:0; border-radius:12px; overflow:hidden; background:#090d16;">
                  <img src="assets/raw_materials/03_manual_methods/tool_edxrf_spectrometer.jpg" alt="ED-XRF Spectrometer"
                       style="width:100%; height:100%; object-fit:cover; object-position:center 40%;" />
                </div>
                <div class="stack-xs" style="gap:10px; flex-shrink:0;">
                  <div class="section-heading" style="font-size:28px;">ED-XRF Spec.</div>
                  <div><span class="pill pill-sapphire" style="font-size:18px; padding:5px 14px;">$15k&ndash;$50k</span></div>
                  <p class="body-sm" style="font-size:21px; line-height:1.35;">Shielded X-ray elemental mapping.</p>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S04 · Destructive Tests vs. Computer Vision (30s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s04-destructive-vs-cv',
        title: 'Destructive Tests vs. Computer Vision',
        breadcrumb: 'Why Computer Vision',
        speaker: 'speaker1',
        duration: 0.5,
        durationSec: 30,
        notes:
          '<strong>Talking Points (30s · Speaker 1):</strong><br/>' +
          '1. Classical mineral tests—Mohs scratch hardness, streak plates, acid reaction, and powdering—physically damage specimens, making them unacceptable for cut or mounted jewelry.<br/>' +
          '2. Automated computer vision turns any standard RGB camera into a <strong>non-destructive, sub-second (&lt;2.3s), near-zero-cost</strong> first-line screening pipeline.<br/>' +
          '<strong>Anticipated Q&amp;A Cue (Dr. Atef):</strong> Emphasize that CV is a <em>scalable first-line screening &amp; decision-support tool</em>, not a replacement for Raman/FTIR when certifying synthetic vs. natural origin on high-value stones (revisited in Act IV Limitations).',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · The Case for Vision</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Destructive Tests vs. Computer Vision</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="220">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">Non-Destructive · &lt;2.3s</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="grid-2 flex-1" style="gap:32px;">
              <div class="card card-accent-ruby" data-anim="fade-right" data-delay="200"
                   style="padding:26px; display:flex; flex-direction:column; gap:22px; overflow:hidden;">
                <div style="flex:1; min-height:0; border-radius:12px; overflow:hidden; background:#090d16;">
                  <img src="assets/raw_materials/03_manual_methods/destructive_lab_testing.jpg"
                       alt="Destructive mineral testing using mortar and pestle"
                       style="width:100%; height:100%; object-fit:cover; object-position:center center;" />
                </div>
                <div class="stack-sm" style="flex-shrink:0;">
                  <div class="section-heading text-ruby" style="font-size:32px;">Physical Tests Damage Gems</div>
                  <ul class="bullet-list" style="gap:14px;">
                    <li style="font-size:29px;">Scratch, acid, and powdering ruin cut stones.</li>
                    <li style="font-size:29px;">Unacceptable for mounted high-value jewelry.</li>
                  </ul>
                </div>
              </div>

              <div class="card card-accent-emerald" data-anim="fade-left" data-delay="280"
                   style="padding:36px 38px; display:flex; flex-direction:column; justify-content:center; gap:28px;">
                <div class="row-between">
                  <span class="card-label text-emerald" style="font-size:19px;">Our Solution</span>
                  <span class="pill pill-emerald" style="font-size:18px; padding:6px 16px;">RGB Camera Only</span>
                </div>
                <div class="section-heading" style="font-size:36px; line-height:1.18;">
                  Standard Photo &rarr; Sub-Second Screening
                </div>
                <ul class="bullet-list" style="gap:24px;">
                  <li style="font-size:29px;"><strong>Zero contact:</strong> Safe on mounted or raw stones.</li>
                  <li style="font-size:29px;"><strong>Ultra-fast:</strong> Predicts in under 2.3 seconds.</li>
                  <li style="font-size:29px;"><strong>Scalable triage:</strong> Replaces $15k&ndash;$150k first-line gear.</li>
                </ul>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S05 · End-to-End Pipeline & Team Split (35s · Both)
         ==================================================================== */
      {
        id: 'act1-s07-pipeline',
        title: 'End-to-End Architecture & Team Split',
        breadcrumb: 'Pipeline',
        speaker: 'both',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Joint Transition):</strong><br/>' +
          '1. Here is our entire end-to-end architecture across 5 stages—color-coded by presenter ownership so you can track every handoff.<br/>' +
          '2. <strong>Speaker 1 (Stages 1&ndash;2, Emerald):</strong> Curates the 68-class dataset, reproduces the paper&rsquo;s 11-step Otsu segmentation, and invents our 100% label-free Blind Dual-Pipeline Quality Gate + tight crop.<br/>' +
          '3. <strong>Speaker 2 (Stages 3&ndash;5, Amethyst):</strong> Extracts 522-d RGB+LBP descriptors, trains 6 classical ML models + frozen ResNet baselines, then introduces selectively unfrozen ResNet-50 &amp; EfficientNet-B0 with a 50/50 soft-vote ensemble and full ablation.',
        html: `
          <div class="slide-header" style="margin-bottom:24px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · System Architecture</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">End-to-End Pipeline &amp; Team Split</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="220">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">Speaker 1: Stages 1&ndash;2</span>
              <span class="pill pill-amethyst" style="font-size:18px; padding:8px 18px;">Speaker 2: Stages 3&ndash;5</span>
            </div>
          </div>

          <div class="slide-body" style="gap:28px; justify-content:center;">
            <div class="card" style="padding:26px 24px; flex:1.25; display:flex; align-items:center;">
              <svg viewBox="0 0 1640 310" width="100%" height="100%" aria-label="Five-stage gemstone classification pipeline">
                <defs>
                  <marker id="s07ArrowEm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                  </marker>
                  <marker id="s07ArrowAm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
                  </marker>
                </defs>

                <!-- Speaker 1 Ownership Bracket (Stages 1-2) -->
                <g data-anim="fade-down" data-delay="140">
                  <path d="M 20 58 L 20 38 L 630 38 L 630 58" fill="none" stroke="rgba(16,185,129,0.6)" stroke-width="2.2" />
                  <rect x="134" y="16" width="382" height="40" rx="20" fill="#0b1523" stroke="rgba(16,185,129,0.6)" stroke-width="1.6" />
                  <text x="325" y="42" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="18" font-weight="700" letter-spacing="0.06em">SPEAKER 1 · SEGMENTATION</text>
                </g>

                <!-- Speaker 2 Ownership Bracket (Stages 3-5) -->
                <g data-anim="fade-down" data-delay="220">
                  <path d="M 692 58 L 692 38 L 1620 38 L 1620 58" fill="none" stroke="rgba(168,85,247,0.65)" stroke-width="2.2" />
                  <rect x="920" y="16" width="472" height="40" rx="20" fill="#130f26" stroke="rgba(168,85,247,0.65)" stroke-width="1.6" />
                  <text x="1156" y="42" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="18" font-weight="700" letter-spacing="0.06em">SPEAKER 2 · FEATURES, ML &amp; DL</text>
                </g>

                <!-- Arrows -->
                <path d="M 294 186 L 348 186" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#s07ArrowEm)" data-anim="draw-svg" data-delay="260" data-duration="500" />
                <path d="M 628 186 L 682 186" fill="none" stroke="#a855f7" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#s07ArrowAm)" data-anim="draw-svg" data-delay="360" data-duration="500" />
                <path d="M 962 186 L 1016 186" fill="none" stroke="#a855f7" stroke-width="3" marker-end="url(#s07ArrowAm)" data-anim="draw-svg" data-delay="460" data-duration="500" />
                <path d="M 1296 186 L 1350 186" fill="none" stroke="#a855f7" stroke-width="3" marker-end="url(#s07ArrowAm)" data-anim="draw-svg" data-delay="560" data-duration="500" />

                <!-- Stage 1 -->
                <g data-anim="fade-up" data-delay="180">
                  <rect x="20" y="96" width="274" height="180" rx="18" fill="#0d1526" stroke="#38bdf8" stroke-width="2" />
                  <rect x="20" y="96" width="274" height="180" rx="18" fill="rgba(56,189,248,0.10)" />
                  <text x="157" y="138" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="18" font-weight="700">STAGE 01</text>
                  <text x="157" y="184" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="26" font-weight="700">68-Class Data</text>
                  <text x="157" y="232" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-sans)" font-size="20">2,042 / 284 Split</text>
                </g>

                <!-- Stage 2 -->
                <g data-anim="pulse-node" style="transform-origin:493px 186px;">
                  <rect x="356" y="96" width="274" height="180" rx="18" fill="#0b1a1d" stroke="#10b981" stroke-width="2.4" />
                  <rect x="356" y="96" width="274" height="180" rx="18" fill="rgba(16,185,129,0.14)" />
                  <text x="493" y="138" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="18" font-weight="700">STAGE 02</text>
                  <text x="493" y="184" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="26" font-weight="700">Segmentation</text>
                  <text x="493" y="232" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-sans)" font-size="20">Otsu &amp; Blind Gate</text>
                </g>

                <!-- Stage 3 -->
                <g data-anim="fade-up" data-delay="320">
                  <rect x="692" y="96" width="274" height="180" rx="18" fill="#171029" stroke="#a855f7" stroke-width="2" />
                  <rect x="692" y="96" width="274" height="180" rx="18" fill="rgba(168,85,247,0.11)" />
                  <text x="829" y="138" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="18" font-weight="700">STAGE 03</text>
                  <text x="829" y="184" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="26" font-weight="700">Feature Vector</text>
                  <text x="829" y="232" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-sans)" font-size="20">522-d RGB+LBP</text>
                </g>

                <!-- Stage 4 -->
                <g data-anim="pulse-node" style="transform-origin:1161px 186px;">
                  <rect x="1024" y="96" width="274" height="180" rx="18" fill="#171029" stroke="#a855f7" stroke-width="2.4" />
                  <rect x="1024" y="96" width="274" height="180" rx="18" fill="rgba(168,85,247,0.14)" />
                  <text x="1161" y="138" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="18" font-weight="700">STAGE 04</text>
                  <text x="1161" y="184" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="26" font-weight="700">ML &amp; CNNs</text>
                  <text x="1161" y="232" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-sans)" font-size="20">50/50 Soft-Vote</text>
                </g>

                <!-- Stage 5 -->
                <g data-anim="fade-up" data-delay="480">
                  <rect x="1358" y="96" width="262" height="180" rx="18" fill="#1c160e" stroke="#f59e0b" stroke-width="2" />
                  <rect x="1358" y="96" width="262" height="180" rx="18" fill="rgba(245,158,11,0.12)" />
                  <text x="1489" y="138" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="18" font-weight="700">STAGE 05</text>
                  <text x="1489" y="184" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="26" font-weight="700">Audit &amp; Ablation</text>
                  <text x="1489" y="232" text-anchor="middle" fill="#fcd34d" font-family="var(--font-sans)" font-size="20">Top-1 / Top-5 / F1</text>
                </g>
              </svg>
            </div>

            <div class="grid-2" data-anim="stagger" data-delay="380" style="gap:24px; flex-shrink:0;">
              <div class="card card-accent-emerald" style="padding:24px 28px;">
                <div class="card-label text-emerald" style="font-size:18px;">Speaker 1 · Sherif Emad Naem</div>
                <div class="body-text" style="font-size:28px; margin-top:8px;">Owns dataset curation, paper segmentation, and blind gate.</div>
              </div>
              <div class="card card-accent-amethyst" style="padding:24px 28px;">
                <div class="card-label text-amethyst" style="font-size:18px;">Speaker 2 · Mina Shohdy ElHanash</div>
                <div class="body-text" style="font-size:28px; margin-top:8px;">Owns feature extraction, ML, unfrozen CNNs, and ablations.</div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S06 · Dataset Curation, Cleaning & Benchmark Split (45s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s05-dataset-curation',
        title: 'Dataset Acquisition & Cleaning',
        breadcrumb: 'Dataset & Cleaning',
        speaker: 'speaker1',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Talking Points (45s · Speaker 1):</strong><br/>' +
          '1. The raw Kaggle dataset (<code>lsind18/gemstones-images</code>) starts with <strong>3,219 images across 87 classes</strong> spanning the full color spectrum.<br/>' +
          '2. <strong>Data Cleaning:</strong> Some photos failed background segmentation (at least 207 training photos), so they were removed; Garnet Red, Moonstone, and 17 classes that dropped below 24 valid segmented images were also discarded.<br/>' +
          '3. This leaves the exact official 68-class benchmark used identically across the paper, our reproduction, and our contribution: <strong>2,042 training images (87.8%, 23&ndash;44/class)</strong> and <strong>284 unseen test images (12.2%, 4&ndash;5/class)</strong>.',
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Benchmark Dataset</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Dataset Acquisition &amp; Cleaning: 87 &rarr; 68</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="220">
              <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">Kaggle lsind18 · 2,326 Images</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px;">
            <div class="media-frame flex-1" data-anim="reveal-wipe" data-delay="180">
              <div class="media-frame-viewport" style="padding:12px 16px; background:#070b14;">
                <img src="assets/raw_materials/02_categories/gemstone_87_categories_mosaic.png"
                     alt="Color-sorted mosaic of all 87 gemstone categories from the Kaggle dataset"
                     style="width:100%; height:100%; object-fit:contain; border-radius:8px;" />
              </div>
              <div class="media-frame-caption" style="padding:10px 20px; font-size:21px;">
                <strong>87 Raw Varieties &rarr; 68 Curated Classes:</strong> <span>Photos that failed segmentation were removed during cleaning.</span>
              </div>
            </div>

            <div class="grid-4" data-anim="stagger" data-delay="300" style="gap:20px; flex-shrink:0;">
              <div class="card card-accent-sapphire" style="padding:20px 22px; gap:8px;">
                <div class="card-label text-sapphire" style="font-size:18px;">1. Raw Kaggle</div>
                <div class="kpi-value kpi-value-sm text-sapphire" style="font-size:48px;">3,219</div>
                <div class="body-sm" style="font-size:21px;">87 raw varieties</div>
              </div>
              <div class="card card-accent-ruby" style="padding:20px 22px; gap:8px;">
                <div class="card-label text-ruby" style="font-size:18px;">2. Data Cleaning</div>
                <div class="kpi-value kpi-value-sm text-ruby" style="font-size:42px;">Failed Masks</div>
                <div class="body-sm" style="font-size:21px;">Removed failed photos &amp; 19 classes</div>
              </div>
              <div class="card card-accent-emerald" style="padding:20px 22px; gap:8px;">
                <div class="card-label text-emerald" style="font-size:18px;">3. Train (87.8%)</div>
                <div class="kpi-value kpi-value-sm text-emerald" style="font-size:48px;" data-anim="counter" data-to="2042" data-delay="340">0</div>
                <div class="body-sm" style="font-size:21px;">23&ndash;44 images / class</div>
              </div>
              <div class="card card-accent-amethyst" style="padding:20px 22px; gap:8px;">
                <div class="card-label text-amethyst" style="font-size:18px;">4. Test (12.2%)</div>
                <div class="kpi-value kpi-value-sm text-amethyst" style="font-size:48px;" data-anim="counter" data-to="284" data-delay="400">0</div>
                <div class="body-sm" style="font-size:21px;">4&ndash;5 unseen / class</div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S09 · Why Segment? Background Corrupts Color (35s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-01-why-segment',
        title: 'Why Segment? Background Corrupts Color',
        breadcrumb: 'Why Segment?',
        speaker: 'speaker1',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Speaker 1 — PDF Sec. 1):</strong><br/>' +
          '1. Every raw photo contains both the gemstone and its background (white, grey, or black). If we compute RGB features on ALL pixels, the grey background dominates the histogram and misleads the classifier.<br/>' +
          '2. Background segmentation builds a binary mask (white = stone, black = background) so feature extraction sees STONE pixels only.<br/>' +
          '3. Because thresholding operates on a single scalar value per pixel, we must first convert 3-channel RGB into 1 channel — which introduces our two methods: Grayscale vs. HSV Saturation.',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Background Segmentation (Sec. 1)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Why Segment? Background Corrupts Color</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">Turquoise · Test Set</span>
            </div>
          </div>

          <div class="slide-body split-60-40" style="gap:28px; align-items:stretch;">
            <div class="media-frame" data-anim="fade-up" data-delay="180" style="height:100%;">
              <div class="media-frame-viewport" style="background:#ffffff; padding:12px;">
                <img src="assets/segmentation_study/fig5_why_segment_histogram.png" alt="Turquoise before vs after segmentation with RGB histograms" style="object-fit:contain; max-height:100%;" />
              </div>
              <div class="media-frame-caption" style="font-size:18px; padding:12px 18px;">
                <strong>ALL Pixels vs. STONE Pixels:</strong> Background removal exposes true Turquoise RGB distribution.
              </div>
            </div>

            <div class="card card-accent-emerald" data-anim="fade-left" data-delay="260"
                 style="padding:36px 34px; display:flex; flex-direction:column; justify-content:center; gap:26px;">
              <div class="section-heading" style="font-size:32px;">Core Motivation</div>
              <ul class="bullet-list" style="gap:24px;">
                <li style="font-size:29px;"><strong>Grey backdrop dominates</strong> raw RGB histograms.</li>
                <li style="font-size:29px;"><strong>Background pixels corrupt</strong> downstream color features.</li>
                <li style="font-size:29px;"><strong>Binary mask isolates</strong> true gemstone pixels only.</li>
                <li style="font-size:29px;"><strong>Thresholding needs</strong> one scalar value per pixel.</li>
              </ul>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S10 · Why Two Channels? Grayscale vs. Saturation (35s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-02-two-methods',
        title: 'Why Two Channels? Grayscale vs. Saturation',
        breadcrumb: 'Two Channels',
        speaker: 'speaker1',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Speaker 1 — PDF Sec. 2):</strong><br/>' +
          '1. Converting RGB to a single scalar can be done two ways, each separating stone from background differently.<br/>' +
          '2. <strong>Grayscale (0.21R + 0.72G + 0.07B):</strong> measures brightness. Great for dark, colorless, or multi-color stones, but shadows count as dark stone and pale stones blend into bright backdrops.<br/>' +
          '3. <strong>HSV Saturation ((max &minus; min) / max):</strong> measures distance from grey. Neutral white/grey/black backdrops AND shadows all have S &approx; 0, so vivid stones pop out cleanly — but colorless/pale/dark stones vanish.<br/>' +
          '4. No single channel works for all 68 classes — that is why the paper needed both.',
        html: `
          <div class="slide-header" style="margin-bottom:24px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Background Segmentation (Sec. 2)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Why Two Channels? Grayscale vs. Saturation</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">No Single Winner</span>
            </div>
          </div>

          <div class="slide-body" style="gap:24px;">
            <div class="grid-2 flex-1" data-anim="stagger" data-delay="200" style="gap:28px;">
              <div class="card card-accent-sapphire stack-md" style="padding:34px 36px; justify-content:center;">
                <div class="row-between">
                  <span class="card-label text-sapphire" style="font-size:18px;">Method 1 · Luminance</span>
                  <span class="pill pill-sapphire" style="font-size:17px;">16 Classes</span>
                </div>
                <div class="section-heading" style="font-size:34px;">Grayscale Channel</div>
                <ul class="bullet-list" style="gap:18px; margin-top:6px;">
                  <li style="font-size:29px;"><strong>Formula:</strong> <code>0.21R + 0.72G + 0.07B</code> (brightness).</li>
                  <li style="font-size:29px;"><strong>Best for:</strong> Colorless, dark, or low-saturation stones.</li>
                  <li style="font-size:29px;"><strong>Shadows:</strong> Dark shadows leak into the mask.</li>
                  <li style="font-size:29px;"><strong>Weakness:</strong> Pale stones on light backdrops.</li>
                </ul>
              </div>

              <div class="card card-accent-emerald stack-md" style="padding:34px 36px; justify-content:center;">
                <div class="row-between">
                  <span class="card-label text-emerald" style="font-size:18px;">Method 2 · Chroma</span>
                  <span class="pill pill-emerald" style="font-size:17px;">52 Classes</span>
                </div>
                <div class="section-heading" style="font-size:34px;">HSV Saturation Channel</div>
                <ul class="bullet-list" style="gap:18px; margin-top:6px;">
                  <li style="font-size:29px;"><strong>Formula:</strong> <code>(max &minus; min) / max</code> (distance from grey).</li>
                  <li style="font-size:29px;"><strong>Best for:</strong> Vividly colored stones on neutral backdrops.</li>
                  <li style="font-size:29px;"><strong>Shadows:</strong> Grey shadows have <code>S &approx; 0</code> (ignored).</li>
                  <li style="font-size:29px;"><strong>Weakness:</strong> Colorless, black, white, or clear stones.</li>
                </ul>
              </div>
            </div>

            <div class="callout-banner callout-sapphire" data-anim="reveal-wipe" data-delay="420" style="padding:18px 28px;">
              <div class="callout-text" style="font-size:24px;">
                <strong>Key Takeaway:</strong> <span>Grayscale separates brightness; Saturation separates color &mdash; neither solves all 68 classes alone.</span>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S09 · How Classes Were Assigned (30s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-03-class-assignment',
        title: 'How Classes Were Assigned (52 vs. 16)',
        breadcrumb: 'Class Assignment',
        speaker: 'speaker1',
        duration: 0.5,
        durationSec: 30,
        notes:
          '<strong>Talking Points (30s · Speaker 1 — PDF Sec. 3):</strong><br/>' +
          '1. Once the authors had two channels (Grayscale and HSV Saturation), how did they decide which class gets which channel?<br/>' +
          '2. In Section 2.2.1 and 3.1, they ran both methods on all training images per class, visually counted well-segmented masks by eye, and locked the winning channel per class.<br/>' +
          '3. The result: <strong>52 Saturation classes</strong> and <strong>16 Grayscale classes</strong> &mdash; next, let&rsquo;s see real test examples of both!',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Background Segmentation (Sec. 3)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">How Classes Were Assigned</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-ruby" style="font-size:18px; padding:8px 18px;">Paper Sec. 2.2.1 &amp; 3.1</span>
            </div>
          </div>

          <div class="slide-body" style="gap:26px; justify-content:center;">
            <div class="split-55-45" style="gap:30px; align-items:stretch;">
              <div class="card card-accent-ruby" data-anim="fade-right" data-delay="180"
                   style="padding:36px 38px; display:flex; flex-direction:column; justify-content:center; gap:24px;">
                <div class="section-heading" style="font-size:34px;">Authors&rsquo; 4-Step Assignment</div>
                <ol class="numbered-list" style="gap:22px;">
                  <li>Ran <strong>both channels</strong> on training images per class.</li>
                  <li>Judged well-segmented masks <strong>visually by eye</strong>.</li>
                  <li>Assigned each class to its higher-scoring channel.</li>
                  <li>Reused that exact class list on test images.</li>
                </ol>
              </div>

              <div class="stack-md" data-anim="stagger" data-delay="260" style="justify-content:center; gap:24px;">
                <div class="kpi-card card-accent-emerald" style="padding:32px 34px; flex:1; justify-content:center;">
                  <div class="card-label text-emerald" style="font-size:20px;">HSV Saturation List</div>
                  <div class="kpi-value text-emerald" style="font-size:76px;" data-anim="counter" data-to="52" data-delay="300">0</div>
                  <div class="body-text" style="font-size:28px;">Vivid, colorful gemstone classes</div>
                </div>
                <div class="kpi-card card-accent-sapphire" style="padding:32px 34px; flex:1; justify-content:center;">
                  <div class="card-label text-sapphire" style="font-size:20px;">Grayscale Intensity List</div>
                  <div class="kpi-value text-sapphire" style="font-size:76px;" data-anim="counter" data-to="16" data-delay="360">0</div>
                  <div class="body-text" style="font-size:28px;">Colorless, dark, or pale classes</div>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S10 · Method Justification: Saturation Classes (35s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-03-saturation-proof',
        title: 'When Saturation Wins (52 Classes)',
        breadcrumb: 'Saturation Classes',
        speaker: 'speaker1',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Speaker 1 — Fig. 2, COMPAT="repo"):</strong><br/>' +
          '1. Here are three real test-set examples assigned to Saturation in the paper: Turquoise, Aventurine Yellow, and Quartz Lemon.<br/>' +
          '2. In the middle column (Grayscale), the light/grey background has almost the same brightness as the stone, causing severe boundary loss or background bleed.<br/>' +
          '3. On the right (Saturation, used in the paper), neutral backdrops collapse to S &approx; 0 while the colorful stone stands out cleanly.',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Method Justification (Test Set)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">When Saturation Wins (52 Classes)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">COMPAT=&quot;repo&quot;</span>
            </div>
          </div>

          <div class="slide-body split-60-40" style="gap:28px; align-items:stretch;">
            <div class="media-frame" data-anim="fade-up" data-delay="180" style="height:100%;">
              <div class="media-frame-viewport" style="background:#ffffff; padding:10px;">
                <img src="assets/segmentation_study/fig2_saturation_classes.png" alt="Turquoise, Aventurine Yellow, and Quartz Lemon comparing Grayscale vs Saturation" style="object-fit:contain; max-height:100%;" />
              </div>
              <div class="media-frame-caption" style="font-size:18px; padding:12px 18px;">
                <strong>Original | Grayscale | Saturation (&check; Paper):</strong> Colorful stones pop off neutral backdrops.
              </div>
            </div>

            <div class="card card-accent-emerald" data-anim="fade-left" data-delay="260"
                 style="padding:36px 34px; display:flex; flex-direction:column; justify-content:center; gap:26px;">
              <div class="section-heading" style="font-size:32px;">Why Saturation Wins</div>
              <ul class="bullet-list" style="gap:24px;">
                <li style="font-size:29px;"><strong>Similar brightness</strong> breaks Grayscale on light backdrops.</li>
                <li style="font-size:29px;"><strong>Neutral studio greys</strong> collapse to <code>S &approx; 0</code>.</li>
                <li style="font-size:29px;"><strong>Vivid gemstones</strong> separate cleanly from background.</li>
                <li style="font-size:29px;"><strong>Shadows vanish</strong> because shadows have zero chroma.</li>
              </ul>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S11 · Method Justification: Grayscale Classes (35s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-04-grayscale-proof',
        title: 'When Grayscale Wins (16 Classes)',
        breadcrumb: 'Grayscale Classes',
        speaker: 'speaker1',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Speaker 1 — Fig. 3, COMPAT="repo"):</strong><br/>' +
          '1. Now look at the opposite failure mode on Diamond, Bloodstone, and Pyrope.<br/>' +
          '2. <strong>Diamond is the clearest proof:</strong> both the colorless diamond and the neutral background have near-zero saturation, so Saturation outputs a completely black image!<br/>' +
          '3. On dark or low-saturation stones like Bloodstone and Pyrope, Saturation erases major portions of the stone, whereas Grayscale preserves the full silhouette.',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Method Justification (Test Set)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">When Grayscale Wins (16 Classes)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">COMPAT=&quot;repo&quot;</span>
            </div>
          </div>

          <div class="slide-body split-60-40" style="gap:28px; align-items:stretch;">
            <div class="media-frame" data-anim="fade-up" data-delay="180" style="height:100%;">
              <div class="media-frame-viewport" style="background:#ffffff; padding:10px;">
                <img src="assets/segmentation_study/fig3_grayscale_classes.png" alt="Diamond, Bloodstone, and Pyrope comparing Grayscale vs Saturation" style="object-fit:contain; max-height:100%;" />
              </div>
              <div class="media-frame-caption" style="font-size:18px; padding:12px 18px;">
                <strong>Original | Grayscale (&check; Paper) | Saturation:</strong> Saturation erases Diamond completely.
              </div>
            </div>

            <div class="card card-accent-sapphire" data-anim="fade-left" data-delay="260"
                 style="padding:36px 34px; display:flex; flex-direction:column; justify-content:center; gap:26px;">
              <div class="section-heading" style="font-size:32px;">Why Grayscale Wins</div>
              <ul class="bullet-list" style="gap:24px;">
                <li style="font-size:29px;"><strong>Diamond proof:</strong> Saturation outputs an all-black image.</li>
                <li style="font-size:29px;"><strong>Zero chroma:</strong> Colorless stone matches neutral backdrop.</li>
                <li style="font-size:29px;"><strong>Dark stones:</strong> Bloodstone and Pyrope lose body in Saturation.</li>
                <li style="font-size:29px;"><strong>Grayscale preserves</strong> colorless, dark, and low-chroma gems.</li>
              </ul>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S12 · The Critical Flaw: Unknown Test Labels (30s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-05-unknown-labels-flaw',
        title: 'Critical Flaw: Real Test Images Have Unknown Labels',
        breadcrumb: 'Oracle Flaw',
        speaker: 'speaker1',
        duration: 0.5,
        durationSec: 30,
        notes:
          '<strong>Talking Points (30s · Speaker 1 — PDF Sec. 3 Critique):</strong><br/>' +
          '1. Pause and highlight the critical flaw we just exposed: in the paper, choosing Grayscale vs. Saturation on a test image requires already knowing the stone&rsquo;s ground-truth class name!<br/>' +
          '2. In real-world deployment, the whole point of the classifier is to predict an <em>unknown</em> gemstone &mdash; we do not have its label before segmentation.<br/>' +
          '3. Therefore, channel routing must come automatically from the image itself &mdash; which is exactly what we solve in Act III with our 100% label-free Blind Dual-Pipeline!',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Baseline Critique</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">
                Critical Flaw: <span class="text-ruby">Unknown Test Labels</span>
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-ruby" style="font-size:18px; padding:8px 18px;">Test-Time Oracle Leakage</span>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center; gap:28px;">
            <div class="grid-2" data-anim="stagger" data-delay="180" style="gap:32px; align-items:stretch;">
              <div class="card card-accent-ruby stack-md" style="padding:38px 40px; justify-content:center; gap:20px;">
                <span class="pill pill-ruby" style="font-size:18px; align-self:flex-start;">Paper&rsquo;s Assumption</span>
                <div class="section-heading" style="font-size:36px;">Label-Dependent Oracle</div>
                <ul class="bullet-list" style="gap:18px;">
                  <li style="font-size:29px;">Looks up ground-truth class name before masking.</li>
                  <li style="font-size:29px;">Uses test labels to pick Grayscale vs. Saturation.</li>
                  <li style="font-size:29px;"><strong>Impossible</strong> on unseen real-world stones.</li>
                </ul>
              </div>

              <div class="card card-accent-emerald stack-md" style="padding:38px 40px; justify-content:center; gap:20px;">
                <span class="pill pill-emerald" style="font-size:18px; align-self:flex-start;">Real Deployment</span>
                <div class="section-heading" style="font-size:36px;">Image-Driven Routing</div>
                <ul class="bullet-list" style="gap:18px;">
                  <li style="font-size:29px;">Real test photos arrive with <strong>no class label</strong>.</li>
                  <li style="font-size:29px;">Routing must come strictly from image physics.</li>
                  <li style="font-size:29px;"><strong>Solved in Act III</strong> via Blind 3-Layer Gate.</li>
                </ul>
              </div>
            </div>

            <div class="callout-banner callout-ruby" data-anim="reveal-wipe" data-delay="360" style="padding:20px 30px;">
              <div class="callout-text" style="font-size:26px;">
                <strong>Core Problem:</strong> <span>Real test images have unknown labels &mdash; routing must come from the image itself.</span>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S13 · How Otsu Thresholding Works (40s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-06-otsu-works',
        title: "How Otsu's Thresholding Works",
        breadcrumb: 'Otsu Thresholding',
        speaker: 'speaker1',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>Talking Points (40s · Speaker 1 — PDF Sec. 4):</strong><br/>' +
          '1. Once we have a single scalar channel (Grayscale or Saturation), how do we pick the cutoff threshold automatically? With <strong>Otsu&rsquo;s method (1979)</strong>.<br/>' +
          '2. Look at the bimodal histogram: pixels naturally form two peaks &mdash; Background (&mu;<sub>0</sub>) and Gemstone (&mu;<sub>1</sub>).<br/>' +
          '3. Otsu sweeps every candidate threshold <em>t</em> and selects <em>t*</em> that maximizes the <strong>between-class variance</strong> &sigma;<sub>B</sub><sup>2</sup>(t) = &omega;<sub>0</sub>(t)&omega;<sub>1</sub>(t)(&mu;<sub>0</sub>(t) &minus; &mu;<sub>1</sub>(t))<sup>2</sup> &mdash; placing the cut right in the valley.<br/>' +
          '4. It is completely <strong>non-parametric</strong> and <strong>unsupervised</strong> (zero training needed).',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Background Segmentation (Sec. 4)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">How <span class="gradient-emerald">Otsu&rsquo;s Thresholding</span> Works</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">Unsupervised · Non-Parametric</span>
            </div>
          </div>

          <div class="slide-body" style="gap:24px; justify-content:center;">
            <div class="split-55-45 flex-1" style="gap:28px; align-items:stretch;">
              <!-- Left: Visual Bimodal Histogram Example + Equation -->
              <div class="stack-md" style="gap:20px;">
                <div class="card card-accent-emerald flex-1" style="padding:22px 24px; display:flex; align-items:center;" data-anim="fade-up" data-delay="160">
                  <svg viewBox="0 0 820 350" width="100%" height="100%" aria-label="Otsu bimodal histogram thresholding diagram">
                    <defs>
                      <linearGradient id="otsuBgFill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="rgba(56,189,248,0.50)" />
                        <stop offset="100%" stop-color="rgba(56,189,248,0.05)" />
                      </linearGradient>
                      <linearGradient id="otsuFgFill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="rgba(16,185,129,0.55)" />
                        <stop offset="100%" stop-color="rgba(16,185,129,0.05)" />
                      </linearGradient>
                    </defs>

                    <!-- Axes -->
                    <line x1="66" y1="286" x2="778" y2="286" stroke="rgba(148,163,184,0.45)" stroke-width="2" />
                    <line x1="66" y1="34" x2="66" y2="286" stroke="rgba(148,163,184,0.45)" stroke-width="2" />

                    <!-- Background Peak (Left) -->
                    <path d="M 80 286 C 128 282, 165 72, 232 72 C 298 72, 338 250, 412 260 L 412 286 Z"
                          fill="url(#otsuBgFill)" stroke="#38bdf8" stroke-width="3" data-anim="fade-in" data-delay="200" />

                    <!-- Gemstone Peak (Right) -->
                    <path d="M 412 260 C 488 252, 535 58, 608 58 C 682 58, 718 278, 764 286 L 412 286 Z"
                          fill="url(#otsuFgFill)" stroke="#10b981" stroke-width="3" data-anim="fade-in" data-delay="280" />

                    <!-- Mean Markers -->
                    <line x1="232" y1="72" x2="232" y2="286" stroke="rgba(125,211,252,0.45)" stroke-width="2" stroke-dasharray="5 5" />
                    <text x="232" y="52" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-sans)" font-size="22" font-weight="700">Background (&mu;&#x2080;)</text>

                    <line x1="608" y1="58" x2="608" y2="286" stroke="rgba(110,231,183,0.45)" stroke-width="2" stroke-dasharray="5 5" />
                    <text x="608" y="42" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-sans)" font-size="22" font-weight="700">Gemstone (&mu;&#x2081;)</text>

                    <!-- Optimal Threshold t* in the Valley -->
                    <line x1="412" y1="36" x2="412" y2="294" stroke="#f59e0b" stroke-width="4" stroke-dasharray="8 6" data-anim="draw-svg" data-delay="360" />
                    <rect x="336" y="128" width="152" height="44" rx="12" fill="#1c160e" stroke="#f59e0b" stroke-width="2.2" data-anim="fade-up" data-delay="440" />
                    <text x="412" y="157" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="21" font-weight="700">Optimal t*</text>

                    <!-- Axis Labels -->
                    <text x="240" y="324" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="19" font-weight="600">&le; t* &rarr; Mask = 0</text>
                    <text x="595" y="324" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="19" font-weight="600">&gt; t* &rarr; Mask = 1</text>
                    <text x="34" y="164" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="18" transform="rotate(-90 34 164)">Pixel Count</text>
                  </svg>
                </div>

                <!-- Otsu Equation Box -->
                <div class="card card-accent-gold" style="padding:22px 28px; text-align:center;" data-anim="fade-up" data-delay="320">
                  <div class="card-label text-gold" style="font-size:18px; margin-bottom:8px;">Maximize Between-Class Variance</div>
                  <div style="font-family:var(--font-mono); font-size:28px; font-weight:700; color:var(--text-primary);">
                    &sigma;<sub>B</sub><sup>2</sup>(t) = &omega;<sub>0</sub>(t)&middot;&omega;<sub>1</sub>(t)&middot;(&mu;<sub>0</sub>(t) &minus; &mu;<sub>1</sub>(t))<sup>2</sup>
                  </div>
                </div>
              </div>

              <!-- Right: 4 Crisp Bullets -->
              <div class="card card-accent-emerald" data-anim="fade-left" data-delay="240"
                   style="padding:36px 36px; display:flex; flex-direction:column; justify-content:center; gap:26px;">
                <div class="section-heading" style="font-size:34px;">Core Idea</div>
                <ul class="bullet-list" style="gap:24px;">
                  <li style="font-size:29px;">Builds a 1D histogram of stone vs. backdrop.</li>
                  <li style="font-size:29px;">Sweeps every threshold <code>t</code> across pixel values.</li>
                  <li style="font-size:29px;">Picks <code>t*</code> maximizing between-class variance.</li>
                  <li style="font-size:29px;">Places cutoff cleanly in the histogram valley.</li>
                </ul>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S14 · Paper's Dual-Channel 11-Step Otsu Overview (40s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s09-paper-otsu-flow',
        title: "Paper's Dual-Channel 11-Step Otsu",
        breadcrumb: '11-Step Overview',
        speaker: 'speaker1',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>Talking Points (40s · Speaker 1):</strong><br/>' +
          '1. Here is the complete overview of Chow &amp; Reyes-Aldasoro&rsquo;s 11-step dual-channel Otsu pipeline before we unpack each step in detail.<br/>' +
          '2. Raw RGB enters the oracle class lookup, splits into Grayscale (&sigma;=2, disk(8)) or HSV Saturation (&sigma;=5, disk(9)), runs Otsu + corner-flip + hole fill + closing, and converges into Steps 7&ndash;11.<br/>' +
          '3. Next, let&rsquo;s walk through every single step (1&ndash;11) and see where this pipeline succeeds and breaks.',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Reference Paper (Sec. 2.2.1)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Paper&rsquo;s Dual-Channel 11-Step Otsu</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">16 Grayscale</span>
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">52 Saturation</span>
            </div>
          </div>

          <div class="slide-body" style="gap:26px;">
            <div class="card flex-1" style="padding:24px 22px; display:flex; align-items:center;">
              <svg viewBox="0 0 1640 360" width="100%" height="100%" aria-label="Dual-channel 11-step Otsu segmentation flowchart">
                <defs>
                  <marker id="s09ArrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
                  </marker>
                  <marker id="s09ArrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                  </marker>
                  <marker id="s09ArrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
                  </marker>
                </defs>

                <!-- Input -->
                <g data-anim="fade-right" data-delay="120">
                  <rect x="10" y="122" width="150" height="116" rx="16" fill="#0f172a" stroke="rgba(148,163,184,0.5)" stroke-width="2" />
                  <text x="85" y="168" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16" font-weight="700">INPUT</text>
                  <text x="85" y="206" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="24" font-weight="700">Raw RGB</text>
                </g>

                <!-- Oracle Branch Switch -->
                <path d="M 160 180 L 198 180" fill="none" stroke="#94a3b8" stroke-width="2.6" marker-end="url(#s09ArrSlate)" data-anim="draw-svg" data-delay="180" data-duration="420" />
                <g data-anim="pulse-node" style="transform-origin:304px 180px;">
                  <rect x="206" y="110" width="196" height="140" rx="16" fill="#1f0d16" stroke="#f43f5e" stroke-width="2.4" stroke-dasharray="6 4" />
                  <text x="304" y="152" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="17" font-weight="700">ORACLE!</text>
                  <text x="304" y="190" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="23" font-weight="700">Class Lookup</text>
                  <text x="304" y="224" text-anchor="middle" fill="#fecdd3" font-family="var(--font-mono)" font-size="16">Leaks label</text>
                </g>

                <!-- Split Paths -->
                <path d="M 402 152 C 436 152, 436 86, 470 86" fill="none" stroke="#38bdf8" stroke-width="2.8" marker-end="url(#s09ArrBlue)" data-anim="draw-svg" data-delay="260" data-duration="520" />
                <path d="M 402 208 C 436 208, 436 274, 470 274" fill="none" stroke="#10b981" stroke-width="2.8" marker-end="url(#s09ArrGreen)" data-anim="draw-svg" data-delay="300" data-duration="520" />

                <!-- Branch A -->
                <g data-anim="fade-up" data-delay="260">
                  <rect x="478" y="20" width="600" height="132" rx="16" fill="rgba(56,189,248,0.11)" stroke="#38bdf8" stroke-width="2" />
                  <text x="504" y="64" fill="#7dd3fc" font-family="var(--font-mono)" font-size="18" font-weight="700">BRANCH A · GRAYSCALE (16 CLASSES)</text>
                  <text x="504" y="102" fill="#f8fafc" font-family="var(--font-display)" font-size="22" font-weight="600">Diamond, Bloodstone, Pyrope</text>
                  <text x="504" y="134" fill="#cbd5e1" font-family="var(--font-mono)" font-size="18">Gauss(&sigma;=2) &rarr; Otsu + Flip &rarr; Fill + disk(8)</text>
                </g>

                <!-- Branch B -->
                <g data-anim="fade-up" data-delay="340">
                  <rect x="478" y="208" width="600" height="132" rx="16" fill="rgba(16,185,129,0.11)" stroke="#10b981" stroke-width="2" />
                  <text x="504" y="252" fill="#6ee7b7" font-family="var(--font-mono)" font-size="18" font-weight="700">BRANCH B · HSV SATURATION (52 CLASSES)</text>
                  <text x="504" y="290" fill="#f8fafc" font-family="var(--font-display)" font-size="22" font-weight="600">Turquoise, Emerald, Citrine, Ruby</text>
                  <text x="504" y="322" fill="#cbd5e1" font-family="var(--font-mono)" font-size="18">Gauss(&sigma;=5) &rarr; Otsu + Flip &rarr; Fill + disk(9)</text>
                </g>

                <!-- Converge Paths -->
                <path d="M 1078 86 C 1112 86, 1112 158, 1146 158" fill="none" stroke="#38bdf8" stroke-width="2.8" marker-end="url(#s09ArrBlue)" data-anim="draw-svg" data-delay="440" data-duration="520" />
                <path d="M 1078 274 C 1112 274, 1112 202, 1146 202" fill="none" stroke="#10b981" stroke-width="2.8" marker-end="url(#s09ArrGreen)" data-anim="draw-svg" data-delay="480" data-duration="520" />

                <!-- Shared Tail -->
                <g data-anim="fade-up" data-delay="440">
                  <rect x="1154" y="88" width="248" height="184" rx="16" fill="#0f172a" stroke="#a855f7" stroke-width="2" />
                  <rect x="1154" y="88" width="248" height="184" rx="16" fill="rgba(168,85,247,0.11)" />
                  <text x="1278" y="130" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="17" font-weight="700">STEPS 7&ndash;10</text>
                  <text x="1278" y="172" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="19">Remove &lt;301 px</text>
                  <text x="1278" y="208" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="19">Fill &rarr; Erode 2&times;2</text>
                  <text x="1278" y="244" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="19">Final Fill</text>
                </g>

                <!-- Output -->
                <path d="M 1402 180 L 1440 180" fill="none" stroke="#10b981" stroke-width="2.8" marker-end="url(#s09ArrGreen)" data-anim="draw-svg" data-delay="560" data-duration="420" />
                <g data-anim="fade-left" data-delay="520">
                  <rect x="1448" y="114" width="182" height="132" rx="16" fill="#0b1a1d" stroke="#10b981" stroke-width="2.2" />
                  <text x="1539" y="156" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="17" font-weight="700">STEP 11</text>
                  <text x="1539" y="194" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="24" font-weight="700">Masked RGB</text>
                  <text x="1539" y="226" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="17">bg = (0,0,0)</text>
                </g>
              </svg>
            </div>

            <div class="callout-banner callout-sapphire" data-anim="reveal-wipe" data-delay="520" style="padding:18px 28px;">
              <div class="callout-text" style="font-size:24px;">
                <strong>Next:</strong> <span>Step-by-step breakdown of all 11 operations and their exact failure modes.</span>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S15 · 11-Step Pipeline: Steps 1–6 Visual Walkthrough (40s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s10-otsu-steps-1-6',
        title: '11-Step Pipeline: Steps 1–6 (Mask Creation)',
        breadcrumb: 'Steps 1–6',
        speaker: 'speaker1',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>Talking Points (40s · Speaker 1 — PDF Sec. 5, Steps 1–6):</strong><br/>' +
          '1. Point directly at the two rows: <strong>Alexandrite (Grayscale, mask flipped)</strong> on top and <strong>Amazonite (Saturation, not flipped)</strong> on bottom.<br/>' +
          '2. <strong>Steps 1–2 (Channel + Blur &sigma;=2/5):</strong> Convert to 1 channel and smooth shiny facets so Otsu doesn&rsquo;t shatter the stone.<br/>' +
          '3. <strong>Steps 3–4 (Otsu + 20&times;20 Flip):</strong> Notice Alexandrite starts inverted (black heart on white) and Step 4 flips it; Amazonite is already upright.<br/>' +
          '4. <strong>Steps 5–6 (Fill Holes + Closing disk 8/9):</strong> Step 5 seals interior reflections; Step 6 smooths edges (though Amazonite&rsquo;s wide top-right glare notch remains wider than disk 9).',
        html: `
          <div class="slide-header" style="margin-bottom:18px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · 11-Step Visual Walkthrough (Part 1)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Steps 1&ndash;6: Mask Creation</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">Original &rarr; Steps 1&ndash;6</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px;">
            <div class="media-frame flex-1" data-anim="fade-up" data-delay="160">
              <div class="media-frame-viewport" style="background:#ffffff; padding:12px 16px;">
                <img src="assets/segmentation_study/otsu_steps_1_6_both.png"
                     alt="Original image followed by Steps 1 to 6 for Alexandrite (Grey-level) and Amazonite (Saturation)"
                     style="width:100%; height:100%; object-fit:contain;" />
              </div>
            </div>

            <div class="grid-3" data-anim="stagger" data-delay="280" style="gap:18px; flex-shrink:0;">
              <div class="card card-compact card-accent-sapphire" style="padding:18px 22px;">
                <div class="card-label text-sapphire" style="font-size:17px;">Steps 1&ndash;2</div>
                <div class="body-text" style="font-size:24px; margin-top:6px;">Single channel + Gaussian blur smooths facets.</div>
              </div>
              <div class="card card-compact card-accent-gold" style="padding:18px 22px;">
                <div class="card-label text-gold" style="font-size:17px;">Steps 3&ndash;4</div>
                <div class="body-text" style="font-size:24px; margin-top:6px;">Otsu binarizes; corner-flip fixes Alexandrite.</div>
              </div>
              <div class="card card-compact card-accent-emerald" style="padding:18px 22px;">
                <div class="card-label text-emerald" style="font-size:17px;">Steps 5&ndash;6</div>
                <div class="body-text" style="font-size:24px; margin-top:6px;">Fill seals holes; closing smooths borders.</div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S16 · 11-Step Pipeline: Steps 7–11 Visual Walkthrough (35s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s11-otsu-steps-7-11',
        title: '11-Step Pipeline: Steps 7–11 (Mask Cleanup)',
        breadcrumb: 'Steps 7–11',
        speaker: 'speaker1',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>Talking Points (35s · Speaker 1 — PDF Sec. 5, Steps 7–11):</strong><br/>' +
          '1. Now follow the exact cleanup stages from Step 7 to the final masked RGB stone in Step 11.<br/>' +
          '2. <strong>Step 7 (Remove &lt;301 px):</strong> Deletes dust and tweezer specs while keeping all real stones.<br/>' +
          '3. <strong>Steps 8–10 (Fill &rarr; 2&times;2 Erosion &rarr; Fill):</strong> Shaves ~1 px off the border to remove background halos left by blur, then safety-fills any pinholes.<br/>' +
          '4. <strong>Step 11 (Apply Mask):</strong> Zeroes background to (0,0,0) — compare directly with the original image on the left!',
        html: `
          <div class="slide-header" style="margin-bottom:18px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · 11-Step Visual Walkthrough (Part 2)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Steps 7&ndash;11: Cleanup &amp; Final Mask</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">Original &rarr; Steps 7&ndash;11</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px;">
            <div class="media-frame flex-1" data-anim="fade-up" data-delay="160">
              <div class="media-frame-viewport" style="background:#ffffff; padding:12px 16px;">
                <img src="assets/segmentation_study/otsu_steps_7_11_both.png"
                     alt="Original image followed by Steps 7 to 11 for Alexandrite (Grey-level) and Amazonite (Saturation)"
                     style="width:100%; height:100%; object-fit:contain;" />
              </div>
            </div>

            <div class="grid-3" data-anim="stagger" data-delay="280" style="gap:18px; flex-shrink:0;">
              <div class="card card-compact card-accent-emerald" style="padding:18px 22px;">
                <div class="card-label text-emerald" style="font-size:17px;">Steps 7&ndash;8</div>
                <div class="body-text" style="font-size:24px; margin-top:6px;">Remove &lt;301 px dust and re-fill cavities.</div>
              </div>
              <div class="card card-compact card-accent-amethyst" style="padding:18px 22px;">
                <div class="card-label text-amethyst" style="font-size:17px;">Steps 9&ndash;10</div>
                <div class="body-text" style="font-size:24px; margin-top:6px;">2&times;2 erosion shaves halos + safety fill.</div>
              </div>
              <div class="card card-compact card-accent-sapphire" style="padding:18px 22px;">
                <div class="card-label text-sapphire" style="font-size:17px;">Step 11</div>
                <div class="body-text" style="font-size:24px; margin-top:6px;">Applies mask: background set to <code>(0,0,0)</code>.</div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S17 · The Full 11-Step Process: A to Z (25s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-s12-otsu-full-process',
        title: 'The Full 11-Step Process (A to Z)',
        breadcrumb: 'Full Process A–Z',
        speaker: 'speaker1',
        duration: 0.42,
        durationSec: 25,
        notes:
          '<strong>Talking Points (25s · Speaker 1 — Full A-to-Z Summary):</strong><br/>' +
          '1. Here is the entire 11-step process from A to Z in one unified view for both pipelines (Grayscale Alexandrite and Saturation Amazonite).<br/>' +
          '2. When the channel and studio lighting cooperate, the pipeline produces crisp masks &mdash; now let&rsquo;s see what happens when real test images break these assumptions!',
        html: `
          <div class="slide-header" style="margin-bottom:16px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Complete Baseline Pipeline</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">The Full 11-Step Process (A to Z)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">Alexandrite (Gray)</span>
              <span class="pill pill-emerald" style="font-size:18px; padding:8px 18px;">Amazonite (Sat)</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="media-frame flex-1" data-anim="fade-up" data-delay="160">
              <div class="media-frame-viewport" style="background:#ffffff; padding:10px 14px;">
                <img src="assets/segmentation_study/otsu_11steps_full.png"
                     alt="Complete 11-step Otsu segmentation pipeline from A to Z for Alexandrite and Amazonite"
                     style="width:100%; height:100%; object-fit:contain;" />
              </div>
              <div class="media-frame-caption" style="font-size:20px; padding:10px 18px;">
                <strong>End-to-End Baseline Progression:</strong> <span>Clean masks when channel &amp; backdrop align &mdash; next, real test failures.</span>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S17 · Baseline Segmentation Failure Cases (45s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-09-failures',
        title: 'Baseline Failure Modes (Test Set)',
        breadcrumb: 'Failure Cases',
        speaker: 'speaker1',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Talking Points (45s · Speaker 1 — Fig. 1, COMPAT="repo"):</strong><br/>' +
          '1. Running the authors&rsquo; exact repository pipeline (<code>COMPAT="repo"</code>) on the test set exposes real failure modes.<br/>' +
          '2. <strong>Total Failure (<code>amber_28</code>):</strong> The amber stones were erased and the background was kept! In the authors&rsquo; repo code, summing four binary corner masks inverted the polarity (whereas the corner-averaging formula written in the paper would not have). Because multiple stones touch the image corners, the &ldquo;corners = background&rdquo; assumption breaks down.<br/>' +
          '3. <strong>Partial Failures:</strong> Pale/grey stones (<code>Jasper</code>, <code>Quartz Lemon</code>) lose most of their body, while transparent (<code>Zircon</code>) and metallic (<code>Pyrite</code>) gems suffer large internal holes.',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Baseline Failure Audit (Test Set)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Baseline Failure Modes (<code>COMPAT=&quot;repo&quot;</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-ruby" style="font-size:18px; padding:8px 18px;">Real Test Failures</span>
            </div>
          </div>

          <div class="slide-body split-55-45" style="gap:28px; align-items:stretch;">
            <div class="media-frame" data-anim="fade-up" data-delay="180" style="height:100%;">
              <div class="media-frame-viewport" style="background:#ffffff; padding:8px;">
                <img src="assets/segmentation_study/fig1_segmentation_failures.png" alt="5 failure cases: Amber, Jasper, Quartz Lemon, Zircon, Pyrite" style="object-fit:contain; max-height:100%;" />
              </div>
              <div class="media-frame-caption" style="font-size:18px; padding:10px 16px;">
                <strong>Original | Saturation Mask | Result:</strong> Total inversion on Amber; severe body loss below.
              </div>
            </div>

            <div class="card card-accent-ruby" data-anim="fade-left" data-delay="260"
                 style="padding:34px 32px; display:flex; flex-direction:column; justify-content:center; gap:24px;">
              <div class="section-heading" style="font-size:32px;">Why Baseline Breaks</div>
              <ul class="bullet-list" style="gap:22px;">
                <li style="font-size:29px;"><strong>Total failure (<code>amber_28</code>):</strong> Stones erased; background kept.</li>
                <li style="font-size:29px;"><strong>Corner-flip bug:</strong> Corner stones break repo flip logic.</li>
                <li style="font-size:29px;"><strong>Pale stones:</strong> Jasper and Quartz Lemon lose body.</li>
                <li style="font-size:29px;"><strong>Glare &amp; transparency:</strong> Zircon and Pyrite leave big holes.</li>
              </ul>
            </div>
          </div>
        `
      },

      /* ====================================================================
         S18 · Critique of Fixed Class Rules (Bridge to Contribution) (40s · Speaker 1)
         ==================================================================== */
      {
        id: 'act1-seg-10-class-rule-critique',
        title: 'Fixed Class Rules Fail Per Image',
        breadcrumb: 'Class-Rule Critique',
        speaker: 'speaker1',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>Talking Points (40s · Speaker 1 — Fig. 4, Bridge to Act III Contribution):</strong><br/>' +
          '1. Here is the smoking gun that bridges directly to our contribution: look at <code>Quartz Lemon</code> and <code>Jasper</code>.<br/>' +
          '2. Both classes are statically assigned to <strong>Saturation</strong> in the paper &mdash; yet on these individual test images, <strong>Grayscale</strong> produces a dramatically cleaner stone!<br/>' +
          '3. This proves two things at once: (a) static class-level routing leaks test labels, AND (b) it is suboptimal per photo because lighting varies image by image.<br/>' +
          '4. In Act II we reproduce the paper&rsquo;s ML/DL results, and in Act III we replace this static rule with our 100% label-free adaptive dual-pipeline!',
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act I · Bridge to Our Contribution</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Fixed Class Rules Fail Per Image</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="200">
              <span class="pill pill-gold" style="font-size:18px; padding:8px 18px;">Motivates Act III</span>
            </div>
          </div>

          <div class="slide-body split-60-40" style="gap:28px; align-items:stretch;">
            <div class="media-frame" data-anim="fade-up" data-delay="180" style="height:100%;">
              <div class="media-frame-viewport" style="background:#ffffff; padding:12px;">
                <img src="assets/segmentation_study/fig4_class_rule_limitation.png" alt="Quartz Lemon and Jasper: Grayscale beats paper Saturation class rule" style="object-fit:contain; max-height:100%;" />
              </div>
              <div class="media-frame-caption" style="font-size:18px; padding:12px 18px;">
                <strong>Original | Grayscale (Better) | Saturation (Paper Rule):</strong> Per-image lighting overrides class rules.
              </div>
            </div>

            <div class="card card-accent-gold" data-anim="fade-left" data-delay="260"
                 style="padding:36px 34px; display:flex; flex-direction:column; justify-content:center; gap:26px;">
              <div class="section-heading" style="font-size:32px;">Why We Built Pillar 1</div>
              <ul class="bullet-list" style="gap:24px;">
                <li style="font-size:29px;"><strong>Locked rule:</strong> Paper forces both classes into Saturation.</li>
                <li style="font-size:29px;"><strong>Image reality:</strong> Grayscale clearly wins on these photos.</li>
                <li style="font-size:29px;"><strong>Double flaw:</strong> Leaks test labels and hurts accuracy.</li>
                <li style="font-size:29px;"><strong>Our solution:</strong> Adaptive, label-free per-image selection.</li>
              </ul>
            </div>
          </div>
        `
      }
    ]
  });
})();
