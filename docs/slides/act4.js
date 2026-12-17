/* ==========================================================================
   ACT IV — Climax Benchmark Results, Error Reduction, Ablations & Q&A Defense
   ECE465 · Signal Processing for Multimedia · Supervisor: Dr. Mohamed Atef
   Speaker 1: Sherif Emad Naem (23P0417) · Speaker 2: Mina Shohdy ElHanash (2300435)
   All numbers verified against research/contrib_impl_report.md & paper_impl_report.md
   ========================================================================== */

(function () {
  'use strict';

  window.GemDeck.registerAct({
    id: 'act4',
    order: 4,
    title: 'Act IV · Results, Impact & Defense',
    shortTitle: 'ACT IV · RESULTS & IMPACT',
    defaultSpeaker: 'speaker2',
    slides: [
      /* ====================================================================
         Slide 1 (45s · speaker2): Headline Benchmark — 9-Model Ablation
         ==================================================================== */
      {
        id: 'act4-headline-benchmark',
        title: 'Headline Benchmark: 79.93% Top-1 & 96.83% Top-5',
        breadcrumb: 'Headline Benchmark',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>[Act IV · 45s · Speaker 2 — Mina Shohdy ElHanash · Climax Benchmark]</strong>\n' +
          '1. Anchor the audience on the test protocol: every single bar is evaluated on the exact same 284 unseen test images across 68 gemstone classes.\n' +
          '2. Walk bottom-to-top: the average of 3 professional gemmologists sits at 52.1%, the paper\'s frozen ResNet-50 at 63.4%, and our 100% blind classical RF at 65.14% (nearly matching the best human expert at 66.9% who needed 175 minutes).\n' +
          '3. Highlight the breakthrough: unfreezing upper semantic blocks jumps EfficientNet-B0 to 76.76% and ResNet-50 to 79.93%, and our validation-selected 50/50 Soft-Vote Ensemble locks in 79.93% Top-1 (227/284), 96.83% Top-5 (275/284), and 79.49% Macro F1 in just 2.27 seconds.\n' +
          '4. Emphasize the three deltas on the right: +16.53 pp over Paper Frozen ResNet-50, +13.03 pp over the Best Gemmologist, and +10.53 pp over the Paper\'s leaked Oracle RF — with zero test-time label leakage.',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Controlled Unseen Benchmark (n = 284 · 68 Classes)</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                Blind Soft-Vote Hits <span class="gradient-emerald">79.93% Top-1</span>
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-emerald" style="font-size:18px;">Zero Leakage</span>
              <span class="pill pill-gold" style="font-size:18px;">96.83% Top-5</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="split-60-40 flex-1" style="grid-template-columns:1.62fr 1fr; gap:30px;">
              <!-- Left: Centerpiece Pure SVG Animated Horizontal Bar Chart -->
              <div class="card card-compact chart-card" data-anim="fade-up" data-delay="140" style="padding:24px 28px;">
                <div class="row-between">
                  <div class="card-label" style="font-size:18px;">Unseen Test Accuracy (%) — All 9 Models</div>
                  <span class="caption-text font-mono" style="font-size:18px;">227 / 284 Top-1</span>
                </div>
                <div id="s19-ablation-hbar" class="chart-mount" style="min-height:0;"></div>
              </div>

              <!-- Right: 3 Bold Animated KPI Delta Cards -->
              <div class="stack-md" style="justify-content:center; gap:24px;" data-anim="stagger" data-delay="220">
                <div class="card card-accent-emerald" style="padding:26px 28px;">
                  <div class="card-label text-emerald" style="font-size:18px;">vs. Paper Frozen ResNet-50</div>
                  <div class="kpi-value text-emerald" style="font-size:58px; margin:8px 0;" data-anim="counter" data-to="16.53" data-decimals="2" data-prefix="+" data-suffix=" pp" data-delay="120">+0.00 pp</div>
                  <div class="body-sm" style="font-size:22px;">63.40% → 79.93% (+47 gems)</div>
                </div>

                <div class="card card-accent-gold" style="padding:26px 28px;">
                  <div class="card-label text-gold" style="font-size:18px;">vs. Best Human Expert</div>
                  <div class="kpi-value text-gold" style="font-size:58px; margin:8px 0;" data-anim="counter" data-to="13.03" data-decimals="2" data-prefix="+" data-suffix=" pp" data-delay="160">+0.00 pp</div>
                  <div class="body-sm" style="font-size:22px;">66.90% (175 min) → 2.27s</div>
                </div>

                <div class="card card-accent-amethyst" style="padding:26px 28px;">
                  <div class="card-label text-amethyst" style="font-size:18px;">vs. Paper Leaked Oracle RF</div>
                  <div class="kpi-value text-amethyst" style="font-size:58px; margin:8px 0;" data-anim="counter" data-to="10.53" data-decimals="2" data-prefix="+" data-suffix=" pp" data-delay="200">+0.00 pp</div>
                  <div class="body-sm" style="font-size:22px;">69.40% Oracle → 100% Blind</div>
                </div>
              </div>
            </div>
          </div>
        `,
        charts: [
          {
            selector: '#s19-ablation-hbar',
            config: {
              type: 'horizontalBar',
              width: 980,
              rowHeight: 58,
              labelWidth: 280,
              valueWidth: 100,
              max: 100,
              unit: '%',
              decimals: 2,
              referenceLines: [
                { value: 69.4, label: 'Paper Best (69.4%)', color: 'gold' }
              ],
              data: [
                { label: 'Blind 50/50 Soft-Vote (Ours)', sublabel: 'Top-5: 96.83% · F1: 79.49% · 2.27s', value: 79.93, color: 'emerald', highlight: true },
                { label: 'Blind Unfrozen ResNet-50', sublabel: 'Top-5: 96.13% · F1: 78.97% · 1.15s', value: 79.93, color: 'emerald' },
                { label: 'Blind Unfrozen EfficientNet-B0', sublabel: 'Top-5: 94.72% · F1: 75.81% · 1.12s', value: 76.76, color: 'sapphire' },
                { label: 'Paper-Impl Frozen ResNet-50', sublabel: 'Raw RGB + WRS · Top-5: 91.55%', value: 71.13, color: 'amethyst' },
                { label: 'Paper Leaked Oracle RF (2022)', sublabel: 'Label-leaked seg · Top-5: 94.40%', value: 69.40, color: 'gold' },
                { label: 'Best Human Gemmologist', sublabel: '175 min manual · 190 / 284', value: 66.90, color: 'gold' },
                { label: 'Blind Gate + RF (Ours)', sublabel: 'Zero leakage · F1: 64.32%', value: 65.14, color: 'sapphire' },
                { label: 'Paper Frozen ResNet-50 (2022)', sublabel: 'Frozen conv · Top-5: 91.50%', value: 63.40, color: 'ruby' },
                { label: 'Avg Human Expert (3 Pros)', sublabel: '66.9% / 46.8% / 42.6% mean', value: 52.10, color: 'slate' }
              ]
            }
          }
        ]
      },

      /* ====================================================================
         Slide 2 (40s · speaker2): Notebook Verification & 4,635× Speedup
         ==================================================================== */
      {
        id: 'act4-benchmark-verification',
        title: 'Notebook Verification & 4,635× Speedup',
        breadcrumb: 'Verification & Speed',
        speaker: 'speaker2',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>[Act IV · 40s · Speaker 2 — Mina Shohdy ElHanash · Reproducibility & Latency]</strong>\n' +
          '1. Show the raw matplotlib verification plate exported directly from our Seed-42 L4 GPU notebook.\n' +
          '2. Emphasize speed: evaluating all 284 unseen gemstones takes just 2.27 seconds total (1.15s ResNet-50 + 1.12s EfficientNet-B0), compared to 175 minutes for the top human gemmologist — roughly 4,635× faster.\n' +
          '3. Reiterate strict scientific hygiene: the 50/50 Soft-Vote weights were selected solely on the 15% validation split (85.34% Val accuracy); the 284-image test set was evaluated exactly once.',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Reproducible Notebook Evidence</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                Verified on L4 GPU: <span class="gradient-emerald">4,635× Faster</span> Than Experts
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-sapphire" style="font-size:18px;">Seed 42 · Val-Selected</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="split-60-40 flex-1" style="gap:32px;">
              <!-- Left: Full-Size Verified Notebook Plot Plate -->
              <div class="media-frame" data-anim="scale-in" data-delay="140">
                <div class="media-frame-viewport is-light-plot" style="padding:18px 22px;">
                  <img src="assets/notebook_contrib/fig1_ablation_benchmark.png" alt="Notebook Master Ablation Benchmark Plot" />
                </div>
                <div class="media-frame-caption" style="padding:12px 20px; font-size:18px;">
                  <strong>Direct Notebook Output</strong>
                  <span class="font-mono">L4 GPU · 68 Classes · 284 Test Gems</span>
                </div>
              </div>

              <!-- Right: Speed Hero Card + 4 Crisp Bullets -->
              <div class="stack-md" style="justify-content:center; gap:24px;">
                <div class="card card-accent-gold" data-anim="fade-up" data-delay="200" style="padding:26px 30px;">
                  <div class="card-label text-gold" style="font-size:18px;">Full Test-Set Inference Time</div>
                  <div class="row-between" style="margin-top:8px;">
                    <div class="kpi-value text-gold" style="font-size:64px;" data-anim="counter" data-to="2.27" data-decimals="2" data-suffix="s" data-delay="260">0.00s</div>
                    <div class="body-sm font-mono" style="font-size:22px; text-align:right;">vs. 175 min<br/>Best Expert</div>
                  </div>
                </div>

                <div class="card flex-1" data-anim="fade-up" data-delay="280" style="padding:28px 32px; display:flex; align-items:center;">
                  <ul class="bullet-list" data-anim="stagger" data-delay="340" style="gap:20px; font-size:25px;">
                    <li><strong>227 / 284</strong> Top-1 accuracy (79.93%).</li>
                    <li><strong>275 / 284</strong> Top-5 shortlist (96.83%).</li>
                    <li><strong>79.49%</strong> Macro F1 across 68 species.</li>
                    <li><strong>Zero</strong> test-set tuning or label leakage.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 3 (55s · speaker2): Crushing Lookalike Confusions (-66.7%)
         ==================================================================== */
      {
        id: 'act4-error-reduction',
        title: 'Crushing Lookalike Confusions (-66.7%)',
        breadcrumb: 'Error Reduction',
        speaker: 'speaker2',
        duration: 0.92,
        durationSec: 55,
        notes:
          '<strong>[Act IV · 55s · Speaker 2 — Mina Shohdy ElHanash · Lookalike Disambiguation]</strong>\n' +
          '1. Point directly to the extracted notebook chart on the left: these are the Top-10 most confused gemstone pairs from our Blind Random Forest (522-d RGB+LBP).\n' +
          '2. Combined errors across those 10 hardest pairs plummet from 21 down to 7 — a 66.7% error reduction — with 5 out of 10 pairs completely eliminated to zero errors.\n' +
          '3. The 5 zeroed pairs are: Rhodolite→Kunzite, Sapphire Pink→Kunzite, Zircon→Aquamarine, Sapphire Blue→Tanzanite, and Rhodolite→Bixbite (all 2 → 0).\n' +
          '4. Why? Classical 3D RGB color histograms discard spatial geometry, blurring lookalikes like Emerald vs. Tsavorite (our live demo separates them at 94.7% vs 0.3%), Sapphire Purple vs. Amethyst (2 → 1), and Almandine vs. Pyrope.\n' +
          '5. Tight crops + unfrozen upper conv layers inspect facet geometry, internal inclusions, and specular luster. Remaining edge cases (Aquamarine→Topaz 2→2; Citrine→Beryl Golden 3→2) sit near the physical RGB optical ceiling.',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Fine-Grained Error Forensics</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                Lookalike Errors Cut by <span class="gradient-emerald">-66.7%</span>
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-emerald" style="font-size:18px;">21 → 7 Errors</span>
              <span class="pill pill-amethyst" style="font-size:18px;">5 / 10 Zeroed</span>
            </div>
          </div>

          <div class="slide-body">
            <div class="split-55-45 flex-1" style="gap:30px;">
              <!-- Left: Verified Notebook Confused Pairs Plot -->
              <div class="media-frame" data-anim="scale-in" data-delay="140">
                <div class="media-frame-viewport is-light-plot" style="padding:18px 20px;">
                  <img src="assets/notebook_contrib/fig2_confused_pairs.png" alt="Top-10 Most Confused Gemstone Pairs Before vs After" />
                </div>
                <div class="media-frame-caption" style="padding:12px 20px; font-size:18px;">
                  <strong>Top-10 Hardest Pairs</strong>
                  <span>Orange: Blind RF · Green: CNN Soft-Vote</span>
                </div>
              </div>

              <!-- Right: Animated KPI Trio + 3 Punchy Bullets -->
              <div class="stack-md" style="min-height:0; gap:24px;">
                <div class="grid-3" data-anim="stagger" data-delay="200" style="gap:16px;">
                  <div class="kpi-card card-accent-ruby" style="padding:20px 22px;">
                    <div class="card-label text-ruby" style="font-size:18px;">Before</div>
                    <div class="kpi-value text-ruby" style="font-size:54px;" data-anim="counter" data-to="21" data-delay="280">0</div>
                    <div class="caption-text" style="font-size:18px;">RF errors</div>
                  </div>
                  <div class="kpi-card card-accent-emerald" style="padding:20px 22px;">
                    <div class="card-label text-emerald" style="font-size:18px;">After</div>
                    <div class="kpi-value text-emerald" style="font-size:54px;" data-anim="counter" data-to="7" data-delay="340">0</div>
                    <div class="caption-text" style="font-size:18px;">CNN errors</div>
                  </div>
                  <div class="kpi-card card-accent-gold" style="padding:20px 22px;">
                    <div class="card-label text-gold" style="font-size:18px;">Solved</div>
                    <div class="kpi-value text-gold" style="font-size:54px;" data-anim="counter" data-to="5" data-suffix="/10" data-delay="400">0/10</div>
                    <div class="caption-text" style="font-size:18px;">Zero errors</div>
                  </div>
                </div>

                <div class="card flex-1" data-anim="fade-up" data-delay="280" style="padding:30px 34px; display:flex; align-items:center;">
                  <ul class="bullet-list" data-anim="stagger" data-delay="340" style="gap:24px; font-size:26px;">
                    <li><strong>Histograms</strong> discard spatial facet geometry.</li>
                    <li><strong>Unfrozen CNNs</strong> capture cut, luster, and inclusions.</li>
                    <li><strong>Five lookalike pairs</strong> drop completely to zero.</li>
                    <li><strong>Remaining twins</strong> hit the RGB optical ceiling.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 4 (35s · speaker2): Ablation Study — Image Processing Pillars
         ==================================================================== */
      {
        id: 'act4-ablation-ip',
        title: 'Ablation Study: Image Processing Pillars',
        breadcrumb: 'Ablation · IP',
        speaker: 'speaker2',
        duration: 0.58,
        durationSec: 35,
        notes:
          '<strong>[Act IV · 35s · Speaker 2 — Mina Shohdy ElHanash · IP Ablations]</strong>\n' +
          '1. Every architectural component earns its place empirically — starting with our two Image Processing pillars built by Speaker 1 (Sherif).\n' +
          '2. Removing the Blind 3-Layer Quality Gate reverts to the paper\'s hardcoded GRAYSCALE_16 class lookup, reintroducing test-time label leakage and breaking real-world blind deployment.\n' +
          '3. Removing the +10% padded Tight Bounding-Box Crop feeds raw full-frame masked images into 224×224 CNNs, wasting spatial resolution on black borders instead of gemstone facets and crystal luster.',
        html: `
          <div class="slide-header" style="margin-bottom:30px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Controlled Ablation (1 / 2)</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                What If We Remove the <span class="gradient-emerald">IP Pillars</span>?
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-emerald" style="font-size:18px;">Pillar 1 · Image Processing</span>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center; gap:28px;">
            <div class="grid-2" data-anim="stagger" data-delay="160" style="gap:32px; align-items:stretch;">
              <div class="card card-accent-emerald stack-md" style="padding:36px 40px; justify-content:center; gap:20px;">
                <div class="row-between">
                  <span class="pill pill-emerald" style="font-size:18px;">0 / 284 Fallbacks</span>
                  <span class="font-mono text-emerald" style="font-size:26px; font-weight:700;">100% Blind</span>
                </div>
                <div class="section-heading" style="font-size:36px;">Blind 3-Layer Quality Gate</div>
                <div class="kpi-value text-emerald" style="font-size:56px;">65.14% <span style="font-size:22px; color:var(--text-muted); font-weight:500;">Blind RF Top-1</span></div>
                <ul class="bullet-list" style="gap:14px;">
                  <li style="font-size:29px;"><strong class="text-ruby">If Removed:</strong> Reverts to class-lookup oracle.</li>
                  <li style="font-size:29px;"><strong class="text-emerald">Consequence:</strong> Leaks test labels; breaks deployment.</li>
                </ul>
              </div>

              <div class="card card-accent-sapphire stack-md" style="padding:36px 40px; justify-content:center; gap:20px;">
                <div class="row-between">
                  <span class="pill pill-sapphire" style="font-size:18px;">+10% Context Pad</span>
                  <span class="font-mono text-sapphire" style="font-size:26px; font-weight:700;">224 &times; 224</span>
                </div>
                <div class="section-heading" style="font-size:36px;">Tight Bounding-Box Crop</div>
                <div class="kpi-value text-sapphire" style="font-size:56px;">Full-Frame <span style="font-size:22px; color:var(--text-muted); font-weight:500;">Facet Detail</span></div>
                <ul class="bullet-list" style="gap:14px;">
                  <li style="font-size:29px;"><strong class="text-ruby">If Removed:</strong> Empty black borders shrink stones.</li>
                  <li style="font-size:29px;"><strong class="text-sapphire">Consequence:</strong> CNN loses luster and micro-facets.</li>
                </ul>
              </div>
            </div>

            <div class="callout-banner callout-emerald" data-anim="reveal-wipe" data-delay="340" style="padding:20px 30px;">
              <div class="callout-text" style="font-size:25px;">
                <strong>Pillar 1 Verdict:</strong> <span>Removes 100% of test leakage while maximizing CNN spatial detail.</span>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 5 (45s · speaker2): Ablation Study — Deep Learning Pillars
         ==================================================================== */
      {
        id: 'act4-ablation-dl',
        title: 'Ablation Study: Deep Learning Pillars',
        breadcrumb: 'Ablation · DL',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>[Act IV · 45s · Speaker 2 — Mina Shohdy ElHanash · DL Ablations]</strong>\n' +
          '1. Now examine the three Deep Learning engineering decisions.\n' +
          '2. Selective Unfreezing is our single largest lever: freezing conv blocks (Chow 2022 protocol) collapses Top-1 by -16.53 pp (79.93% down to 63.40%, 47 more errors).\n' +
          '3. Domain Physics — No ColorJitter: standard ImageNet hue-saturation jitter distorts natural mineral color, confusing Citrine vs. Golden Beryl or Pink Sapphire vs. Kunzite.\n' +
          '4. Zero-Parameter 50/50 Soft-Vote (Val 85.34%): removing EfficientNet-B0 drops Top-5 from 96.83% to 96.13% (-0.70 pp) and Macro F1 from 79.49% to 78.97% (-0.52 pp).',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Controlled Ablation (2 / 2)</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                What If We Remove the <span class="gradient-amethyst">DL Pillars</span>?
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-amethyst" style="font-size:18px;">Pillar 2 · Deep Learning</span>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center; gap:28px;">
            <div class="grid-3" data-anim="stagger" data-delay="160" style="gap:28px; align-items:stretch;">
              <div class="card card-accent-ruby stack-md" style="padding:32px 30px; justify-content:center; gap:18px;">
                <span class="pill pill-ruby" style="font-size:18px; align-self:flex-start;">Biggest Lever</span>
                <div class="section-heading" style="font-size:32px;">Selective Unfreezing</div>
                <div class="kpi-value text-ruby" style="font-size:54px;">&minus;16.53 pp</div>
                <ul class="bullet-list" style="gap:12px;">
                  <li style="font-size:29px;"><strong>If Frozen:</strong> Drops to 63.40% Top-1.</li>
                  <li style="font-size:29px;"><strong>Cost:</strong> 47 more gems misclassified.</li>
                </ul>
              </div>

              <div class="card card-accent-gold stack-md" style="padding:32px 30px; justify-content:center; gap:18px;">
                <span class="pill pill-gold" style="font-size:18px; align-self:flex-start;">Domain Physics</span>
                <div class="section-heading" style="font-size:32px;">No ColorJitter</div>
                <div class="kpi-value text-gold" style="font-size:54px;">Hue-Safe</div>
                <ul class="bullet-list" style="gap:12px;">
                  <li style="font-size:29px;"><strong>If Added:</strong> Corrupts diagnostic mineral hue.</li>
                  <li style="font-size:29px;"><strong>Cost:</strong> Blurs Citrine vs. Golden Beryl.</li>
                </ul>
              </div>

              <div class="card card-accent-amethyst stack-md" style="padding:32px 30px; justify-content:center; gap:18px;">
                <span class="pill pill-amethyst" style="font-size:18px; align-self:flex-start;">Calibration</span>
                <div class="section-heading" style="font-size:32px;">50/50 Soft-Vote</div>
                <div class="kpi-value text-amethyst" style="font-size:54px;">96.83%</div>
                <ul class="bullet-list" style="gap:12px;">
                  <li style="font-size:29px;"><strong>If Single CNN:</strong> Top-5 drops &minus;0.70 pp.</li>
                  <li style="font-size:29px;"><strong>Cost:</strong> Macro F1 drops &minus;0.52 pp.</li>
                </ul>
              </div>
            </div>

            <div class="callout-banner callout-amethyst" data-anim="reveal-wipe" data-delay="340" style="padding:20px 30px;">
              <div class="callout-text" style="font-size:25px;">
                <strong>Pillar 2 Verdict:</strong> <span>Unfreezing drives accuracy; hue-safe training and Soft-Vote lock calibration.</span>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 6 (40s · both): Current Limitations
         ==================================================================== */
      {
        id: 'act4-limitations',
        title: 'Current Limitations',
        breadcrumb: 'Limitations',
        speaker: 'both',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>[Act IV · 40s · Both Speakers — Sherif & Mina · Scientific Honesty]</strong>\n' +
          '1. Show mature research rigor by acknowledging physical boundaries before proposing next steps.\n' +
          '2. Optical-Only Physical Ceiling: standard RGB photos cannot separate natural vs. synthetic/lab-grown gems or detect heat/resin treatments without spectroscopy.\n' +
          '3. Transparent & Colorless Stones: high-clarity gems (Diamond, Aquamarine) transmit backdrop hues and specular glare, challenging classical RGB masks.\n' +
          '4. Closed-Set Benchmark: only 4–5 test images per class (284 total across 68 classes) with no out-of-distribution rejection for unknown minerals.\n' +
          '5. Controlled Backdrop: Otsu + GrabCut excels on loose stones, while mounted jewelry with metal prongs requires learned segmentation.',
        html: `
          <div class="slide-header" style="margin-bottom:30px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Scientific Boundaries</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                Current <span class="text-ruby">Limitations</span>
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-ruby" style="font-size:18px;">Physical &amp; Data Scope</span>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center;">
            <div class="grid-2 flex-1" data-anim="stagger" data-delay="140" style="gap:28px;">
              <div class="card card-accent-ruby stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-ruby" style="font-size:18px;">01 · Optical Ceiling</div>
                <div class="section-heading" style="font-size:32px;">Natural vs. Synthetic</div>
                <p class="body-text" style="font-size:28px;">RGB cannot detect lab-grown or treated gems.</p>
              </div>

              <div class="card card-accent-ruby stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-ruby" style="font-size:18px;">02 · Transparency</div>
                <div class="section-heading" style="font-size:32px;">Colorless Stones</div>
                <p class="body-text" style="font-size:28px;">Clear gems transmit backdrop tones and glare.</p>
              </div>

              <div class="card card-accent-ruby stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-ruby" style="font-size:18px;">03 · Dataset Size</div>
                <div class="section-heading" style="font-size:32px;">Closed 68-Class Set</div>
                <p class="body-text" style="font-size:28px;">Only 4–5 test images per class, no OOD.</p>
              </div>

              <div class="card card-accent-ruby stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-ruby" style="font-size:18px;">04 · Capture Setup</div>
                <div class="section-heading" style="font-size:32px;">Loose Stones Only</div>
                <p class="body-text" style="font-size:28px;">Mounted jewelry prongs need learned masks.</p>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 7 (40s · both): Future Research Directions
         ==================================================================== */
      {
        id: 'act4-future-work',
        title: 'Future Research Directions',
        breadcrumb: 'Future Work',
        speaker: 'both',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>[Act IV · 40s · Both Speakers — Sherif & Mina · Next-Gen Roadmap]</strong>\n' +
          '1. Multimodal Gemological Fusion: fuse CNN visual embeddings with Refractive Index (RI), specific gravity, or portable Raman / FTIR spectral vectors.\n' +
          '2. Learned & Polarized Capture: upgrade Otsu with fine-tuned SAM / U-Net masks and cross-polarized or NIR lighting to eliminate surface glare.\n' +
          '3. Open-Set OOD & 87+ Class Scale: add out-of-distribution confidence rejection and scale to all 87+ Kaggle mineral species with larger stratified test splits.\n' +
          '4. Real-Time Edge Mobile Triage: export the blind crop + dual-CNN ensemble to quantized ONNX / TensorRT for sub-100ms smartphone loupe screening.\n' +
          '5. Practical positioning: computer vision is a high-speed non-destructive triage accelerator (96.83% Top-5 shortlist in 2.27s) complementing certified lab spectroscopy.',
        html: `
          <div class="slide-header" style="margin-bottom:30px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Applied Roadmap</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                Future <span class="gradient-emerald">Research Directions</span>
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-emerald" style="font-size:18px;">Human-in-the-Loop Triage</span>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center;">
            <div class="grid-2 flex-1" data-anim="stagger" data-delay="140" style="gap:28px;">
              <div class="card card-accent-emerald stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-emerald" style="font-size:18px;">01 · Multimodal</div>
                <div class="section-heading" style="font-size:32px;">Spectroscopy Fusion</div>
                <p class="body-text" style="font-size:28px;">Fuse CNNs with Refractive Index and Raman.</p>
              </div>

              <div class="card card-accent-sapphire stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-sapphire" style="font-size:18px;">02 · Segmentation</div>
                <div class="section-heading" style="font-size:32px;">SAM + Polarized Light</div>
                <p class="body-text" style="font-size:28px;">Cut surface glare and segment mounted prongs.</p>
              </div>

              <div class="card card-accent-amethyst stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-amethyst" style="font-size:18px;">03 · Open-Set</div>
                <div class="section-heading" style="font-size:32px;">87+ Classes &amp; OOD</div>
                <p class="body-text" style="font-size:28px;">Reject unknown minerals via confidence gating.</p>
              </div>

              <div class="card card-accent-gold stack-sm" style="padding:34px 36px; justify-content:center;">
                <div class="card-label text-gold" style="font-size:18px;">04 · Edge AI</div>
                <div class="section-heading" style="font-size:32px;">Sub-100ms Mobile App</div>
                <p class="body-text" style="font-size:28px;">Export quantized ONNX / TensorRT for loupes.</p>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 8 (40s · both): Three Core Takeaways
         ==================================================================== */
      {
        id: 'act4-takeaways',
        title: 'Three Core Takeaways',
        breadcrumb: 'Key Takeaways',
        speaker: 'both',
        duration: 0.67,
        durationSec: 40,
        notes:
          '<strong>[Act IV · 40s · Both Speakers — Sherif & Mina · Executive Synthesis]</strong>\n' +
          '1. Summarize our entire presentation in three unmistakable pillars:\n' +
          '   - Pillar 1 (Faithful Paper Audit): Reproduced all 11 segmentation steps, 33 feature recipes, and ML/DL baselines on 68 classes — diagnosing every deviation (L1/L2, MinMaxScaler, WRS, 10×10 vs 2×2 erosion).\n' +
          '   - Pillar 2 (Zero-Leakage IP — Sherif): Eliminated test-time class lookup completely via parallel Gray/Sat Otsu + CIELAB/Sobel/Solidity quality scoring + tight crop (0% fallback, 65.14% blind RF).\n' +
          '   - Pillar 3 (+16.53 pp DL Leap — Mina): Selectively unfrozen ResNet-50 + EfficientNet-B0 reaches 79.93% Top-1 and 96.83% Top-5 in 2.27s (+13.03 pp over Best Expert; -66.7% lookalike errors).',
        html: `
          <div class="slide-header" style="margin-bottom:30px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Executive Synthesis</div>
              <h2 class="slide-title" style="font-size:56px;" data-anim="fade-up" data-delay="100">
                Three Core <span class="gradient-prism">Takeaways</span>
              </h2>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center; gap:28px;">
            <div class="grid-3" data-anim="stagger" data-delay="140" style="gap:28px; align-items:stretch;">
              <div class="card card-accent-sapphire stack-md" style="padding:34px 32px; justify-content:center; gap:18px;">
                <div class="card-label text-sapphire" style="font-size:18px;">01 · Paper Audit</div>
                <div class="kpi-value text-sapphire" style="font-size:56px;">68 <span style="font-size:22px; color:var(--text-muted); font-weight:500;">Classes</span></div>
                <div class="section-heading" style="font-size:30px;">Faithful Reproduction</div>
                <p class="body-text" style="font-size:28px;">Rebuilt Chow (2022) and uncovered both flaws.</p>
              </div>

              <div class="card card-accent-emerald stack-md" style="padding:34px 32px; justify-content:center; gap:18px;">
                <div class="card-label text-emerald" style="font-size:18px;">02 · Pillar 1 (Sherif)</div>
                <div class="kpi-value text-emerald" style="font-size:56px;">0% <span style="font-size:22px; color:var(--text-muted); font-weight:500;">Leakage</span></div>
                <div class="section-heading" style="font-size:30px;">Blind 3-Layer Gate</div>
                <p class="body-text" style="font-size:28px;">Eliminates test-time class lookup completely.</p>
              </div>

              <div class="card card-accent-amethyst stack-md" style="padding:34px 32px; justify-content:center; gap:18px;">
                <div class="card-label text-amethyst" style="font-size:18px;">03 · Pillar 2 (Mina)</div>
                <div class="kpi-value text-amethyst" style="font-size:56px;">79.93% <span style="font-size:22px; color:var(--text-muted); font-weight:500;">Top-1</span></div>
                <div class="section-heading" style="font-size:30px;">+16.53 pp DL Leap</div>
                <p class="body-text" style="font-size:28px;">96.83% Top-5 in 2.27s; &minus;66.7% errors.</p>
              </div>
            </div>

            <div class="callout-banner callout-emerald" data-anim="reveal-wipe" data-delay="360" style="padding:20px 30px;">
              <div class="callout-text" style="font-size:25px;">
                <strong>Bottom Line:</strong> <span>Fast, blind, non-destructive gemstone triage &mdash; 100% reproducible on Seed 42.</span>
              </div>
              <span class="pill pill-gold" style="font-size:18px;">ECE465</span>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 9 (25s · both): Academic References
         ==================================================================== */
      {
        id: 'act4-references',
        title: 'Academic References',
        breadcrumb: 'References',
        speaker: 'both',
        duration: 0.42,
        durationSec: 25,
        notes:
          '<strong>[Act IV · 25s · Both Speakers — Bibliography]</strong>\n' +
          '1. Acknowledge all foundational literature, datasets, and open-source benchmarks cited in our ECE465 project before opening the floor for Q&A.\n' +
          '2. Full citations:\n' +
          '   [1] Chow, B. H. Y. & Reyes-Aldasoro, C. C. (2022). Automatic Gemstone Classification Using Computer Vision. Minerals, 12(1), 60.\n' +
          '   [2] Kaggle Gemstone Images Dataset (lsind18/gemstones-images) — 68-class curated benchmark (2,042 train / 284 test).\n' +
          '   [3] Chow, B. H. Y. (2021). Official Benchmark Repository (github.com/hybchow/gems).\n' +
          '   [4] Otsu, N. (1979). IEEE Trans. Systems, Man, and Cybernetics, 9(1), 62–66.\n' +
          '   [5] Ojala, T., Pietikäinen, M. & Harwood, D. (1996). Pattern Recognition, 29(1).\n' +
          '   [6] Chawla, N. V. et al. (2002). SMOTE. JAIR, 16, 321–357.\n' +
          '   [7] He, K. et al. (2016). Deep Residual Learning (ResNet-50). IEEE CVPR.\n' +
          '   [8] Tan, M. & Le, Q. V. (2019). EfficientNet. ICML.',
        html: `
          <div class="slide-header" style="margin-bottom:26px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="40">Act IV · Bibliography</div>
              <h2 class="slide-title" style="font-size:54px;" data-anim="fade-up" data-delay="100">
                Academic References
              </h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-in" data-delay="180">
              <span class="pill pill-gold" style="font-size:18px;">IEEE Citations</span>
            </div>
          </div>

          <div class="slide-body" style="justify-content:center;">
            <div class="card flex-1" data-anim="fade-up" data-delay="140" style="padding:36px 42px; display:flex; align-items:center;">
              <div class="grid-2" style="gap:28px 46px; width:100%;">
                <div class="stack-md" style="gap:24px;">
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-sapphire">[1]</span> <strong class="text-primary">Chow &amp; Reyes-Aldasoro (2022)</strong><br/><em>Automatic Gemstone Classification</em>, Minerals 12(1).
                  </div>
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-sapphire">[2]</span> <strong class="text-primary">Kaggle Gemstone Images</strong><br/><code>lsind18/gemstones-images</code> (68-class split).
                  </div>
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-sapphire">[3]</span> <strong class="text-primary">Chow (2021)</strong><br/>Official Repo (<code>github.com/hybchow/gems</code>).
                  </div>
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-sapphire">[4]</span> <strong class="text-primary">Otsu (1979)</strong><br/><em>Histogram Thresholding</em>, IEEE Trans. SMC.
                  </div>
                </div>

                <div class="stack-md" style="gap:24px;">
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-amethyst">[5]</span> <strong class="text-primary">Ojala et al. (1996)</strong><br/><em>Local Binary Patterns (LBP)</em>, Pattern Recognition.
                  </div>
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-amethyst">[6]</span> <strong class="text-primary">Chawla et al. (2002)</strong><br/><em>SMOTE Over-Sampling</em>, JAIR 16.
                  </div>
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-amethyst">[7]</span> <strong class="text-primary">He et al. (2016)</strong><br/><em>Deep Residual Learning (ResNet-50)</em>, CVPR.
                  </div>
                  <div class="body-sm" style="font-size:22px; line-height:1.45;">
                    <span class="font-mono text-amethyst">[8]</span> <strong class="text-primary">Tan &amp; Le (2019)</strong><br/><em>EfficientNet Scaling</em>, ICML.
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 10 (20s · both): Big Thank You Hero + Title Gemstone Animation
         ==================================================================== */
      {
        id: 'act4-thank-you',
        title: 'Thank You',
        breadcrumb: 'Thank You',
        speaker: 'both',
        duration: 0.33,
        durationSec: 20,
        hideHud: true,
        notes:
          '<strong>[Act IV · 20s · Both Speakers — Closing Thank You]</strong>\n' +
          '1. Thank Dr. Mohamed Atef and colleagues warmly for their time and attention.\n' +
          '2. Advance one slide to the dedicated "Any Questions?" Defense Jump Hub to answer live questions.',
        html: `
          <div class="hero-layout" style="height:100%;">
            <div style="display:flex; flex-direction:column; justify-content:space-between; height:100%; padding:32px 0;">
              <div class="row-center" style="flex-wrap:wrap; gap:12px;" data-anim="fade-down" data-delay="60">
                <span class="pill pill-sapphire" style="font-size:18px; padding:8px 18px;">ECE465 · Signal Processing for Multimedia</span>
                <span class="pill pill-gold" style="font-size:18px; padding:8px 18px;">Supervisor: Dr. Mohamed Atef</span>
              </div>

              <div class="stack-md">
                <h1 class="hero-title" style="font-size:112px; line-height:1.02; letter-spacing:-0.03em;" data-anim="fade-up" data-delay="140">
                  <span class="gradient-prism">Thank You</span>
                </h1>
                <p class="hero-subtitle" style="font-size:28px; color:var(--text-secondary);" data-anim="fade-up" data-delay="220">
                  Automatic Gemstone Classification Using Computer Vision
                </p>
              </div>

              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:24px; padding-top:16px; border-top:1px solid var(--border-subtle);" data-anim="fade-up" data-delay="300">
                <span class="caption-text" style="font-size:20px; color:var(--text-secondary);">
                  <strong class="text-primary">Mina Shohdy ElHanash</strong> <span class="font-mono text-muted">(2300435)</span>
                </span>
                <span style="color:var(--border-strong);">&middot;</span>
                <span class="caption-text" style="font-size:20px; color:var(--text-secondary);">
                  <strong class="text-primary">Sherif Emad Naem</strong> <span class="font-mono text-muted">(23P0417)</span>
                </span>
              </div>
            </div>

            <!-- Identical Faceted Gemstone Animation from Title Slide -->
            <div class="hero-visual">
              <svg viewBox="0 0 480 560" width="460" height="536" aria-hidden="true">
                <defs>
                  <radialGradient id="closingGemHalo" cx="50%" cy="48%" r="48%">
                    <stop offset="0%" stop-color="rgba(56,189,248,0.22)" />
                    <stop offset="55%" stop-color="rgba(16,185,129,0.08)" />
                    <stop offset="100%" stop-color="rgba(7,10,18,0)" />
                  </radialGradient>
                  <linearGradient id="closingFacetFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="rgba(56,189,248,0.20)" />
                    <stop offset="48%" stop-color="rgba(16,185,129,0.14)" />
                    <stop offset="100%" stop-color="rgba(168,85,247,0.20)" />
                  </linearGradient>
                  <linearGradient id="closingEdgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#38bdf8" />
                    <stop offset="50%" stop-color="#10b981" />
                    <stop offset="100%" stop-color="#a855f7" />
                  </linearGradient>
                  <linearGradient id="closingCrownFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="rgba(255,255,255,0.12)" />
                    <stop offset="100%" stop-color="rgba(56,189,248,0.02)" />
                  </linearGradient>
                </defs>

                <!-- Ambient refractive halo -->
                <circle cx="240" cy="268" r="220" fill="url(#closingGemHalo)" data-anim="fade-in" data-delay="120" />
                <circle cx="240" cy="268" r="196" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="1" stroke-dasharray="5 7" data-anim="fade-in" data-delay="220" />

                <!-- Outer crystal silhouette -->
                <polygon points="240,42 402,164 352,418 240,498 128,418 78,164"
                         fill="url(#closingFacetFill)" stroke="url(#closingEdgeGrad)" stroke-width="2.4"
                         data-anim="draw-svg" data-delay="180" data-duration="1100" />

                <!-- Crown table highlight -->
                <polygon points="240,108 334,178 302,356 240,414 178,356 146,178"
                         fill="url(#closingCrownFill)" stroke="none" data-anim="fade-in" data-delay="520" />

                <!-- Geometric internal facet lines -->
                <g stroke="rgba(125,211,252,0.72)" stroke-width="1.35" fill="none"
                   data-anim="draw-svg" data-delay="360" data-duration="900" data-stagger="45">
                  <polygon points="240,108 334,178 302,356 240,414 178,356 146,178" />
                  <line x1="240" y1="42" x2="240" y2="108" />
                  <line x1="402" y1="164" x2="334" y2="178" />
                  <line x1="352" y1="418" x2="302" y2="356" />
                  <line x1="240" y1="498" x2="240" y2="414" />
                  <line x1="128" y1="418" x2="178" y2="356" />
                  <line x1="78" y1="164" x2="146" y2="178" />
                  <line x1="146" y1="178" x2="334" y2="178" />
                  <line x1="178" y1="356" x2="302" y2="356" />
                  <line x1="240" y1="108" x2="302" y2="356" />
                  <line x1="240" y1="108" x2="178" y2="356" />
                  <line x1="146" y1="178" x2="240" y2="414" />
                  <line x1="334" y1="178" x2="240" y2="414" />
                </g>

                <!-- Refractive core pulse -->
                <circle cx="240" cy="256" r="14" fill="rgba(56,189,248,0.18)" data-anim="fade-in" data-delay="680" />
                <circle cx="240" cy="256" r="6.5" fill="#38bdf8" data-anim="pulse-node" style="transform-origin:240px 256px;" />

                <!-- Bottom telemetry badges -->
                <g data-anim="fade-up" data-delay="620" font-family="var(--font-mono)">
                  <rect x="8" y="512" width="146" height="36" rx="18" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.45)" />
                  <text x="81" y="535" text-anchor="middle" fill="#6ee7b7" font-size="16" font-weight="700">68 CLASSES</text>

                  <rect x="164" y="512" width="152" height="36" rx="18" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.45)" />
                  <text x="240" y="535" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="700">ZERO LEAKAGE</text>

                  <rect x="326" y="512" width="146" height="36" rx="18" fill="rgba(168,85,247,0.16)" stroke="rgba(168,85,247,0.45)" />
                  <text x="399" y="535" text-anchor="middle" fill="#d8b4fe" font-size="16" font-weight="700">79.93% TOP-1</text>
                </g>
              </svg>
            </div>
          </div>
        `
      },

      /* ====================================================================
         Slide 11 (45s · both): Any Questions? — Dedicated Defense Jump Hub
         ==================================================================== */
      {
        id: 'act4-closing-qa-hub',
        title: 'Any Questions? · Defense Jump Hub',
        breadcrumb: 'Any Questions?',
        speaker: 'both',
        duration: 0.75,
        durationSec: 45,
        notes:
          '<strong>[Act IV · 45s · Both Speakers — Live Q&A Defense Jump Hub]</strong>\n' +
          '1. Click any card to jump directly to the supporting technical slide during Dr. Mohamed Atef&rsquo;s Q&A.\n' +
          '2. Press O anytime for Slide Overview, or B for Blackout.',
        onMount: function (el) {
          const buttons = el.querySelectorAll('[data-jump-target]');
          buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
              const target = btn.getAttribute('data-jump-target');
              const allSlides = window.GemDeck && window.GemDeck.getSlides ? window.GemDeck.getSlides() : [];
              if (!allSlides.length) return;

              let idx = allSlides.findIndex((s) => s.id === target);
              if (idx < 0) {
                idx = allSlides.findIndex((s) => s.actId === target);
              }
              if (idx >= 0 && typeof window.GemDeck.goTo === 'function') {
                window.GemDeck.goTo(idx);
              }
            });
          });
        },
        html: `
          <div style="height:100%; display:flex; flex-direction:column; justify-content:space-between; align-items:center; padding:24px 0 12px 0;">
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; gap:20px;">
              <div class="eyebrow" data-anim="fade-down" data-delay="60">Live Oral Defense · ECE465</div>
              <h1 class="hero-title" style="font-size:108px; line-height:1.02; letter-spacing:-0.03em;" data-anim="fade-up" data-delay="120">
                Any <span class="gradient-prism">Questions?</span>
              </h1>
              <p class="slide-subtitle" style="font-size:26px; color:var(--text-muted);" data-anim="fade-up" data-delay="200">
                Click any defense jump below or press <code>O</code> for full slide overview
              </p>
            </div>

            <div class="grid-4" data-anim="stagger" data-delay="260" style="width:100%; gap:18px; flex-shrink:0;">
              <button type="button" data-jump-target="act3" class="card card-compact card-accent-emerald stack-xs" style="padding:18px 20px; text-align:left; cursor:pointer; color:inherit;">
                <div class="card-label text-emerald" style="font-size:16px;">Q1 · Sherif</div>
                <div class="section-heading" style="font-size:24px;">Quality Gate</div>
              </button>

              <button type="button" data-jump-target="act2" class="card card-compact card-accent-sapphire stack-xs" style="padding:18px 20px; text-align:left; cursor:pointer; color:inherit;">
                <div class="card-label text-sapphire" style="font-size:16px;">Q2 · Both</div>
                <div class="section-heading" style="font-size:24px;">Paper Impl</div>
              </button>

              <button type="button" data-jump-target="act4-ablation-dl" class="card card-compact card-accent-amethyst stack-xs" style="padding:18px 20px; text-align:left; cursor:pointer; color:inherit;">
                <div class="card-label text-amethyst" style="font-size:16px;">Q3 · Mina</div>
                <div class="section-heading" style="font-size:24px;">Fine-Tuning</div>
              </button>

              <button type="button" data-jump-target="act4-headline-benchmark" class="card card-compact card-accent-gold stack-xs" style="padding:18px 20px; text-align:left; cursor:pointer; color:inherit;">
                <div class="card-label text-gold" style="font-size:16px;">Q4 · Mina</div>
                <div class="section-heading" style="font-size:24px;">Benchmark</div>
              </button>
            </div>
          </div>
        `
      }
    ]
  });
})();
