/* ==========================================================================
   ACT III — Our Two-Pillar Contribution (21 Slides)
   Pillar 1 (7 Slides · Speaker 1: Sherif Emad Naem):
     100% Label-Free Blind Dual-Pipeline, 3-Layer Quality Gate (Overview + L1/L2/L3),
     Code Spotlight, Visual Proof & Handoff
   Pillar 2 (14 Slides · Speaker 2: Mina Shohdy ElHanash):
     11 Black-Box Function Slides + 3 Visual Proof Slides
     (Leakage-Free Audit, Fine-Tuned CNNs, 50/50 Soft-Vote & Live Demo)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Helper: Consistent, Room-Readable Black-Box Function Slide Builder
     ------------------------------------------------------------------------ */
  function makeBlackBoxSlide(cfg) {
    const codeHtml = window.GemDeck.Code.html({
      title: cfg.codeTitle,
      lang: 'Python',
      anim: 'fade-right',
      highlightColor: cfg.accent || 'amethyst',
      highlightLines: cfg.highlightLines || [1],
      annotations: cfg.annotations || {},
      code: cfg.code
    });

    const pillClass = cfg.pillClass || 'pill-amethyst';

    return {
      id: cfg.id,
      title: cfg.title,
      breadcrumb: cfg.breadcrumb,
      speaker: 'speaker2',
      duration: cfg.duration || 0.5,
      durationSec: cfg.durationSec || 30,
      notes: cfg.notes,
      html: `
        <div class="slide-header">
          <div class="slide-header-main">
            <div class="eyebrow" data-anim="fade-right" data-delay="60">${cfg.eyebrow}</div>
            <h2 class="slide-title" data-anim="fade-up" data-delay="120">${cfg.title}</h2>
          </div>
          <div class="slide-header-aside">
            <span class="pill ${pillClass}" style="font-size:18px;" data-anim="fade-left" data-delay="180">${cfg.pillText}</span>
          </div>
        </div>

        <div class="slide-body" style="gap:24px; justify-content:center;">
          <!-- Top Row: Horizontal Black-Box Flow (Inputs -> Function -> Outputs) -->
          <div style="display:grid; grid-template-columns:1fr 38px 1.25fr 38px 1fr; gap:14px; align-items:stretch;" data-anim="stagger" data-delay="180" data-stagger="70">
            <div class="card card-accent-sapphire" style="display:flex; flex-direction:column; justify-content:center; padding:28px 30px; gap:12px;">
              <div class="card-label text-sapphire" style="font-size:22px;">01 &middot; Inputs</div>
              <p class="body-text" style="font-size:30px; line-height:1.32; color:var(--text-primary); font-weight:500;">${cfg.inputs}</p>
            </div>

            <div style="display:flex; align-items:center; justify-content:center; color:#38bdf8; font-size:38px; font-weight:700;" aria-hidden="true">&rarr;</div>

            <div class="card card-accent-amethyst" style="display:flex; flex-direction:column; justify-content:center; padding:28px 32px; gap:12px; box-shadow:0 0 28px rgba(168,85,247,0.14);">
              <div class="card-label text-amethyst" style="font-size:22px;">02 &middot; Black-Box Function</div>
              <p class="body-text" style="font-size:30px; line-height:1.32; color:var(--text-primary); font-weight:600;">${cfg.does}</p>
            </div>

            <div style="display:flex; align-items:center; justify-content:center; color:#10b981; font-size:38px; font-weight:700;" aria-hidden="true">&rarr;</div>

            <div class="card card-accent-emerald" style="display:flex; flex-direction:column; justify-content:center; padding:28px 30px; gap:12px;">
              <div class="card-label text-emerald" style="font-size:22px;">03 &middot; Outputs</div>
              <p class="body-text" style="font-size:30px; line-height:1.32; color:var(--text-primary); font-weight:500;">${cfg.outputs}</p>
            </div>
          </div>

          <!-- Bottom Row: Compact Implemented Code Reference + Tailored Visual Diagram -->
          ${cfg.visualSvg ? `
          <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
            <div>${codeHtml}</div>
            <div class="card card-compact" style="padding:16px 20px; background:#060911;">
              ${cfg.visualSvg}
            </div>
          </div>
          ` : `
          <div style="width:100%;" data-anim="fade-up" data-delay="320">
            ${codeHtml}
          </div>
          `}
        </div>
      `
    };
  }

  /* ------------------------------------------------------------------------
     S13 Parallel Blind Dual-Pipeline Architecture SVG (Room-Readable Scale)
     ------------------------------------------------------------------------ */
  const s13DualPipelineSvg = `
    <div class="pipeline-stage">
      <svg viewBox="0 0 1640 340" preserveAspectRatio="xMidYMid meet" aria-label="100% Label-Free Blind Dual-Pipeline Architecture">
        <defs>
          <marker id="act3-arr-sap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker id="act3-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
          <marker id="act3-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
          <marker id="act3-arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
          </marker>
        </defs>

        <!-- Animated Edges -->
        <path d="M 244 170 C 282 170, 282 86, 326 86" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"
              marker-end="url(#act3-arr-sap)" data-anim="draw-svg" data-delay="180" data-duration="620" />
        <path d="M 244 170 C 282 170, 282 254, 326 254" fill="none" stroke="#10b981" stroke-width="3.2" stroke-linecap="round"
              marker-end="url(#act3-arr-em)" data-anim="draw-svg" data-delay="220" data-duration="620" />

        <path d="M 656 86 C 698 86, 698 152, 742 152" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"
              marker-end="url(#act3-arr-gold)" data-anim="draw-svg" data-delay="360" data-duration="620" />
        <path d="M 656 254 C 698 254, 698 188, 742 188" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"
              marker-end="url(#act3-arr-gold)" data-anim="draw-svg" data-delay="400" data-duration="620" />

        <path d="M 1076 170 L 1138 170" fill="none" stroke="#10b981" stroke-width="3.4" stroke-linecap="round"
              marker-end="url(#act3-arr-em)" data-anim="draw-svg" data-delay="520" data-duration="540" />
        <path d="M 1378 170 L 1432 170" fill="none" stroke="#a855f7" stroke-width="3.4" stroke-linecap="round"
              marker-end="url(#act3-arr-am)" data-anim="draw-svg" data-delay="620" data-duration="540" />

        <!-- Stage 1: Raw RGB Input -->
        <g data-anim="fade-up" data-delay="80">
          <rect x="12" y="102" width="232" height="136" rx="18" fill="#0d1424" stroke="rgba(148,163,184,0.48)" stroke-width="2" />
          <rect x="12" y="102" width="232" height="136" rx="18" fill="rgba(148,163,184,0.09)" />
          <text x="128" y="138" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16" font-weight="600" letter-spacing="0.08em">INPUT · BLIND</text>
          <text x="128" y="178" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="25" font-weight="700">Raw Photo</text>
          <text x="128" y="212" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-sans)" font-size="18">Zero label input</text>
        </g>

        <!-- Branch A: Grayscale 11-Step Otsu -->
        <g data-anim="fade-up" data-delay="180">
          <rect x="330" y="18" width="326" height="136" rx="18" fill="#0d1424" stroke="#38bdf8" stroke-width="2" />
          <rect x="330" y="18" width="326" height="136" rx="18" fill="rgba(56,189,248,0.11)" />
          <text x="493" y="54" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="16" font-weight="600" letter-spacing="0.08em">BRANCH A · GRAYSCALE</text>
          <text x="493" y="94" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="25" font-weight="700">11-Step Gray Otsu</text>
          <text x="493" y="128" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="18">σ = 2.0 · disk(8)</text>
        </g>

        <!-- Branch B: HSV Saturation 11-Step Otsu -->
        <g data-anim="fade-up" data-delay="240">
          <rect x="330" y="186" width="326" height="136" rx="18" fill="#0d1424" stroke="#10b981" stroke-width="2" />
          <rect x="330" y="186" width="326" height="136" rx="18" fill="rgba(16,185,129,0.11)" />
          <text x="493" y="222" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="16" font-weight="600" letter-spacing="0.08em">BRANCH B · SATURATION</text>
          <text x="493" y="262" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="25" font-weight="700">11-Step Sat Otsu</text>
          <text x="493" y="296" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="18">σ = 5.0 · disk(9)</text>
        </g>

        <!-- Focal Node: 3-Layer Quality Gate -->
        <g data-anim="pulse-node" style="transform-origin:910px 170px;">
          <rect x="746" y="84" width="330" height="172" rx="20" fill="#131926" stroke="#f59e0b" stroke-width="2.6" />
          <rect x="746" y="84" width="330" height="172" rx="20" fill="rgba(245,158,11,0.14)" />
          <text x="911" y="122" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="16" font-weight="700" letter-spacing="0.09em">ZERO-LABEL SELECTOR</text>
          <text x="911" y="166" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="27" font-weight="700">3-Layer Quality Gate</text>
          <text x="911" y="202" text-anchor="middle" fill="#fde68a" font-family="var(--font-mono)" font-size="18">L1 Sanity · L2 Score Q</text>
          <text x="911" y="232" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-sans)" font-size="18">L3 GrabCut Fail-Safe</text>
        </g>

        <!-- Stage 4: Tight Bounding-Box Crop -->
        <g data-anim="fade-up" data-delay="380">
          <rect x="1142" y="102" width="236" height="136" rx="18" fill="#0d1424" stroke="#10b981" stroke-width="2" />
          <rect x="1142" y="102" width="236" height="136" rx="18" fill="rgba(16,185,129,0.12)" />
          <text x="1260" y="138" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="16" font-weight="600" letter-spacing="0.08em">MASK + CROP</text>
          <text x="1260" y="178" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="24" font-weight="700">Tight BBox</text>
          <text x="1260" y="212" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="18">+10% · 224×224</text>
        </g>

        <!-- Stage 5: Pillar 2 Unfrozen CNN -->
        <g data-anim="fade-up" data-delay="460">
          <rect x="1436" y="102" width="192" height="136" rx="18" fill="#0d1424" stroke="#a855f7" stroke-width="2" />
          <rect x="1436" y="102" width="192" height="136" rx="18" fill="rgba(168,85,247,0.13)" />
          <text x="1532" y="138" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="16" font-weight="600" letter-spacing="0.08em">PILLAR 2</text>
          <text x="1532" y="178" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="24" font-weight="700">CNN Vote</text>
          <text x="1532" y="212" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-sans)" font-size="18">ResNet + EffNet</text>
        </g>
      </svg>
    </div>
  `;

  /* ------------------------------------------------------------------------
     S14 Overview: 3-Layer Quality Gate Decision Flow Pipeline
     ------------------------------------------------------------------------ */
  const s14OverviewPipelineHtml = window.GemDeck.Pipeline.html({
    width: 1640,
    height: 146,
    nodes: [
      { x: 10,   y: 16, w: 332, h: 114, tag: 'INPUT',   title: 'Dual-Otsu Masks',   sub: 'Gray (A) + Sat (B)',     accent: 'slate' },
      { x: 432,  y: 16, w: 344, h: 114, tag: 'LAYER 1', title: 'Sanity Bounds',     sub: 'Area 3–92% · Edge ≤35%', accent: 'sapphire' },
      { x: 866,  y: 16, w: 344, h: 114, tag: 'LAYER 2', title: 'Physics Score Q',   sub: 'ΔE + Sobel + Solidity',  accent: 'emerald', pulse: true },
      { x: 1300, y: 16, w: 330, h: 114, tag: 'LAYER 3', title: 'GrabCut Fallback',  sub: '0 / 284 test triggers',  accent: 'gold' }
    ],
    edges: [
      { d: 'M 342 73 L 432 73',   accent: 'sapphire' },
      { d: 'M 776 73 L 866 73',   accent: 'emerald' },
      { d: 'M 1210 73 L 1300 73', accent: 'gold' }
    ]
  });

  /* ------------------------------------------------------------------------
     S14b Code Spotlight: Quality Score & Blind Selector
     ------------------------------------------------------------------------ */
  const s14QualityCodeHtml = window.GemDeck.Code.html({
    title: 'blind_quality_gate.py',
    lang: 'Python',
    anim: 'fade-right',
    highlightColor: 'emerald',
    highlightLines: [3, 6, 9, 13, 15],
    annotations: {
      3: 'CIELAB Delta-E',
      6: '1-px Sobel edge',
      9: 'Main solidity',
      13: 'Blind selection',
      15: 'L3 fail-safe'
    },
    code: `def _quality_score(mask, lab, gmag, gp95):
    delta_e = np.linalg.norm(lab[mask].mean(0) - lab[~mask].mean(0))
    s_contrast = np.clip(delta_e / 100.0, 0.0, 1.0)

    perim = mask & ~morphology.erosion(mask, np.ones((3, 3), bool))
    s_edge = np.clip(gmag[perim].mean() / (gp95 + 1e-7), 0.0, 1.0)

    main = max(regionprops(label(mask, 2)), key=lambda p: p.area)
    s_solid = np.clip(main.solidity, 0, 1) * (main.area / mask.sum())
    return (s_contrast + s_edge + s_solid) / 3.0

ok_a, ok_b = _sanity_pass(mask_a), _sanity_pass(mask_b)
if ok_a and (not ok_b or sc_a > sc_b): win = mask_a
elif ok_b: win = mask_b
else:      win = _grabcut_fallback(rgb)`
  });

  /* ------------------------------------------------------------------------
     S16a Full-Width Backbone Unfreezing Comparison SVG (Room-Readable Scale)
     ------------------------------------------------------------------------ */
  const s16UnfreezeSvg = `
    <div class="pipeline-stage">
      <svg viewBox="0 0 1560 540" preserveAspectRatio="xMidYMid meet" aria-label="Frozen Baseline vs Selective Backbone Unfreezing">
        <!-- Row 1: Paper Frozen ResNet-50 -->
        <g data-anim="fade-up" data-delay="100">
          <rect x="10" y="10" width="1540" height="148" rx="18" fill="rgba(15,22,38,0.78)" stroke="rgba(244,63,94,0.4)" stroke-width="1.8" />
          <text x="36" y="48" fill="#fda4af" font-family="var(--font-mono)" font-size="20" font-weight="600" letter-spacing="0.07em">PAPER BASELINE · FROZEN RESNET-50 (CHOW 2022)</text>
          <rect x="1346" y="20" width="180" height="38" rx="19" fill="rgba(244,63,94,0.2)" stroke="rgba(244,63,94,0.55)" />
          <text x="1436" y="46" text-anchor="middle" fill="#fecdd3" font-family="var(--font-mono)" font-size="21" font-weight="700">63.4% Acc</text>

          <rect x="36"  y="68" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="133" y="100" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">conv1</text>
          <text x="133" y="126" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="248" y="68" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="345" y="100" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">layer1</text>
          <text x="345" y="126" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="460" y="68" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="557" y="100" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">layer2</text>
          <text x="557" y="126" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="672" y="68" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="769" y="100" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">layer3</text>
          <text x="769" y="126" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="884" y="68" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="981" y="100" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">layer4</text>
          <text x="981" y="126" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <path d="M 1082 104 L 1134 104" stroke="#94a3b8" stroke-width="3" />
          <rect x="1140" y="68" width="386" height="72" rx="12" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="2" />
          <text x="1333" y="100" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="23" font-weight="700">Linear (2048 → 68)</text>
          <text x="1333" y="126" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="17">ONLY HEAD TRAINED</text>
        </g>

        <!-- Row 2: Ours Unfrozen ResNet-50 -->
        <g data-anim="fade-up" data-delay="220">
          <rect x="10" y="176" width="1540" height="148" rx="18" fill="rgba(15,22,38,0.88)" stroke="rgba(168,85,247,0.52)" stroke-width="2" />
          <text x="36" y="214" fill="#d8b4fe" font-family="var(--font-mono)" font-size="20" font-weight="600" letter-spacing="0.07em">OURS · SELECTIVELY UNFROZEN RESNET-50 (TIGHT-CROPPED)</text>
          <rect x="1332" y="186" width="194" height="38" rx="19" fill="rgba(16,185,129,0.22)" stroke="rgba(16,185,129,0.55)" />
          <text x="1429" y="212" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="21" font-weight="700">79.93% Acc</text>

          <rect x="36"  y="234" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="133" y="266" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">conv1</text>
          <text x="133" y="292" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="248" y="234" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="345" y="266" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">layer1</text>
          <text x="345" y="292" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="460" y="234" width="194" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="557" y="266" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">layer2</text>
          <text x="557" y="292" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN</text>

          <rect x="672" y="234" width="194" height="72" rx="12" fill="rgba(168,85,247,0.2)" stroke="#a855f7" stroke-width="2.4" />
          <text x="769" y="265" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="22" font-weight="700">layer3</text>
          <text x="769" y="292" text-anchor="middle" fill="#e9d5ff" font-family="var(--font-mono)" font-size="17">lr = 1.5e-4</text>

          <rect x="884" y="234" width="194" height="72" rx="12" fill="rgba(168,85,247,0.24)" stroke="#a855f7" stroke-width="2.4" />
          <text x="981" y="265" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="22" font-weight="700">layer4</text>
          <text x="981" y="292" text-anchor="middle" fill="#e9d5ff" font-family="var(--font-mono)" font-size="17">lr = 1.5e-4</text>

          <path d="M 1082 270 L 1134 270" stroke="#f59e0b" stroke-width="3" />
          <rect x="1140" y="234" width="386" height="72" rx="12" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2.4" />
          <text x="1333" y="265" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="23" font-weight="700">Drop(0.3) → FC(68)</text>
          <text x="1333" y="292" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="17">10× HEAD · lr = 1.5e-3</text>
        </g>

        <!-- Row 3: Ours Unfrozen EfficientNet-B0 -->
        <g data-anim="fade-up" data-delay="340">
          <rect x="10" y="342" width="1540" height="148" rx="18" fill="rgba(15,22,38,0.88)" stroke="rgba(56,189,248,0.48)" stroke-width="2" />
          <text x="36" y="380" fill="#7dd3fc" font-family="var(--font-mono)" font-size="20" font-weight="600" letter-spacing="0.07em">OURS · SELECTIVELY UNFROZEN EFFICIENTNET-B0 (COMPLEMENTARY)</text>
          <rect x="1332" y="352" width="194" height="38" rx="19" fill="rgba(56,189,248,0.2)" stroke="rgba(56,189,248,0.52)" />
          <text x="1429" y="378" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="21" font-weight="700">76.76% Acc</text>

          <rect x="36"  y="400" width="618" height="72" rx="12" fill="#0c1322" stroke="rgba(148,163,184,0.4)" stroke-dasharray="6 4" />
          <text x="345" y="432" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="21" font-weight="600">features[0:5] · Stem + Early MBConv</text>
          <text x="345" y="458" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16">FROZEN (GENERIC EDGES &amp; COLOR PRIMITIVES)</text>

          <rect x="672" y="400" width="406" height="72" rx="12" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.4" />
          <text x="875" y="431" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="22" font-weight="700">features[5:] (Blocks 5–8)</text>
          <text x="875" y="458" text-anchor="middle" fill="#bae6fd" font-family="var(--font-mono)" font-size="17">UNFROZEN · lr = 1.5e-4</text>

          <path d="M 1082 436 L 1134 436" stroke="#f59e0b" stroke-width="3" />
          <rect x="1140" y="400" width="386" height="72" rx="12" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2.4" />
          <text x="1333" y="431" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="23" font-weight="700">Drop(0.3) → FC(68)</text>
          <text x="1333" y="458" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="17">10× HEAD · lr = 1.5e-3</text>
        </g>

        <!-- Bottom Legend -->
        <g data-anim="fade-in" data-delay="440">
          <rect x="36"  y="508" width="22" height="22" rx="5" fill="#0c1322" stroke="rgba(148,163,184,0.55)" stroke-dasharray="4 3" />
          <text x="70"  y="526" fill="#cbd5e1" font-family="var(--font-sans)" font-size="20">Frozen ImageNet Base</text>

          <rect x="390" y="508" width="22" height="22" rx="5" fill="rgba(168,85,247,0.28)" stroke="#a855f7" stroke-width="2" />
          <text x="424" y="526" fill="#e9d5ff" font-family="var(--font-sans)" font-size="20">Unfrozen Semantic Blocks (Facets, Luster, Inclusions)</text>

          <rect x="1060" y="508" width="22" height="22" rx="5" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="2" />
          <text x="1094" y="526" fill="#fde68a" font-family="var(--font-sans)" font-size="20">10× LR Classifier Head</text>
        </g>
      </svg>
    </div>
  `;

  /* ------------------------------------------------------------------------
     S18 Live End-to-End Inference Strip (GemDeck.Pipeline)
     ------------------------------------------------------------------------ */
  const s18LivePipelineHtml = window.GemDeck.Pipeline.html({
    width: 1640,
    height: 112,
    nodes: [
      { x: 10,   y: 10, w: 268, h: 92, tag: 'Step 1', title: 'Unseen Photo', sub: 'Zero label input', accent: 'slate' },
      { x: 344,  y: 10, w: 278, h: 92, tag: 'Step 2', title: 'Dual-Otsu', sub: 'Gray + Sat masks', accent: 'sapphire' },
      { x: 688,  y: 10, w: 278, h: 92, tag: 'Step 3', title: 'Quality Gate', sub: 'Gray Q=0.89 > 0.51', accent: 'gold', pulse: true },
      { x: 1032, y: 10, w: 268, h: 92, tag: 'Step 4', title: 'Tight Crop', sub: '+10% · 224×224', accent: 'emerald' },
      { x: 1366, y: 10, w: 264, h: 92, tag: 'Step 5', title: '50/50 Vote', sub: 'Emerald · 94.7%', accent: 'amethyst' }
    ],
    edges: [
      { d: 'M 278 56 L 344 56',   accent: 'sapphire' },
      { d: 'M 622 56 L 688 56',   accent: 'gold' },
      { d: 'M 966 56 L 1032 56',  accent: 'emerald' },
      { d: 'M 1300 56 L 1366 56', accent: 'amethyst' }
    ]
  });

  /* ========================================================================
     Register Act III (21 Slides)
     ======================================================================== */
  window.GemDeck.registerAct({
    id: 'act3',
    order: 3,
    title: 'Act III · Our Two-Pillar Contribution',
    shortTitle: 'ACT III · OUR CONTRIBUTION',
    defaultSpeaker: 'speaker1',
    slides: [
      /* --------------------------------------------------------------------
         1. S13 — Pillar 1: 100% Label-Free Blind Dual-Pipeline (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's13-blind-dual-pipeline',
        title: '100% Label-Free Blind Dual-Pipeline',
        breadcrumb: 'Pillar 1 · Blind Pipeline',
        speaker: 'speaker1',
        duration: 1.0,
        durationSec: 60,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (60s · Pillar 1 Introduction):</strong>\n' +
          '1. Remind the audience of the critical flaw we exposed in Act II: Chow &amp; Reyes-Aldasoro (2022) hardcoded 52 classes to HSV Saturation and 16 classes to Grayscale—meaning you must already know the gemstone\'s identity before segmenting it!\n' +
          '2. Walk left-to-right across the animated SVG: every unseen photo enters BOTH exact 11-step Otsu branches simultaneously (Grayscale σ=2.0/disk r=8 AND Saturation σ=5.0/disk r=9) with zero class labels.\n' +
          '3. Highlight the pulsing 3-Layer Quality Gate in the center, followed by Tight Bounding-Box Cropping (+10% margin) so the downstream CNN inspects stone facets rather than empty black borders (2,042 train / 284 test images).\n' +
          '<strong>Dr. Mohamed Atef Q&amp;A Cue:</strong> If asked about runtime overhead of running both Otsu branches, note it runs purely on CPU at ~0.42 s/image during offline preprocessing (2,326 images in 969s) with zero GPU requirement.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Pillar 1 (Image Processing)</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">100% Label-Free Blind Dual-Pipeline</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-emerald" data-anim="fade-left" data-delay="180">Zero Label Leakage</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="card card-compact" style="height:370px; padding:18px 24px;" data-anim="fade-up" data-delay="140">
              ${s13DualPipelineSvg}
            </div>

            <div class="grid-3 flex-1" data-anim="stagger" data-delay="280" data-stagger="90">
              <div class="card card-accent-ruby stack-sm">
                <div class="card-label text-ruby" style="font-size:18px;">01 · Paper Flaw</div>
                <div class="section-heading">Oracle Class Lookup</div>
                <p class="body-text">Static 52/16 table leaks ground-truth class labels.</p>
              </div>

              <div class="card card-accent-gold stack-sm">
                <div class="card-label text-gold" style="font-size:18px;">02 · Blind Gate</div>
                <div class="section-heading">Parallel Dual-Otsu</div>
                <p class="body-text">Runs both branches; picks cleaner mask blindly.</p>
              </div>

              <div class="card card-accent-emerald stack-sm">
                <div class="card-label text-emerald" style="font-size:18px;">03 · Tight Crop</div>
                <div class="section-heading">Full 224² Resolution</div>
                <p class="body-text">Adds 10% margin so CNN sees facets clearly.</p>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         2. S14 Overview — 3-Layer Quality Gate Decision Flow (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's14-quality-gate-overview',
        title: '3-Layer Quality Gate Overview',
        breadcrumb: 'Quality Gate · Overview',
        speaker: 'speaker1',
        duration: 0.6,
        durationSec: 35,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (35s · 3-Layer Quality Gate Decision Flow):</strong>\n' +
          '1. Introduce our deterministic 3-Layer Quality Gate—it arbitrates between Grayscale Otsu and Saturation Otsu with ZERO learned parameters and ZERO class labels.\n' +
          '2. Trace left-to-right: Layer 1 filters out catastrophic mask failures using hard geometric sanity bounds; Layer 2 ranks surviving candidates with an equal-weight physics quality score Q; Layer 3 provides a GrabCut safety net if both branches fail.\n' +
          '3. Highlight the stability headline: across all 284 unseen test gemstones, GrabCut triggered 0 times (0.0%), proving Dual-Otsu + Quality Gate handles every stone cleanly.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Deterministic Mask Arbitrator</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">3-Layer Quality Gate Overview</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-gold" style="font-size:18px;" data-anim="fade-left" data-delay="180">0 / 284 GrabCut Fallbacks</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="card card-compact" style="height:172px; padding:12px 20px;" data-anim="fade-up" data-delay="140">
              ${s14OverviewPipelineHtml}
            </div>

            <div class="grid-3 flex-1" data-anim="stagger" data-delay="240" data-stagger="95">
              <div class="card card-accent-sapphire stack-sm" style="justify-content:center;">
                <div class="card-label text-sapphire" style="font-size:18px;">Layer 1 · Hard Filter</div>
                <div class="section-heading">Sanity Bounds</div>
                <p class="body-text">Rejects broken, inverted, or leaking masks immediately.</p>
              </div>

              <div class="card card-accent-emerald stack-sm" style="justify-content:center;">
                <div class="card-label text-emerald" style="font-size:18px;">Layer 2 · Physics Score</div>
                <div class="section-heading">Equal-Weight Q</div>
                <p class="body-text">Ranks clean masks via color, edge, solidity.</p>
              </div>

              <div class="card card-accent-gold stack-sm" style="justify-content:center;">
                <div class="card-label text-gold" style="font-size:18px;">Layer 3 · Fail-Safe</div>
                <div class="section-heading">GrabCut Rescue</div>
                <p class="body-text">Fires only if both branches fail Layer 1.</p>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         3. S14 Layer 1 — Geometric Sanity Bounds (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's14-layer1-sanity',
        title: 'Layer 1: Geometric Sanity Bounds',
        breadcrumb: 'Quality Gate · Layer 1',
        speaker: 'speaker1',
        duration: 0.6,
        durationSec: 35,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (35s · Layer 1 Geometric Sanity Bounds):</strong>\n' +
          '1. Before comparing physics scores, _sanity_pass(mask) enforces two hard physical constraints that every valid studio gemstone mask must satisfy.\n' +
          '2. Constraint 1: Foreground area must lie strictly inside [3%, 92%] of the image. Anything below 3% is an empty speck or missed pale stone; anything above 92% is an inverted mask capturing the entire studio background.\n' +
          '3. Constraint 2: Outer 5-pixel border foreground contact must stay <= 35%. Since gemstones are centered in photos, heavy border activation immediately flags background leaks or shadow floods.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Quality Gate · Layer 1</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Layer 1: Geometric Sanity Bounds</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-sapphire" style="font-size:18px;" data-anim="fade-left" data-delay="180">_sanity_pass(mask)</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="grid-2 flex-1" data-anim="stagger" data-delay="160" data-stagger="110">
              <div class="kpi-card card-accent-sapphire" style="justify-content:center; padding:32px 36px; gap:18px;">
                <div class="card-label text-sapphire" style="font-size:20px;">Check 1 · Foreground Area</div>
                <div class="kpi-value text-sapphire">[3%, 92%]</div>
                <p class="body-text" style="font-size:28px;">Rejects tiny empty specks and inverted full-frame masks.</p>
              </div>

              <div class="kpi-card card-accent-gold" style="justify-content:center; padding:32px 36px; gap:18px;">
                <div class="card-label text-gold" style="font-size:20px;">Check 2 · Outer 5-px Border</div>
                <div class="kpi-value text-gold">≤ 35%</div>
                <p class="body-text" style="font-size:28px;">Rejects background leaks bleeding onto frame edges.</p>
              </div>
            </div>

            <div class="callout-banner callout-emerald" data-anim="reveal-wipe" data-delay="380">
              <div class="callout-text" style="font-size:26px;">
                <strong>Gate Rule:</strong>
                <span>Only masks passing both hard bounds enter Layer 2 physics scoring.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         4. S14 Layer 2 — Equal-Weight Physics Quality Score (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's14-layer2-physics',
        title: 'Layer 2: Physics Quality Score',
        breadcrumb: 'Quality Gate · Layer 2',
        speaker: 'speaker1',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (45s · Layer 2 Equal-Weight Physics Score):</strong>\n' +
          '1. When both Otsu branches pass Layer 1, _quality_score evaluates each candidate using three normalized [0,1] image-physics cues weighted equally (1/3 each).\n' +
          '2. S_contrast computes the Euclidean CIELAB perceptual color distance ΔE between foreground and background means, clipped by 100—rewarding crisp stone-from-table separation.\n' +
          '3. S_edge extracts the 1-pixel mask perimeter via 3×3 erosion and averages its Sobel gradient magnitude normalized by the image 95th percentile—confirming the contour hugs true crystal facets.\n' +
          '4. S_solid takes the largest connected component\'s convexity (solidity) multiplied by its fraction of total mask area—penalizing shadow tails and scattered reflection debris.\n' +
          '<strong>Dr. Mohamed Atef Q&amp;A Cue:</strong> Equal 1/3 weights guarantee zero learned parameters and zero hyperparameter leakage into segmentation.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Quality Gate · Layer 2</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Layer 2: Physics Quality Score</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-emerald" style="font-size:18px;" data-anim="fade-left" data-delay="180">_quality_score(mask)</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="callout-banner callout-emerald" style="justify-content:center; padding:22px 28px;" data-anim="reveal-wipe" data-delay="140">
              <div class="callout-text font-mono text-emerald" style="font-size:32px; font-weight:700; text-align:center;">
                Q(M) = (S_contrast + S_edge + S_solid) / 3
              </div>
            </div>

            <div class="grid-3 flex-1" data-anim="stagger" data-delay="240" data-stagger="100">
              <div class="card card-accent-sapphire stack-md" style="justify-content:center;">
                <div class="card-label text-sapphire" style="font-size:19px;">1/3 · Perceptual Contrast</div>
                <div class="section-heading font-mono">ΔE / 100</div>
                <p class="body-text">CIELAB color separation between stone and background.</p>
              </div>

              <div class="card card-accent-gold stack-md" style="justify-content:center;">
                <div class="card-label text-gold" style="font-size:19px;">1/3 · Edge Alignment</div>
                <div class="section-heading font-mono">1-px Sobel</div>
                <p class="body-text">Perimeter gradient normalized by 95th percentile strength.</p>
              </div>

              <div class="card card-accent-emerald stack-md" style="justify-content:center;">
                <div class="card-label text-emerald" style="font-size:19px;">1/3 · Compact Shape</div>
                <div class="section-heading font-mono">Solidity × Ratio</div>
                <p class="body-text">Area-weighted primary component rejects shadow tails.</p>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         5. S14 Layer 3 — GrabCut Fallback & Tight BBox Crop (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's14-layer3-grabcut-crop',
        title: 'Layer 3: GrabCut & Tight Crop',
        breadcrumb: 'Quality Gate · Layer 3',
        speaker: 'speaker1',
        duration: 0.6,
        durationSec: 35,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (35s · Layer 3 Fail-Safe &amp; Tight Bounding-Box Crop):</strong>\n' +
          '1. Layer 3 (_grabcut_fallback) is our deterministic safety net: if both Grayscale and Saturation Otsu fail Layer 1, OpenCV GrabCut runs 5 iterations from a centered [10%, 90%] inset rectangle.\n' +
          '2. On all 284 unseen test images, GrabCut triggered 0 times (0.0%), confirming Dual-Otsu + Quality Gate handles every test stone cleanly.\n' +
          '3. Once the winning mask isolates the stone, tight_crop_gem extracts its tight bounding box with a +10% safety margin—eliminating wasted black borders so downstream 224×224 CNNs inspect crystal facets at maximum pixel resolution.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Quality Gate · Layer 3 &amp; Crop</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Layer 3: GrabCut &amp; Tight Crop</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-gold" style="font-size:18px;" data-anim="fade-left" data-delay="180">0 / 284 Triggered</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="grid-2 flex-1" data-anim="stagger" data-delay="160" data-stagger="110">
              <div class="card card-accent-gold stack-md" style="justify-content:center; padding:30px 34px;">
                <div class="card-label text-gold" style="font-size:19px;">Layer 3 · _grabcut_fallback</div>
                <div class="section-heading">Deterministic GrabCut</div>
                <ul class="bullet-list" style="gap:18px;">
                  <li>Runs <strong class="font-mono text-primary">5 iterations</strong> on centered <strong class="font-mono text-primary">[10%, 90%]</strong> rect.</li>
                  <li>Fires only when both Otsu branches fail.</li>
                  <li>Triggered <strong class="font-mono text-gold">0 / 284</strong> times on test set.</li>
                </ul>
              </div>

              <div class="card card-accent-emerald stack-md" style="justify-content:center; padding:30px 34px;">
                <div class="card-label text-emerald" style="font-size:19px;">Post-Mask · tight_crop_gem</div>
                <div class="section-heading">Tight Bounding-Box Crop</div>
                <ul class="bullet-list" style="gap:18px;">
                  <li>Crops tightly around winning stone mask.</li>
                  <li>Adds <strong class="font-mono text-emerald">+10%</strong> safety margin around facets.</li>
                  <li>Maximizes <strong class="font-mono text-primary">224×224</strong> CNN crystal resolution.</li>
                </ul>
              </div>
            </div>

            <div class="callout-banner callout-emerald" data-anim="reveal-wipe" data-delay="380">
              <div class="callout-text" style="font-size:26px;">
                <strong>Clean Handoff:</strong>
                <span>Every stone exits blind segmentation framed cleanly for deep learning.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         6. S14b — Code Spotlight: Blind Quality Selector (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's14b-quality-gate-code',
        title: 'Code Spotlight: Blind Quality Selector',
        breadcrumb: 'Quality Gate Code',
        speaker: 'speaker1',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (45s · Code Walkthrough):</strong>\n' +
          '1. Point to the 5 highlighted lines in blind_quality_gate.py: line 3 normalizes CIELAB ΔE by 100; line 6 measures 1-pixel perimeter Sobel gradient divided by the 95th percentile; line 9 multiplies main-component solidity by its area fraction to penalize fragmented debris.\n' +
          '2. Lines 13–15 implement deterministic blind arbitration: compare Layer 1 sanity pass and Layer 2 score Q, falling back to GrabCut only if both fail.\n' +
          '<strong>Dr. Mohamed Atef Q&amp;A Cue:</strong> If asked why we didn\'t optimize weights (w1, w2, w3) on the dataset: fixing equal 1/3 weights guarantees zero hyperparameter leakage into the segmentation stage and generalizes to unseen gemstone collections.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Pillar 1 Implementation</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Code Spotlight: Blind Quality Selector</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-emerald" data-anim="fade-left" data-delay="180">blind_quality_gate.py</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="split-60-40 flex-1">
              <div class="stack-sm">
                ${s14QualityCodeHtml}
              </div>

              <div class="card card-accent-emerald stack-md" style="justify-content:center;" data-anim="fade-left" data-delay="220">
                <div class="card-label text-emerald" style="font-size:18px;">Why This Works Blindly</div>
                <ul class="bullet-list" style="gap:26px;">
                  <li><strong>CIELAB ΔE:</strong> Rewards sharp stone-background color separation.</li>
                  <li><strong>1-px Sobel Edge:</strong> Confirms mask hugs true crystal facets.</li>
                  <li><strong>Weighted Solidity:</strong> Rejects shadow tails and reflection debris.</li>
                  <li><strong>Fixed 1/3 Weights:</strong> Guarantees zero segmentation hyperparameter leakage.</li>
                </ul>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         7. S15 — Visual Proof & Handoff to Speaker 2 (Speaker 1)
         -------------------------------------------------------------------- */
      {
        id: 's15-segmentation-visual-proof',
        title: 'Per-Photo Lighting Beats Static Class Rules',
        breadcrumb: 'Visual Proof & Handoff',
        speaker: 'speaker1',
        duration: 1.0,
        durationSec: 60,
        notes:
          '<strong>Speaker 1 — Sherif Emad Naem (60s · Visual Proof &amp; Speaker Handoff):</strong>\n' +
          '1. Point directly to Figure 3 on the left—real unseen test outputs from our Colab notebook.\n' +
          '2. Address the 50.4% oracle agreement proactively (a great Dr. Mohamed Atef question!): Why did our blind gate agree with the paper\'s 52/16 table only 50.4% of the time (selecting 192 Grayscale / 92 Saturation)? Look at Row 5 (Emerald) and Row 3 (Amazonite)!\n' +
          '3. The paper\'s static table blindly forces ALL Emeralds into Saturation. Yet this test Emerald sits on dark reflective glass: Saturation Otsu blobs out the reflection (Q=0.51), while Grayscale Otsu isolates a razor-sharp octagonal cut (Q=0.89)! Onyx Black also shatters in Saturation (0.42) but recovers cleanly in Grayscale (0.82).\n' +
          '4. Confirm classical parity: feeding our 100% blind masks into the paper\'s exact 522-d Random Forest yields 65.14% Top-1 / 64.32% Macro F1 vs 66.90% / 64.84% with the leaked oracle—within 0.52 pp Macro F1 with ZERO label leakage.\n' +
          '5. Smooth handoff to Speaker 2 (Mina Shohdy ElHanash): "Now that every stone is blindly isolated and tightly cropped, Mina will walk through our 11-stage ML &amp; Deep Learning pipeline that shatters the 63.4% ceiling."',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Pillar 1 Diagnostic Proof</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Per-Photo Lighting Beats Static Rules</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-amethyst" data-anim="fade-left" data-delay="180">Handoff → Speaker 2</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="split-55-45 flex-1">
              <div class="media-frame" data-anim="scale-in" data-delay="140">
                <div class="media-frame-viewport is-light-plot" style="padding:10px;">
                  <img src="assets/notebook_contrib/fig3_segmentation_diagnostics.png"
                       alt="6-Gemstone Dual-Pipeline Segmentation and Tight-Crop Diagnostic Grid" />
                </div>
                <div class="media-frame-caption" style="font-size:19px;">
                  <strong>Fig. 3:</strong>
                  <span>Raw | Gray (Q) | Sat (Q) | Winning Tight Crop</span>
                </div>
              </div>

              <div class="stack-md">
                <div class="grid-2" data-anim="stagger" data-delay="200" data-stagger="80">
                  <div class="kpi-card card-accent-sapphire" style="padding:20px 24px; gap:8px;">
                    <div class="card-label text-sapphire" style="font-size:18px;">Test Routing</div>
                    <div class="kpi-value kpi-value-sm text-primary">
                      <span data-anim="counter" data-to="192" data-decimals="0">192</span>
                      <span class="text-muted" style="font-size:32px;"> / </span>
                      <span data-anim="counter" data-to="92" data-decimals="0">92</span>
                    </div>
                    <div class="kpi-sub" style="font-size:18px;">Gray / Sat · 50.4% Agree</div>
                  </div>

                  <div class="kpi-card card-accent-emerald" style="padding:20px 24px; gap:8px;">
                    <div class="card-label text-emerald" style="font-size:18px;">Blind RF Parity</div>
                    <div class="kpi-value kpi-value-sm text-emerald" data-anim="counter" data-to="65.14" data-decimals="2" data-suffix="%">65.14%</div>
                    <div class="kpi-sub" style="font-size:18px;">64.32% F1 (vs 64.84% Oracle)</div>
                  </div>
                </div>

                <div class="card card-accent-emerald flex-1 stack-sm" style="justify-content:center;" data-anim="fade-left" data-delay="280">
                  <ul class="bullet-list" style="gap:20px;">
                    <li><strong>Emerald Reflection:</strong> Grayscale (<strong class="font-mono text-emerald">0.89</strong>) beats Saturation blob (<span class="font-mono text-ruby">0.51</span>).</li>
                    <li><strong>Onyx &amp; Amazonite:</strong> Grayscale cleanly isolates dark-background stones.</li>
                    <li><strong>Zero-Leakage Parity:</strong> Matches oracle RF within <strong>0.52 pp</strong> F1.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         PILLAR 2 — Speaker 2: Mina Shohdy ElHanash
         11 Black-Box Function Slides + 3 Kept Visual Proof Slides
         ==================================================================== */

      /* --------------------------------------------------------------------
         8. Black-Box 1/11 — Leakage-Free Classical Audit Controller
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn01-paper-rf',
        eyebrow: 'Act III · Pillar 2 · Black-Box 01 / 11',
        title: 'Leakage-Free Classical Audit Controller',
        breadcrumb: 'Fn 01 · Classical Audit',
        pillText: 'run_paper_rf',
        pillClass: 'pill-sapphire',
        accent: 'sapphire',
        codeTitle: 'cell_06_classical_audit.py',
        highlightLines: [1, 3, 4, 6],
        annotations: {
          1: 'Audit entry point',
          3: 'Inside 5-fold CV',
          4: 'SMOTE per fold',
          6: 'GridSearchCV'
        },
        code: `def run_paper_rf(X_tr, y_tr_str, X_te, y_te_str, label: str):
    pipe = ImbPipeline([
        ("scaler", StandardScaler()),
        ("smote", SMOTE(k_neighbors=4, random_state=SEED)),
        ("clf", RandomForestClassifier(random_state=SEED, n_jobs=-1)),
    ])
    grid = GridSearchCV(pipe, param_grid, scoring="neg_log_loss", cv=5)
    return res, y_te, pred, proba, le`,
        inputs: '522-d train/test feature matrices plus gemstone class labels.',
        does: 'Fits StandardScaler and SMOTE(k=4) strictly inside 5-fold CV on oracle and blind features.',
        outputs: 'Tuned Random Forest, Top-1/Top-5/Macro F1, timings, test probabilities.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Leakage-Free 5-Fold CV Pipeline">
            <defs>
              <marker id="bb01-arr-sap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="bb01-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">LEAKAGE-FREE 5-FOLD CV</text>

            <!-- Strictly Inside Train Fold Box -->
            <g data-anim="fade-up" data-delay="120">
              <rect x="10" y="28" width="424" height="156" rx="14" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 4" />
              <text x="24" y="50" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="600">TRAIN FOLD ONLY (k = 1..5)</text>
            </g>

            <!-- Node 1: 522-d Fold -->
            <g data-anim="fade-up" data-delay="160">
              <rect x="22" y="64" width="110" height="70" rx="10" fill="#0d1424" stroke="rgba(148,163,184,0.5)" stroke-width="1.6" />
              <text x="77" y="95" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">522-d</text>
              <text x="77" y="118" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Train Fold</text>
            </g>

            <!-- Arrow 1 -->
            <path d="M 134 99 L 158 99" fill="none" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#bb01-arr-sap)" data-anim="draw-svg" data-delay="220" data-duration="420" />

            <!-- Node 2: StandardScaler -->
            <g data-anim="fade-up" data-delay="240">
              <rect x="162" y="64" width="118" height="70" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.8" />
              <text x="221" y="95" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="16" font-weight="700">StdScaler</text>
              <text x="221" y="118" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">fit_fold()</text>
            </g>

            <!-- Arrow 2 -->
            <path d="M 282 99 L 304 99" fill="none" stroke="#10b981" stroke-width="2.6" marker-end="url(#bb01-arr-em)" data-anim="draw-svg" data-delay="300" data-duration="420" />

            <!-- Node 3: SMOTE -->
            <g data-anim="pulse-node" style="transform-origin:365px 99px;">
              <rect x="308" y="64" width="114" height="70" rx="10" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2" />
              <text x="365" y="95" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">SMOTE</text>
              <text x="365" y="118" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15">k = 4 · Fold</text>
            </g>

            <text x="222" y="168" text-anchor="middle" fill="#94a3b8" font-family="var(--font-sans)" font-size="15">Zero synthetic samples leak across folds</text>

            <!-- Ruby Leakage Barrier -->
            <path d="M 448 30 L 448 184" fill="none" stroke="#f43f5e" stroke-width="2.4" stroke-dasharray="5 4" data-anim="draw-svg" data-delay="360" data-duration="450" />

            <!-- Val Fold (Transform Only) -->
            <g data-anim="fade-up" data-delay="320">
              <rect x="462" y="30" width="168" height="70" rx="11" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.8" />
              <text x="546" y="60" text-anchor="middle" fill="#fcd34d" font-family="var(--font-display)" font-size="17" font-weight="700">Val Fold</text>
              <text x="546" y="84" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">No SMOTE · Raw</text>
            </g>

            <!-- Locked Test Vault -->
            <g data-anim="fade-up" data-delay="380">
              <rect x="462" y="114" width="168" height="70" rx="11" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" stroke-width="1.8" />
              <text x="546" y="144" text-anchor="middle" fill="#fda4af" font-family="var(--font-display)" font-size="17" font-weight="700">284 Test Set</text>
              <text x="546" y="168" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Untouched</text>
            </g>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 1/11 · Classical Audit):</strong>\n' +
          '1. Pick up from Sherif: before jumping to deep learning, we audit the paper\'s exact 522-d Random Forest under strict leakage-free rules.\n' +
          '2. Treat run_paper_rf as a clean black box: it receives 522-d feature matrices, encapsulates StandardScaler and SMOTE(k=4) strictly inside 5-fold StratifiedKFold CV (preventing synthetic-sample leakage across folds), and evaluates both Oracle and Blind masks.\n' +
          '3. Result: Blind Quality Gate + RF achieves 65.14% Top-1 / 64.32% Macro F1—matching the leaked Oracle RF (66.90% / 64.84% F1) within 0.52 pp Macro F1.'
      }),

      /* --------------------------------------------------------------------
         9. Black-Box 2/11 — Stratified Train/Validation Splitter
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn02-stratified-split',
        eyebrow: 'Act III · Pillar 2 · Black-Box 02 / 11',
        title: 'Stratified Train/Validation Splitter',
        breadcrumb: 'Fn 02 · Stratified Split',
        pillText: '85% / 15% Split',
        pillClass: 'pill-sapphire',
        accent: 'sapphire',
        codeTitle: 'cell_08_stratified_split.py',
        highlightLines: [1, 2, 4, 5],
        annotations: {
          1: 'Stratified 85/15',
          2: 'Preserves 68 classes',
          5: '284 test unseen'
        },
        code: `sss = StratifiedShuffleSplit(n_splits=1, test_size=0.15, random_state=SEED)
tr_idx, va_idx = next(sss.split(train_meta["crop_path"].values, y_train_all))

tr_paths, tr_y = train_meta["crop_path"].values[tr_idx], y_train_all[tr_idx]
va_paths, va_y = train_meta["crop_path"].values[va_idx], y_train_all[va_idx]
te_paths, te_y = test_meta["crop_path"].values, y_test_all`,
        inputs: 'Tight-cropped training image paths and encoded 68-class labels.',
        does: 'Splits 85% train (1,735) / 15% val (307) preserving all 68 class ratios; keeps 284 test unseen.',
        outputs: 'Disjoint 85% training and 15% validation image subsets.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="85/15 Stratified Split and Locked Test Vault">
            <defs>
              <marker id="bb02-arr-sap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="bb02-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">STRATIFIED 68-CLASS PARTITION</text>

            <!-- Top Full Pool -->
            <g data-anim="fade-up" data-delay="100">
              <rect x="12" y="28" width="486" height="38" rx="10" fill="#0d1424" stroke="rgba(148,163,184,0.55)" stroke-width="1.6" />
              <text x="255" y="53" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="16" font-weight="700">2,042 Train Crops · 68 Gemstone Classes</text>
            </g>

            <!-- Split Arrows -->
            <path d="M 200 66 C 200 84, 185 84, 185 100" fill="none" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#bb02-arr-sap)" data-anim="draw-svg" data-delay="200" data-duration="460" />
            <path d="M 380 66 C 380 84, 434 84, 434 100" fill="none" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#bb02-arr-gold)" data-anim="draw-svg" data-delay="240" data-duration="460" />

            <!-- 85% Train Bar -->
            <g data-anim="fade-up" data-delay="260">
              <rect x="12" y="104" width="352" height="54" rx="11" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2" />
              <text x="188" y="128" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="18" font-weight="700">85% Train · 1,735</text>
              <text x="188" y="149" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">Backbone + Head Fit</text>
            </g>

            <!-- 15% Val Bar -->
            <g data-anim="fade-up" data-delay="320">
              <rect x="372" y="104" width="126" height="54" rx="11" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2" />
              <text x="435" y="128" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">15% Val</text>
              <text x="435" y="149" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="15">307 Ckpt</text>
            </g>

            <!-- Locked Test Vault -->
            <g data-anim="pulse-node" style="transform-origin:570px 94px;">
              <rect x="512" y="28" width="116" height="130" rx="12" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="2.2" />
              <text x="570" y="58" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="15" font-weight="700">LOCKED</text>
              <text x="570" y="96" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="24" font-weight="700">284</text>
              <text x="570" y="120" text-anchor="middle" fill="#fecdd3" font-family="var(--font-display)" font-size="16" font-weight="600">Test Vault</text>
              <text x="570" y="144" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="15">0 Peeking</text>
            </g>

            <text x="12" y="182" fill="#cbd5e1" font-family="var(--font-sans)" font-size="15">StratifiedShuffleSplit preserves all 68 class proportions identically</text>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 2/11 · Stratified Split):</strong>\n' +
          '1. To guarantee zero test-set peeking during deep learning, this block carves out a stratified 15% validation split (307 images) from the 2,042 tight-cropped training photos.\n' +
          '2. Every single one of the 68 gemstone classes maintains its exact proportional representation across train (1,735) and validation (307).\n' +
          '3. The 284 unseen test images remain completely locked away until final model selection is finished.'
      }),

      /* --------------------------------------------------------------------
         10. Black-Box 3/11 — Gemstone-Safe Augmentation & Normalization
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn03-gem-transforms',
        eyebrow: 'Act III · Pillar 2 · Black-Box 03 / 11',
        title: 'Gemstone-Safe Augmentation Pipeline',
        breadcrumb: 'Fn 03 · Safe Transforms',
        pillText: 'NO ColorJitter',
        pillClass: 'pill-ruby',
        accent: 'ruby',
        codeTitle: 'cell_08_gem_transforms.py',
        highlightLines: [1, 3, 5, 7],
        annotations: {
          1: 'Train augmentations',
          3: 'Geometry only',
          5: 'Zero hue distortion',
          7: 'Eval resize + norm'
        },
        code: `train_tf = transforms.Compose([
    transforms.Resize((256, 256)),
    transforms.RandomResizedCrop(224, scale=(0.82, 1.0)),
    transforms.RandomHorizontalFlip(), transforms.RandomVerticalFlip(),
    transforms.RandomRotation(180),  # NO ColorJitter!
    transforms.ToTensor(), transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
])
eval_tf = transforms.Compose([transforms.Resize((224, 224)), ...])`,
        inputs: 'Tight-cropped RGB gemstone photos from train, val, or test.',
        does: 'Applies random crop, H/V flips, 180° rotation (NO ColorJitter to preserve hue), 224×224 resize, ImageNet norm.',
        outputs: 'Standardized 224×224 RGB tensors ready for CNN backbones.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Gemstone-Safe Augmentations without ColorJitter">
            <text x="12" y="18" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">GEOMETRY-ONLY AUGMENTATIONS</text>

            <!-- Safe 1: Random Crop -->
            <g data-anim="fade-up" data-delay="100">
              <rect x="12" y="30" width="144" height="92" rx="12" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8" />
              <text x="84" y="60" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="22" font-weight="700">✓</text>
              <text x="84" y="88" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">Crop 0.82+</text>
              <text x="84" y="110" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Scale safe</text>
            </g>

            <!-- Safe 2: H/V Flip -->
            <g data-anim="fade-up" data-delay="170">
              <rect x="168" y="30" width="144" height="92" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.8" />
              <text x="240" y="60" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="22" font-weight="700">✓</text>
              <text x="240" y="88" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">H / V Flip</text>
              <text x="240" y="110" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Mirror inv.</text>
            </g>

            <!-- Safe 3: 180 Rotate -->
            <g data-anim="fade-up" data-delay="240">
              <rect x="324" y="30" width="144" height="92" rx="12" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="1.8" />
              <text x="396" y="60" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="22" font-weight="700">✓</text>
              <text x="396" y="88" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">180° Rot</text>
              <text x="396" y="110" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Facet pose</text>
            </g>

            <!-- Blocked: ColorJitter -->
            <g data-anim="pulse-node" style="transform-origin:554px 76px;">
              <rect x="480" y="30" width="148" height="92" rx="12" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="2.2" />
              <text x="554" y="62" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="15" font-weight="700">FORBIDDEN</text>
              <text x="554" y="88" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">ColorJitter</text>
              <text x="554" y="110" text-anchor="middle" fill="#fecdd3" font-family="var(--font-mono)" font-size="15">Ruins Hue!</text>
              <path d="M 490 40 L 618 112" fill="none" stroke="#f43f5e" stroke-width="3" stroke-linecap="round" data-anim="draw-svg" data-delay="340" data-duration="420" />
              <path d="M 618 40 L 490 112" fill="none" stroke="#f43f5e" stroke-width="3" stroke-linecap="round" data-anim="draw-svg" data-delay="380" data-duration="420" />
            </g>

            <!-- Output Tensor Bar -->
            <g data-anim="fade-up" data-delay="360">
              <rect x="12" y="136" width="616" height="46" rx="10" fill="#0d1424" stroke="rgba(16,185,129,0.5)" stroke-width="1.6" />
              <text x="320" y="165" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="16" font-weight="600">Output: 224×224 RGB Tensor · ImageNet Norm · True Mineral Hue Intact</text>
            </g>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 3/11 · Gemstone-Safe Transforms):</strong>\n' +
          '1. This block converts tight-cropped RGB photos into standardized 224×224 tensors.\n' +
          '2. Crucially, we deliberately omit ColorJitter! In generic vision pipelines people jitter brightness and hue, but in gemmology mineral hue IS the physical signal separating look-alikes like Citrine vs. Golden Beryl or Emerald vs. Chrome Diopside.\n' +
          '3. Instead, we use orientation-invariant geometry only: random crops (0.82–1.0), horizontal/vertical flips, and full 180° rotation.'
      }),

      /* --------------------------------------------------------------------
         11. Black-Box 4/11 — Class-Balanced Batch Sampler
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn04-balanced-sampler',
        eyebrow: 'Act III · Pillar 2 · Black-Box 04 / 11',
        title: 'Class-Balanced Batch Sampler',
        breadcrumb: 'Fn 04 · Balanced Sampler',
        pillText: 'Inverse-Freq Weights',
        pillClass: 'pill-gold',
        accent: 'gold',
        codeTitle: 'cell_08_balanced_sampler.py',
        highlightLines: [2, 3, 4],
        annotations: {
          2: '1 / class_count',
          3: 'Balanced sampling',
          4: '32-image batches'
        },
        code: `class_counts = np.bincount(tr_y, minlength=len(LE.classes_))
sample_weights = 1.0 / np.maximum(class_counts[tr_y], 1)
sampler = WeightedRandomSampler(
    torch.DoubleTensor(sample_weights), num_samples=len(tr_y), replacement=True
)
train_loader = DataLoader(GemDataset(tr_paths, tr_y, train_tf), batch_size=32, sampler=sampler)`,
        inputs: 'Training class labels and per-class image counts (23–44 range).',
        does: 'Assigns inverse-frequency weights so rare gems appear as often as common ones.',
        outputs: 'Class-balanced mini-batches of 32 gemstone tensors per epoch.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Inverse-Frequency Balanced Mini-Batch Sampler">
            <defs>
              <marker id="bb04-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
              <marker id="bb04-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#fcd34d" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">CLASS-BALANCED SAMPLING (1 / n_c)</text>

            <!-- Left: Skewed Raw Counts -->
            <g data-anim="fade-up" data-delay="120">
              <rect x="12" y="28" width="212" height="132" rx="12" fill="#0d1424" stroke="rgba(244,63,94,0.45)" stroke-width="1.6" />
              <text x="118" y="49" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="15" font-weight="700">Raw Skew (23..44)</text>
              <rect x="28"  y="102" width="22" height="44" rx="4" fill="#f43f5e" />
              <rect x="58"  y="88"  width="22" height="58" rx="4" fill="#fb7185" />
              <rect x="88"  y="72"  width="22" height="74" rx="4" fill="#f59e0b" />
              <rect x="118" y="64"  width="22" height="82" rx="4" fill="#38bdf8" />
              <rect x="148" y="106" width="22" height="40" rx="4" fill="#f43f5e" />
              <rect x="178" y="58"  width="22" height="88" rx="4" fill="#a855f7" />
              <line x1="22" y1="146" x2="212" y2="146" stroke="rgba(148,163,184,0.5)" stroke-width="1.5" />
            </g>

            <!-- Arrow into Weight Node -->
            <path d="M 226 94 L 254 94" fill="none" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#bb04-arr-gold)" data-anim="draw-svg" data-delay="220" data-duration="400" />

            <!-- Center: Inverse-Freq Weight Node -->
            <g data-anim="pulse-node" style="transform-origin:318px 94px;">
              <rect x="258" y="54" width="120" height="80" rx="12" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2.2" />
              <text x="318" y="88" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="18" font-weight="700">w = 1/n_c</text>
              <text x="318" y="114" text-anchor="middle" fill="#f8fafc" font-family="var(--font-sans)" font-size="15">With Replace</text>
            </g>

            <!-- Arrow into Balanced Batches -->
            <path d="M 380 94 L 408 94" fill="none" stroke="#10b981" stroke-width="2.6" marker-end="url(#bb04-arr-em)" data-anim="draw-svg" data-delay="300" data-duration="400" />

            <!-- Right: Equalized Mini-Batches -->
            <g data-anim="fade-up" data-delay="340">
              <rect x="412" y="28" width="216" height="132" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8" />
              <text x="520" y="49" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">Equalized · Batch 32</text>
              <rect x="428" y="72" width="22" height="74" rx="4" fill="#10b981" />
              <rect x="458" y="72" width="22" height="74" rx="4" fill="#10b981" />
              <rect x="488" y="72" width="22" height="74" rx="4" fill="#10b981" />
              <rect x="518" y="72" width="22" height="74" rx="4" fill="#10b981" />
              <rect x="548" y="72" width="22" height="74" rx="4" fill="#10b981" />
              <rect x="578" y="72" width="22" height="74" rx="4" fill="#10b981" />
              <line x1="422" y1="146" x2="616" y2="146" stroke="rgba(148,163,184,0.5)" stroke-width="1.5" />
            </g>

            <text x="12" y="182" fill="#cbd5e1" font-family="var(--font-sans)" font-size="15">Rare gemstones get equal gradient updates in every 32-image mini-batch</text>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 4/11 · Class-Balanced Sampler):</strong>\n' +
          '1. Our 68 gemstone classes are imbalanced (23 to 44 training images per class), which can bias standard mini-batches toward common stones.\n' +
          '2. WeightedRandomSampler assigns each training image an inverse-frequency weight (1 / class_count) with replacement.\n' +
          '3. Every epoch now delivers balanced 32-image mini-batches where rare minerals receive equal gradient updates—directly mirroring Section 2.2.4 of the paper.'
      }),

      /* --------------------------------------------------------------------
         12. Black-Box 5/11 — Selective Backbone Unfreezing & Head Builder
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn05-build-cnn',
        eyebrow: 'Act III · Pillar 2 · Black-Box 05 / 11',
        title: 'Selective Backbone Unfreezing Builder',
        breadcrumb: 'Fn 05 · Build CNN',
        pillText: 'build_finetune_cnn',
        pillClass: 'pill-amethyst',
        accent: 'amethyst',
        codeTitle: 'cell_08_build_cnn.py',
        highlightLines: [1, 4, 5, 7],
        annotations: {
          1: 'ResNet50 / EffNetB0',
          4: 'Unfreeze upper blocks',
          5: 'Dropout(0.3) + FC(68)',
          7: 'Split param groups'
        },
        code: `def build_finetune_cnn(arch: str, num_classes: int):
    # Freeze early generic layers; unfreeze upper semantic blocks
    for p in m.parameters(): p.requires_grad = False
    for p in upper_blocks.parameters(): p.requires_grad = True
    head = nn.Sequential(nn.Dropout(0.3), nn.Linear(in_f, num_classes))
    # ResNet-50: layer3+layer4 | EffNet-B0: features[5:]
    return m.to(DEVICE), bb_params, head_params`,
        inputs: 'Backbone name (resnet50 or efficientnet_b0) and 68 gemstone classes.',
        does: 'Freezes early layers, unfreezes upper blocks (layer3–layer4 / features[5:]), adds Dropout(0.3) + Linear(68).',
        outputs: 'Configured GPU model with separate backbone and head parameter groups.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Frozen Early Blocks vs Unfrozen Semantic Blocks and Head">
            <defs>
              <marker id="bb05-arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
              </marker>
              <marker id="bb05-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">SELECTIVE UNFREEZING ARCHITECTURE</text>

            <!-- Frosted Blue Frozen Early Layers -->
            <g data-anim="fade-up" data-delay="120">
              <rect x="12" y="34" width="190" height="108" rx="12" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 4" />
              <text x="107" y="62" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="700">FROZEN BASE</text>
              <text x="107" y="92" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="18" font-weight="700">conv1 – layer2</text>
              <text x="107" y="118" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">grad = False</text>
            </g>

            <!-- Arrow 1 -->
            <path d="M 204 88 L 232 88" fill="none" stroke="#a855f7" stroke-width="2.8" marker-end="url(#bb05-arr-am)" data-anim="draw-svg" data-delay="220" data-duration="400" />

            <!-- Pulsing Amethyst Unfrozen Semantic Blocks -->
            <g data-anim="pulse-node" style="transform-origin:332px 88px;">
              <rect x="236" y="34" width="192" height="108" rx="12" fill="rgba(168,85,247,0.20)" stroke="#a855f7" stroke-width="2.4" />
              <text x="332" y="62" text-anchor="middle" fill="#e9d5ff" font-family="var(--font-mono)" font-size="15" font-weight="700">UNFROZEN</text>
              <text x="332" y="92" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="18" font-weight="700">layer3 – layer4</text>
              <text x="332" y="118" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15">lr = 1.5e-4</text>
            </g>

            <!-- Arrow 2 -->
            <path d="M 430 88 L 458 88" fill="none" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#bb05-arr-gold)" data-anim="draw-svg" data-delay="300" data-duration="400" />

            <!-- Gold Classifier Head -->
            <g data-anim="fade-up" data-delay="340">
              <rect x="462" y="34" width="166" height="108" rx="12" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2.2" />
              <text x="545" y="62" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="15" font-weight="700">10× HEAD</text>
              <text x="545" y="92" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">Drop(0.3)→68</text>
              <text x="545" y="118" text-anchor="middle" fill="#fde68a" font-family="var(--font-mono)" font-size="15">lr = 1.5e-3</text>
            </g>

            <text x="12" y="176" fill="#cbd5e1" font-family="var(--font-sans)" font-size="15">EffNet-B0 mirrors split: features[0:5] frozen · features[5:] unfrozen</text>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 5/11 · Model Builder):</strong>\n' +
          '1. build_finetune_cnn solves the exact bottleneck that trapped the paper\'s frozen ResNet-50 at 63.4%.\n' +
          '2. It keeps early ImageNet edge/color layers frozen to prevent overfitting on small classes, while unfreezing upper semantic blocks—layer3 and layer4 in ResNet-50, and features[5:] in EfficientNet-B0.\n' +
          '3. It attaches a regularized Dropout(0.3) + Linear(68) classifier and returns split backbone and head parameter groups for differential learning rates.'
      }),

      /* --------------------------------------------------------------------
         13. KEPT VISUAL PROOF — S16a Selective Backbone Unfreezing (Speaker 2)
         -------------------------------------------------------------------- */
      {
        id: 's16a-selective-unfreezing',
        title: 'Selective Backbone Unfreezing',
        breadcrumb: 'Visual · Unfrozen CNNs',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (45s · Visual Architecture Proof):</strong>\n' +
          '1. Visualize what build_finetune_cnn just constructed: Chow &amp; Reyes-Aldasoro\'s ResNet-50 stalled at 63.4% because 100% of convolutional layers stayed frozen.\n' +
          '2. Walk through the three rows: keeping early low-level edge layers frozen while unfreezing upper semantic blocks jumps single-model ResNet-50 to 79.93% and EfficientNet-B0 to 76.76%.\n' +
          '<strong>Dr. Mohamed Atef Q&amp;A Cue:</strong> With ~25–37 training samples per class across 68 classes, full unfreezing overfits early edge filters; unfreezing only upper semantic stages + 10× lower backbone LR gives the optimal bias–variance sweet spot.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Pillar 2 Visual Proof</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Selective Backbone Unfreezing</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-amethyst" data-anim="fade-left" data-delay="180">63.4% → 79.93% Single CNN</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="card card-compact flex-1" style="padding:18px 24px;" data-anim="fade-up" data-delay="140">
              ${s16UnfreezeSvg}
            </div>

            <div class="callout-banner callout-amethyst" data-anim="reveal-wipe" data-delay="440">
              <div class="callout-text" style="font-size:26px;">
                <strong>Key Idea:</strong>
                <span>Freeze generic early edges; unfreeze upper blocks to learn crystal facets, luster, and inclusions.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         14. Black-Box 6/11 — End-to-End CNN Training & Evaluation Controller
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn06-train-eval-cnn',
        eyebrow: 'Act III · Pillar 2 · Black-Box 06 / 11',
        title: 'End-to-End CNN Training Controller',
        breadcrumb: 'Fn 06 · Train CNN',
        pillText: 'train_and_eval_cnn',
        pillClass: 'pill-amethyst',
        accent: 'amethyst',
        codeTitle: 'cell_08_train_controller.py',
        highlightLines: [1, 3, 4, 6],
        annotations: {
          1: '25 epochs · AMP',
          3: '10× diff LR AdamW',
          4: 'Cosine + 0.1 smooth',
          6: 'Best val-loss ckpt'
        },
        code: `def train_and_eval_cnn(arch: str, label: str, epochs: int = 25):
    model, bb_params, head_params = build_finetune_cnn(arch, 68)
    optimizer = AdamW([{"params": bb_params, "lr": 1.5e-4},
                       {"params": head_params, "lr": 1.5e-3}], weight_decay=1e-2)
    scheduler = CosineAnnealingLR(optimizer, T_max=epochs)
    criterion = nn.CrossEntropyLoss(label_smoothing=0.1)  # + AMP + best val ckpt
    return res, model, val_proba, test_pred, test_proba`,
        inputs: 'Backbone name, balanced train/val/test loaders, and 25 epochs.',
        does: 'Trains with 10× differential LR, AdamW, cosine decay, label smoothing (0.1), AMP; saves best val-loss checkpoint; runs one test eval.',
        outputs: 'Best weights, val/test probabilities, Top-1/Top-5/Macro F1, timings.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Cosine Annealing LR and Validation Loss Best Checkpoint Curve">
            <text x="12" y="18" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">COSINE LR SCHEDULE &amp; BEST VAL CHECKPOINT</text>

            <!-- Chart Frame & Axes -->
            <g data-anim="fade-up" data-delay="100">
              <line x1="46" y1="30"  x2="46"  y2="156" stroke="rgba(148,163,184,0.55)" stroke-width="1.6" />
              <line x1="46" y1="156" x2="616" y2="156" stroke="rgba(148,163,184,0.55)" stroke-width="1.6" />
              <line x1="46" y1="72"  x2="616" y2="72"  stroke="rgba(148,163,184,0.16)" stroke-dasharray="4 4" />
              <line x1="46" y1="114" x2="616" y2="114" stroke="rgba(148,163,184,0.16)" stroke-dasharray="4 4" />
              <text x="52"  y="178" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">Ep 1</text>
              <text x="315" y="178" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">Ep 12</text>
              <text x="572" y="178" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">Ep 25</text>
            </g>

            <!-- Cosine Annealing LR Curve (Sapphire) -->
            <path d="M 52 46 C 180 46, 360 144, 606 148" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"
                  data-anim="draw-svg" data-delay="180" data-duration="700" />
            <text x="64" y="42" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="600">Cosine LR (1.5e-4 / 1.5e-3)</text>

            <!-- Val-Loss Curve (Amethyst) -->
            <path d="M 52 68 C 140 94, 240 120, 350 116 C 415 113, 442 104, 466 104 C 510 104, 560 112, 606 116" fill="none" stroke="#a855f7" stroke-width="3.2" stroke-linecap="round"
                  data-anim="draw-svg" data-delay="260" data-duration="750" />
            <text x="64" y="96" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15" font-weight="600">Val Loss (1.79 → 1.25)</text>

            <!-- Vertical guide to best checkpoint -->
            <line x1="466" y1="104" x2="466" y2="156" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" data-anim="draw-svg" data-delay="420" data-duration="350" />

            <!-- Pulsing Best Checkpoint Marker -->
            <g data-anim="pulse-node" style="transform-origin:466px 104px;">
              <circle cx="466" cy="104" r="10" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2.4" />
              <circle cx="466" cy="104" r="4.5" fill="#fcd34d" />
              <rect x="404" y="46" width="166" height="36" rx="9" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8" />
              <text x="487" y="70" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="15" font-weight="700">★ Best Val Ckpt</text>
            </g>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (35s · Black-Box 6/11 · Training Controller):</strong>\n' +
          '1. train_and_eval_cnn orchestrates the entire 25-epoch fine-tuning run on an NVIDIA L4 GPU with Automatic Mixed Precision (AMP).\n' +
          '2. It applies 10× differential AdamW learning rates (1.5e-4 on unfrozen backbone blocks, 1.5e-3 on the new head), cosine annealing decay, and 0.1 label smoothing.\n' +
          '3. After every epoch it tracks validation loss, retains strictly the lowest val-loss weights, and evaluates the 284 test stones exactly once.'
      }),

      /* --------------------------------------------------------------------
         15. Black-Box 7/11 — Batch Probability Inference Engine
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's16-fn07-predict-probs',
        eyebrow: 'Act III · Pillar 2 · Black-Box 07 / 11',
        title: 'Batch Probability Inference Engine',
        breadcrumb: 'Fn 07 · Batch Inference',
        pillText: 'predict_loader_probs',
        pillClass: 'pill-sapphire',
        accent: 'sapphire',
        codeTitle: 'cell_08_predict_probs.py',
        highlightLines: [2, 3, 6, 8],
        annotations: {
          2: 'Zero gradient mode',
          3: 'Deterministic eval',
          6: '68-class Softmax',
          8: 'Probs + latency'
        },
        code: `@torch.no_grad()
def predict_loader_probs(model: nn.Module, loader: DataLoader):
    model.eval()
    probs, t0 = [], time.perf_counter()
    for xb, _ in loader:
        probs.append(torch.softmax(model(xb.to(DEVICE)), dim=1).cpu().numpy())
    elapsed = time.perf_counter() - t0
    return np.vstack(probs), elapsed`,
        inputs: 'Trained CNN model and validation or test batch DataLoader.',
        does: 'Runs gradient-free eval-mode forward passes and converts logits via Softmax.',
        outputs: '68-class probability matrix (N×68) plus exact total inference latency.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Raw Logits through Softmax to 68-Class Probabilities">
            <defs>
              <marker id="bb07-arr-sap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="bb07-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">LOGITS → SOFTMAX → 68-CLASS PROBS</text>

            <!-- Raw Logits Box -->
            <g data-anim="fade-up" data-delay="100">
              <rect x="12" y="36" width="142" height="114" rx="12" fill="#0d1424" stroke="rgba(148,163,184,0.5)" stroke-width="1.6" />
              <text x="83" y="64" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">Raw Logits</text>
              <text x="83" y="92" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">[+4.8, -0.3,</text>
              <text x="83" y="114" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">-1.2, ...]</text>
              <text x="83" y="138" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">N × 68</text>
            </g>

            <!-- Arrow 1 -->
            <path d="M 156 93 L 184 93" fill="none" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#bb07-arr-sap)" data-anim="draw-svg" data-delay="200" data-duration="380" />

            <!-- Softmax Node -->
            <g data-anim="pulse-node" style="transform-origin:252px 93px;">
              <rect x="188" y="48" width="128" height="90" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.2" />
              <text x="252" y="84" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="18" font-weight="700">Softmax</text>
              <text x="252" y="108" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">no_grad()</text>
              <text x="252" y="128" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">eval mode</text>
            </g>

            <!-- Arrow 2 -->
            <path d="M 318 93 L 346 93" fill="none" stroke="#10b981" stroke-width="2.6" marker-end="url(#bb07-arr-em)" data-anim="draw-svg" data-delay="280" data-duration="380" />

            <!-- Normalized 68-Class Probability Bars -->
            <g data-anim="fade-up" data-delay="320">
              <rect x="350" y="30" width="278" height="126" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8" />
              <text x="366" y="54" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">Σ p_i = 1.00 (68 classes)</text>

              <text x="366" y="82" fill="#f8fafc" font-family="var(--font-mono)" font-size="15">c1</text>
              <rect x="396" y="68" width="166" height="16" rx="4" fill="#10b981" />
              <text x="570" y="82" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">0.94</text>

              <text x="366" y="110" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">c2</text>
              <rect x="396" y="96" width="26" height="16" rx="4" fill="#38bdf8" />
              <text x="432" y="110" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">0.03</text>

              <text x="366" y="138" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">c3..68</text>
              <rect x="434" y="124" width="14" height="16" rx="4" fill="#64748b" />
              <text x="458" y="138" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">0.03 rem</text>
            </g>

            <text x="12" y="180" fill="#cbd5e1" font-family="var(--font-sans)" font-size="15">Exact GPU latency logged: ResNet 1.15 s · EffNet 1.12 s (284 test gems)</text>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (25s · Black-Box 7/11 · Probability Inference):</strong>\n' +
          '1. predict_loader_probs cleanly separates model evaluation from training.\n' +
          '2. Running in eval mode with gradients disabled, it passes each validation or test batch through the GPU and applies Softmax to yield calibrated 68-class probability distributions.\n' +
          '3. It also records exact wall-clock inference latency—1.15 s for ResNet-50 and 1.12 s for EfficientNet-B0 across all 284 test gemstones.'
      }),

      /* --------------------------------------------------------------------
         16. Black-Box 8/11 — CNN Soft-Voting Ensemble
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's17-fn08-soft-vote',
        eyebrow: 'Act III · Pillar 2 · Black-Box 08 / 11',
        title: 'CNN Soft-Voting Ensemble',
        breadcrumb: 'Fn 08 · Soft-Vote',
        pillText: 'Top-1: 79.93%',
        pillClass: 'pill-emerald',
        accent: 'emerald',
        codeTitle: 'cell_10_soft_vote.py',
        highlightLines: [2, 3, 4],
        annotations: {
          2: 'Zero-param 50/50',
          3: 'Test probability avg',
          4: 'Final class argmax'
        },
        code: `# Zero-parameter 50/50 probability average (no tuning on test set)
val_proba_ens = 0.5 * val_proba_resnet + 0.5 * val_proba_effnet
proba_ens     = 0.5 * proba_resnet     + 0.5 * proba_effnet
pred_ens      = np.argmax(proba_ens, axis=1)
# Test: 79.93% Top-1 | 96.83% Top-5 | 79.49% Macro F1`,
        inputs: '68-class probability matrices from ResNet-50 and EfficientNet-B0.',
        does: 'Computes a zero-parameter 50/50 probability average and selects argmax.',
        outputs: 'Combined probabilities, predictions, Top-1 (79.93%), Top-5 (96.83%), Macro F1 (79.49%).',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="50/50 ResNet-50 and EfficientNet-B0 Soft-Vote Ensemble">
            <defs>
              <marker id="bb08-arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
              </marker>
              <marker id="bb08-arr-sap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="bb08-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">ZERO-PARAMETER 50 / 50 SOFT-VOTE</text>

            <!-- Top-Left: ResNet-50 -->
            <g data-anim="fade-up" data-delay="100">
              <rect x="12" y="32" width="194" height="64" rx="11" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="2" />
              <text x="109" y="59" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">0.5 × ResNet-50</text>
              <text x="109" y="82" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15">P_res (N × 68)</text>
            </g>

            <!-- Bottom-Left: EfficientNet-B0 -->
            <g data-anim="fade-up" data-delay="160">
              <rect x="12" y="112" width="194" height="64" rx="11" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2" />
              <text x="109" y="139" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">0.5 × EffNet-B0</text>
              <text x="109" y="162" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">P_eff (N × 68)</text>
            </g>

            <!-- Merging Animated Paths -->
            <path d="M 208 64 C 244 64, 244 96, 266 98" fill="none" stroke="#a855f7" stroke-width="2.8" marker-end="url(#bb08-arr-am)" data-anim="draw-svg" data-delay="220" data-duration="460" />
            <path d="M 208 144 C 244 144, 244 112, 266 110" fill="none" stroke="#38bdf8" stroke-width="2.8" marker-end="url(#bb08-arr-sap)" data-anim="draw-svg" data-delay="260" data-duration="460" />

            <!-- Center Plus Merge Node -->
            <g data-anim="pulse-node" style="transform-origin:292px 104px;">
              <circle cx="292" cy="104" r="24" fill="rgba(245,158,11,0.20)" stroke="#f59e0b" stroke-width="2.4" />
              <text x="292" y="112" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="26" font-weight="700">+</text>
            </g>

            <!-- Output Arrow -->
            <path d="M 318 104 L 352 104" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#bb08-arr-em)" data-anim="draw-svg" data-delay="340" data-duration="400" />

            <!-- Right Combined Peak Card -->
            <g data-anim="fade-up" data-delay="380">
              <rect x="358" y="38" width="270" height="132" rx="14" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.2" />
              <text x="493" y="66" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">COMBINED PEAK</text>
              <text x="493" y="102" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="24" font-weight="700">79.93% Top-1</text>
              <text x="493" y="132" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="17" font-weight="700">96.83% Top-5</text>
              <text x="493" y="156" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">79.49% Macro F1</text>
            </g>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 8/11 · Soft-Voting Ensemble):</strong>\n' +
          '1. Because ResNet-50 (residual blocks) and EfficientNet-B0 (MBConv + Squeeze-and-Excitation) learn complementary visual cues, this block averages their 68-class probabilities 50/50.\n' +
          '2. Using fixed equal weights adds ZERO tuned parameters—preventing any ensemble overfitting.\n' +
          '3. On the 284 unseen test stones, Soft-Vote delivers 79.93% Top-1, 96.83% Top-5, and our highest Macro F1 of 79.49%.'
      }),

      /* --------------------------------------------------------------------
         17. Black-Box 9/11 — Validation-Based Model Selector
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's17-fn09-model-selector',
        eyebrow: 'Act III · Pillar 2 · Black-Box 09 / 11',
        title: 'Validation-Based Model Selector',
        breadcrumb: 'Fn 09 · Model Selector',
        pillText: 'Val Winner: 85.34%',
        pillClass: 'pill-gold',
        accent: 'gold',
        codeTitle: 'cell_10_val_selector.py',
        highlightLines: [1, 4, 6],
        annotations: {
          1: '3 DL candidates',
          4: '85.34% Val Top-1',
          6: 'Zero test peeking'
        },
        code: `dl_candidates = [
    ("Unfrozen ResNet-50",       acc(va_y, argmax(val_proba_resnet)), pred_resnet),
    ("Unfrozen EfficientNet-B0", acc(va_y, argmax(val_proba_effnet)), pred_effnet),
    ("CNN Soft-Vote",            acc(va_y, argmax(val_proba_ens)),    pred_ens),
]
best_dl_name, best_dl_val_acc, best_dl_pred = max(dl_candidates, key=lambda x: x[1])`,
        inputs: 'Validation probabilities and true validation labels for all 3 candidates.',
        does: 'Ranks candidates strictly on Validation Top-1 (85.34% wins) without touching test.',
        outputs: 'Winning system identity (CNN Soft-Vote) and locked test predictions.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Validation Top-1 Leaderboard with Locked Test Badge">
            <text x="12" y="20" fill="#fcd34d" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">VALIDATION TOP-1 (n = 307)</text>

            <!-- Test Locked Badge -->
            <g data-anim="fade-up" data-delay="120">
              <rect x="452" y="4" width="176" height="28" rx="14" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-width="1.6" />
              <text x="540" y="23" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="15" font-weight="700">TEST LOCKED</text>
            </g>

            <!-- Row 1: EfficientNet-B0 -->
            <g data-anim="fade-up" data-delay="160">
              <text x="12" y="64" fill="#cbd5e1" font-family="var(--font-display)" font-size="16" font-weight="600">EffNet-B0</text>
              <rect x="148" y="46" width="388" height="24" rx="6" fill="#0d1424" />
              <rect x="148" y="46" width="302" height="24" rx="6" fill="#38bdf8" />
              <text x="548" y="64" fill="#7dd3fc" font-family="var(--font-mono)" font-size="17" font-weight="700">82.74%</text>
            </g>

            <!-- Row 2: ResNet-50 -->
            <g data-anim="fade-up" data-delay="240">
              <text x="12" y="108" fill="#cbd5e1" font-family="var(--font-display)" font-size="16" font-weight="600">ResNet-50</text>
              <rect x="148" y="90" width="388" height="24" rx="6" fill="#0d1424" />
              <rect x="148" y="90" width="332" height="24" rx="6" fill="#a855f7" />
              <text x="548" y="108" fill="#d8b4fe" font-family="var(--font-mono)" font-size="17" font-weight="700">84.04%</text>
            </g>

            <!-- Row 3: Pulsing Gold Winner Soft-Vote -->
            <g data-anim="pulse-node" style="transform-origin:320px 156px;">
              <rect x="6" y="128" width="628" height="54" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2.2" />
              <text x="18" y="161" fill="#fcd34d" font-family="var(--font-display)" font-size="17" font-weight="700">★ Soft-Vote</text>
              <rect x="148" y="142" width="388" height="26" rx="6" fill="#0d1424" />
              <rect x="148" y="142" width="368" height="26" rx="6" fill="#f59e0b" />
              <text x="546" y="161" fill="#fcd34d" font-family="var(--font-mono)" font-size="18" font-weight="700">85.34%</text>
            </g>

            <!-- Animated Leader Highlight Line -->
            <path d="M 148 186 L 516 186" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round" data-anim="draw-svg" data-delay="360" data-duration="500" />
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (25s · Black-Box 9/11 · Validation Selector):</strong>\n' +
          '1. Never pick a winning model by peeking at test accuracy—this block enforces strict validation-only selection.\n' +
          '2. It ranks Unfrozen ResNet-50 (84.04%), Unfrozen EfficientNet-B0 (82.74%), and CNN Soft-Vote (85.34%) strictly on the 307-image validation set.\n' +
          '3. CNN Soft-Vote wins cleanly and locks in its test predictions before any test-set comparison.'
      }),

      /* --------------------------------------------------------------------
         18. KEPT VISUAL PROOF — S17b Validation-Locked 50/50 Soft-Vote (Speaker 2)
         -------------------------------------------------------------------- */
      {
        id: 's17b-validation-softvote',
        title: 'Validation-Locked 50/50 Soft-Vote',
        breadcrumb: 'Visual · Val Selection',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (45s · Validation Discipline &amp; Complementarity):</strong>\n' +
          '1. Every checkpoint is chosen strictly by minimum validation loss (ResNet-50: 1.791 → 1.250; EffNet-B0: 2.057 → 1.311), and the winning DL architecture is chosen strictly on the 307-image validation set BEFORE touching the 284 test images.\n' +
          '2. ResNet-50 scores 84.04% Val Top-1, EfficientNet-B0 scores 82.74%, and their zero-parameter 50/50 Soft-Vote wins at 85.34%!\n' +
          '<strong>Dr. Mohamed Atef Q&amp;A Cue:</strong> Equal 0.5/0.5 weights introduce zero extra tuned parameters and prevent validation/test overfitting while lifting Test Top-5 from 96.13% to 96.83% and Macro F1 from 78.97% to 79.49%.',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Zero Test-Set Peeking</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Validation-Locked 50/50 Soft-Vote</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-gold" data-anim="fade-left" data-delay="180">Validation n = 307</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="split-55-45 flex-1">
              <div class="card card-accent-gold stack-lg" style="justify-content:center;" data-anim="fade-right" data-delay="160">
                <div class="card-label text-gold" style="font-size:19px;">Validation Top-1 Accuracy (n = 307)</div>

                <div class="stack-md">
                  <div class="metric-bar-row" style="gap:10px;">
                    <div class="metric-bar-meta" style="font-size:24px;">
                      <span class="text-secondary">Unfrozen EfficientNet-B0</span>
                      <strong class="font-mono text-sapphire">82.74%</strong>
                    </div>
                    <div class="metric-bar-track" style="height:16px;">
                      <div class="metric-bar-fill" data-anim="bar" data-value="82.74%" data-delay="240"></div>
                    </div>
                  </div>

                  <div class="metric-bar-row" style="gap:10px;">
                    <div class="metric-bar-meta" style="font-size:24px;">
                      <span class="text-secondary">Unfrozen ResNet-50</span>
                      <strong class="font-mono text-amethyst">84.04%</strong>
                    </div>
                    <div class="metric-bar-track" style="height:16px;">
                      <div class="metric-bar-fill fill-amethyst" data-anim="bar" data-value="84.04%" data-delay="320"></div>
                    </div>
                  </div>

                  <div class="metric-bar-row" style="gap:10px;">
                    <div class="metric-bar-meta" style="font-size:26px;">
                      <strong class="text-primary">50/50 Soft-Vote (Selected)</strong>
                      <strong class="font-mono text-gold">85.34%</strong>
                    </div>
                    <div class="metric-bar-track" style="height:20px;">
                      <div class="metric-bar-fill fill-gold" data-anim="bar" data-value="85.34%" data-delay="400"></div>
                    </div>
                  </div>
                </div>

                <p class="caption-text" style="font-size:20px;">
                  Min val loss: ResNet-50 <span class="font-mono text-secondary">1.791 → 1.250</span> · EffNet-B0 <span class="font-mono text-secondary">2.057 → 1.311</span>
                </p>
              </div>

              <div class="card card-accent-amethyst stack-md" style="justify-content:center;" data-anim="fade-left" data-delay="260">
                <div class="card-label text-amethyst" style="font-size:19px;">Why Combine Two Backbones?</div>
                <ul class="bullet-list" style="gap:26px;">
                  <li><strong>Zero Peeking:</strong> Locked strictly on validation before test.</li>
                  <li><strong>Diverse Errors:</strong> Residual convs complement MBConv/SE blocks.</li>
                  <li><strong>Better Calibration:</strong> Test Top-5 hits <strong class="font-mono text-emerald">96.83%</strong>, F1 <strong class="font-mono text-emerald">79.49%</strong>.</li>
                </ul>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         19. Black-Box 10/11 — Master Ablation & Before/After Error Comparator
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's17-fn10-ablation-comparator',
        eyebrow: 'Act III · Pillar 2 · Black-Box 10 / 11',
        title: 'Master Ablation & Error Comparator',
        breadcrumb: 'Fn 10 · Ablation & Errors',
        pillText: 'Errors: 21 → 7',
        pillClass: 'pill-emerald',
        accent: 'emerald',
        codeTitle: 'cell_10_12_ablation_diff.py',
        highlightLines: [1, 4, 5, 6],
        annotations: {
          1: 'All 8 systems',
          4: 'Blind RF confusion',
          5: 'Winning DL confusion',
          6: 'Top-10 pair diff'
        },
        code: `ablation_df = pd.DataFrame([
    ref_human, ref_frozen_resnet, ref_oracle_rf,
    res_ora_rf, res_bl_rf, res_resnet, res_effnet, res_ens,
])
cm_before = confusion_matrix(y_te_true, pred_bl_rf, labels=np.arange(68))
cm_after  = confusion_matrix(te_y, best_dl_pred, labels=np.arange(68))
# Exports final_ablation_table.csv + fig1_ablation + fig2_confused_pairs`,
        inputs: 'All 8 system metrics plus Blind RF vs. winning CNN test predictions.',
        does: 'Consolidates baselines vs. contribution and counts eliminated Top-10 error pairs (21 → 7).',
        outputs: 'Master ablation table, benchmark chart, and Before/After pair chart.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Before and After Error Drop from Blind RF to Soft-Vote">
            <defs>
              <marker id="bb10-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">BEFORE / AFTER TEST ERROR DROP (n = 284)</text>

            <!-- Left Panel: Total Test Errors 99 -> 57 -->
            <g data-anim="fade-up" data-delay="120">
              <rect x="12" y="30" width="382" height="152" rx="12" fill="#0d1424" stroke="rgba(148,163,184,0.42)" stroke-width="1.6" />
              <text x="26" y="54" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15" font-weight="600">Total Misclassifications</text>

              <!-- Blind RF Bar (99) -->
              <text x="26" y="88" fill="#fda4af" font-family="var(--font-display)" font-size="16" font-weight="700">Blind RF</text>
              <rect x="126" y="70" width="218" height="24" rx="6" fill="#f43f5e" />
              <text x="352" y="88" fill="#fda4af" font-family="var(--font-mono)" font-size="17" font-weight="700">99</text>

              <!-- Soft-Vote Bar (57) -->
              <text x="26" y="140" fill="#6ee7b7" font-family="var(--font-display)" font-size="16" font-weight="700">Soft-Vote</text>
              <rect x="126" y="122" width="126" height="24" rx="6" fill="#10b981" />
              <text x="262" y="140" fill="#6ee7b7" font-family="var(--font-mono)" font-size="17" font-weight="700">57</text>

              <text x="26" y="170" fill="#fcd34d" font-family="var(--font-mono)" font-size="16" font-weight="700">-42.4% Overall Errors</text>
            </g>

            <!-- Animated Drop Arrow inside Left Panel -->
            <path d="M 332 98 C 322 116, 294 126, 268 126" fill="none" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#bb10-arr-gold)" data-anim="draw-svg" data-delay="260" data-duration="500" />

            <!-- Right Panel: Top-10 Look-Alike Pairs 21 -> 7 -->
            <g data-anim="pulse-node" style="transform-origin:518px 106px;">
              <rect x="408" y="30" width="220" height="152" rx="14" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.2" />
              <text x="518" y="60" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">TOP-10 PAIRS</text>
              <text x="518" y="110" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="34" font-weight="700">21 → 7</text>
              <text x="518" y="142" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="17" font-weight="700">-66.7% Cut</text>
              <text x="518" y="168" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-sans)" font-size="15">Look-alike errors</text>
            </g>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (30s · Black-Box 10/11 · Master Ablation &amp; Error Diff):</strong>\n' +
          '1. This reporting block brings every system together—human gemmologists, paper baselines, classical audits, and our fine-tuned CNNs—into one controlled ablation table.\n' +
          '2. It also computes the exact Before-vs-After confusion matrix diff between Blind RF and CNN Soft-Vote, revealing that Top-10 look-alike gemstone confusions plummet by 66.7% (from 21 errors down to 7).\n' +
          '3. We will inspect both exported figures in detail right in Act IV.'
      }),

      /* --------------------------------------------------------------------
         20. Black-Box 11/11 — Single-Image Blind Inference Demo
         -------------------------------------------------------------------- */
      makeBlackBoxSlide({
        id: 's18-fn11-live-demo-fn',
        eyebrow: 'Act III · Pillar 2 · Black-Box 11 / 11',
        title: 'Single-Image Blind Inference Demo',
        breadcrumb: 'Fn 11 · Live Demo Fn',
        pillText: 'demo_predict_unseen',
        pillClass: 'pill-emerald',
        accent: 'emerald',
        codeTitle: 'cell_14_live_demo.py',
        highlightLines: [2, 3, 4, 6],
        annotations: {
          2: '100% blind entry',
          3: 'Quality Gate + crop',
          4: '224×224 eval tensor',
          6: '50/50 Soft-Vote Top-5'
        },
        code: `@torch.no_grad()
def demo_predict_unseen(image_path: str, true_label: str = "Unknown"):
    masked, win_mask, branch, _, _ = segment_blind(raw)
    cropped = tight_crop_gem(masked, win_mask, pad_ratio=0.10)
    x = eval_tf(Image.fromarray(cropped)).unsqueeze(0).to(DEVICE)
    probs = 0.5 * softmax(model_resnet(x)) + 0.5 * softmax(model_effnet(x))
    # Ranks Top-5 classes & saves 3-panel visual summary`,
        inputs: 'One raw unseen gemstone photo plus both fine-tuned CNN models.',
        does: 'Runs blind segmentation, tight crop, and 50/50 Soft-Vote to rank Top-5 identities.',
        outputs: 'Top-5 classes, confidence % (Emerald 94.7%), and 3-panel summary chart.',
        visualSvg: `
          <svg viewBox="0 0 640 195" width="100%" height="185" preserveAspectRatio="xMidYMid meet" aria-label="Single Unseen Emerald Live Inference Flow">
            <defs>
              <marker id="bb11-arr-sap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="bb11-arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
              </marker>
              <marker id="bb11-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
            <text x="12" y="18" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700" letter-spacing="0.06em">SINGLE-IMAGE BLIND INFERENCE</text>

            <!-- Stage 1: Unseen Emerald -->
            <g data-anim="fade-up" data-delay="100">
              <rect x="10" y="38" width="114" height="110" rx="11" fill="#0d1424" stroke="rgba(148,163,184,0.5)" stroke-width="1.6" />
              <text x="67" y="68" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">UNSEEN</text>
              <text x="67" y="98" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">Emerald</text>
              <text x="67" y="124" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Raw RGB</text>
            </g>

            <!-- Arrow 1 -->
            <path d="M 126 93 L 148 93" fill="none" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#bb11-arr-sap)" data-anim="draw-svg" data-delay="180" data-duration="350" />

            <!-- Stage 2: Blind Crop -->
            <g data-anim="fade-up" data-delay="200">
              <rect x="152" y="38" width="118" height="110" rx="11" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.8" />
              <text x="211" y="68" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">GATE+CROP</text>
              <text x="211" y="98" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">Blind Crop</text>
              <text x="211" y="124" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">224×224</text>
            </g>

            <!-- Arrow 2 -->
            <path d="M 272 93 L 294 93" fill="none" stroke="#a855f7" stroke-width="2.6" marker-end="url(#bb11-arr-am)" data-anim="draw-svg" data-delay="260" data-duration="350" />

            <!-- Stage 3: Dual CNN -->
            <g data-anim="fade-up" data-delay="280">
              <rect x="298" y="38" width="114" height="110" rx="11" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="1.8" />
              <text x="355" y="68" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15">50 / 50</text>
              <text x="355" y="98" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="17" font-weight="700">Dual CNN</text>
              <text x="355" y="124" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="15">8.0 ms</text>
            </g>

            <!-- Arrow 3 -->
            <path d="M 414 93 L 436 93" fill="none" stroke="#10b981" stroke-width="2.6" marker-end="url(#bb11-arr-em)" data-anim="draw-svg" data-delay="340" data-duration="350" />

            <!-- Stage 4: Pulsing Emerald 94.7% Top-5 Bar -->
            <g data-anim="pulse-node" style="transform-origin:535px 93px;">
              <rect x="440" y="32" width="190" height="122" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2.2" />
              <text x="454" y="58" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">TOP-1 · EMERALD</text>
              <rect x="454" y="68" width="160" height="22" rx="5" fill="#10b981" />
              <text x="534" y="85" text-anchor="middle" fill="#060911" font-family="var(--font-mono)" font-size="16" font-weight="700">94.7%</text>

              <text x="454" y="116" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Bixbite</text>
              <rect x="532" y="104" width="14" height="14" rx="3" fill="#64748b" />
              <text x="554" y="116" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">0.4%</text>

              <text x="454" y="140" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">Diopside</text>
              <rect x="532" y="128" width="10" height="14" rx="3" fill="#64748b" />
              <text x="550" y="140" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">0.3%</text>
            </g>

            <text x="12" y="180" fill="#cbd5e1" font-family="var(--font-sans)" font-size="15">End-to-end deployment: zero labels needed from raw photo to Top-5</text>
          </svg>
        `,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (25s · Black-Box 11/11 · Live Demo Function):</strong>\n' +
          '1. Our final black-box function packages both pillars into a single real-world deployment call: demo_predict_unseen.\n' +
          '2. Feed it one raw, unlabeled gemstone photograph—it executes Dual-Otsu, Quality Gate selection, tight cropping, and 50/50 Soft-Vote inference automatically.\n' +
          '3. Let\'s look at its live output on an unseen Emerald photograph on the next slide!'
      }),

      /* --------------------------------------------------------------------
         21. KEPT VISUAL PROOF — S18 End-to-End Live Blind Inference (Speaker 2)
         -------------------------------------------------------------------- */
      {
        id: 's18-live-inference-walkthrough',
        title: 'End-to-End Live Blind Inference',
        breadcrumb: 'Visual · Live Demo',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>Speaker 2 — Mina Shohdy ElHanash (45s · Live Real-World Deployment Proof):</strong>\n' +
          '1. Show the complete end-to-end story on a single unseen test photo—an Emerald resting on a dark reflective surface—with ZERO human label input.\n' +
          '2. Trace the 5-step top strip into Figure 4 below: raw photo → Dual-Otsu → Quality Gate picks Grayscale (Q=0.89 vs 0.51 Saturation) and strips the reflection → Tight Crop zooms cleanly onto the octagonal stone → 50/50 Soft-Vote predicts Emerald with 94.7% confidence (runner-ups Bixbite 0.4%, Chrome Diopside 0.3%, Tsavorite 0.3%, Amazonite 0.2%).\n' +
          '3. Highlight the bottom latency strip: all 284 test gemstones are classified in 2.27 seconds total (~8.0 ms per stone on an L4 GPU)—4,635× faster than the best human gemmologist who needed 175 minutes (10,500 seconds) while scoring 13.03 percentage points lower!\n' +
          '4. Lead into Act IV: "Now let\'s examine the full controlled ablation benchmark across all 284 unseen gemstones."',
        html: `
          <div class="slide-header">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act III · Real-World Zero-Label Deployment</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">End-to-End Live Blind Inference</h2>
            </div>
            <div class="slide-header-aside">
              <span class="pill pill-emerald" data-anim="fade-left" data-delay="180">Top-1: Emerald (94.7%)</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="card card-compact" style="height:126px; padding:10px 18px;" data-anim="fade-up" data-delay="120">
              ${s18LivePipelineHtml}
            </div>

            <div class="media-frame flex-1" data-anim="scale-in" data-delay="220">
              <div class="media-frame-viewport is-light-plot" style="padding:12px 18px;">
                <img src="assets/notebook_contrib/fig4_live_demo_emerald.png"
                     alt="Live Blind Inference Demo on Unseen Emerald Photo showing Raw Input, Blind Grayscale Tight Crop, and 94.7% Emerald Top-5 Prediction" />
              </div>
              <div class="media-frame-caption" style="font-size:19px;">
                <strong>Fig. 4 (Live Demo):</strong>
                <span>Unseen Emerald → Blind Grayscale Tight Crop → 94.7% Top-1 (all runner-ups &lt; 0.5%)</span>
              </div>
            </div>

            <div class="grid-3" data-anim="stagger" data-delay="340" data-stagger="85">
              <div class="kpi-card card-accent-emerald" style="padding:18px 24px; gap:6px;">
                <div class="card-label text-emerald" style="font-size:18px;">284-Gem Inference</div>
                <div class="kpi-value kpi-value-sm text-emerald" data-anim="counter" data-to="2.27" data-decimals="2" data-suffix=" s">2.27 s</div>
                <div class="kpi-sub" style="font-size:18px;">ResNet 1.15s + EffNet 1.12s</div>
              </div>

              <div class="kpi-card card-accent-sapphire" style="padding:18px 24px; gap:6px;">
                <div class="card-label text-sapphire" style="font-size:18px;">Mean Latency</div>
                <div class="kpi-value kpi-value-sm text-sapphire" data-anim="counter" data-to="8.0" data-decimals="1" data-suffix=" ms">8.0 ms</div>
                <div class="kpi-sub" style="font-size:18px;">Per stone · NVIDIA L4</div>
              </div>

              <div class="kpi-card card-accent-gold" style="padding:18px 24px; gap:6px;">
                <div class="card-label text-gold" style="font-size:18px;">vs. Best Expert</div>
                <div class="kpi-value kpi-value-sm text-gold" data-anim="counter" data-to="4635" data-decimals="0" data-suffix="×">4,635×</div>
                <div class="kpi-sub" style="font-size:18px;">vs. 175 min · +13.03 pp acc</div>
              </div>
            </div>
          </div>
        `
      }
    ]
  });
})();
