/* ==========================================================================
   ACT II — Paper Implementation Deep Dive (14 Slides)
   Speaker 1 (Sherif Emad Naem): S1–S2 | Speaker 2 (Mina Shohdy ElHanash): S3–S14
   Course: ECE465 · Signal Processing for Multimedia
   ========================================================================== */

(function () {
  'use strict';

  const segCodeHtml = window.GemDeck.Code.html({
    title: 'segment_gemstone_paper.py',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [2, 6, 9, 11],
    highlightColor: 'emerald',
    annotations: {
      2: '16 Gray vs 52 Sat',
      6: '20×20 corner-flip',
      9: 'Remove <301 px',
      11: '10×10 erode → PNG'
    },
    code: [
      'def segment_paper(img, method="saturation"):',
      '    is_g = (method == "intensity")',
      '    ch = rgb2gray(img) if is_g else rgb2hsv(img)[:,:,1]',
      '    blur = gaussian(ch, sigma=2 if is_g else 5)',
      '    mask = blur > threshold_otsu(blur)',
      '    if _corner_mean(blur, 20) > blur.mean():',
      '        mask = ~mask',
      '    mask = binary_closing(fill_holes(mask), disk(8 if is_g else 9))',
      '    mask = remove_small_objects(mask, 301)',
      '    mask = fill_holes(binary_erosion(mask, np.ones((10, 10))))',
      '    out = img.copy(); out[~mask] = 0',
      '    return out, mask'
    ].join('\n')
  });

  const featCodeFgMask = window.GemDeck.Code.html({
    title: 'feature_extraction.py · Helper',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [1, 2],
    highlightColor: 'emerald',
    annotations: {
      2: 'True if any channel > 0'
    },
    code: [
      'def get_fg_mask(img_rgb):',
      '    return np.any(img_rgb > 0, axis=2).astype(np.uint8) * 255'
    ].join('\n')
  });

  const featCodeColorHist = window.GemDeck.Code.html({
    title: 'feature_extraction.py · Color',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [1, 4, 5],
    highlightColor: 'sapphire',
    annotations: {
      4: '8×8×8 foreground cube',
      5: 'Normalize to 512-d vector'
    },
    code: [
      'def feat_color_hist(img_rgb, space="RGB", bins=8):',
      '    mask = get_fg_mask(img_rgb)',
      '    img = convert_space(img_rgb, space)  # RGB / HSV / CIELAB',
      '    hist = cv2.calcHist([img], [0,1,2], mask, [bins]*3, ranges).flatten()',
      '    return hist / (hist.sum() + 1e-7)'
    ].join('\n')
  });

  const featCodeLbp = window.GemDeck.Code.html({
    title: 'feature_extraction.py · LBP Texture',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [1, 3, 4],
    highlightColor: 'emerald',
    annotations: {
      3: 'P=8 circular neighbors, R=1',
      4: '10 uniform bins (L1 norm)'
    },
    code: [
      'def feat_lbp(img_rgb, P=8, R=1):',
      '    gray = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2GRAY)',
      '    lbp  = local_binary_pattern(gray, P, R, method="uniform")',
      '    hist, _ = np.histogram(lbp.ravel(), bins=np.arange(P + 3))',
      '    return hist / (hist.sum() + 1e-7)'
    ].join('\n')
  });

  const featCodeGlcm = window.GemDeck.Code.html({
    title: 'feature_extraction.py · GLCM & Haralick',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [1, 3, 5],
    highlightColor: 'amethyst',
    annotations: {
      3: 'Slice out level 0 (backdrop)',
      5: '13-d Haralick mean'
    },
    code: [
      'def feat_glcm_prop(img_rgb, prop="correlation"):',
      '    glcm = graycomatrix(gray, [1], [0], levels=256, symmetric=True)',
      '    return graycoprops(glcm[1:, 1:, :, :], prop).flatten()',
      'def feat_haralick(img_rgb):',
      '    return mahotas.features.haralick(gray, ignore_zeros=True).mean(0)'
    ].join('\n')
  });

  const featCodeKmeans = window.GemDeck.Code.html({
    title: 'feature_extraction.py · Dominant Color',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [1, 3, 5],
    highlightColor: 'gold',
    annotations: {
      3: '2 clusters: bg vs. stone',
      5: 'Pick brighter stone center'
    },
    code: [
      'def feat_kmeans(img_rgb, space="CIELAB"):',
      '    pixels = convert_space(img_rgb, space).reshape(-1, 3)',
      '    km = KMeans(n_clusters=2, n_init=10, random_state=42).fit(pixels)',
      '    fg_idx = select_foreground_cluster(km.cluster_centers_, space)',
      '    return km.cluster_centers_[fg_idx]  # 3-d dominant color'
    ].join('\n')
  });

  const featCodeFusion = window.GemDeck.Code.html({
    title: 'feature_extraction.py · Winning 522-d Fusion',
    lang: 'Python',
    anim: 'fade-right',
    highlightLines: [1, 4, 6],
    highlightColor: 'emerald',
    annotations: {
      4: '512-d L2 RGB cube',
      6: '512 + 10 = 522 features'
    },
    code: [
      'def extract_rgb8_lbp_l2(img_rgb):',
      '    mask = get_fg_mask(img_rgb)',
      '    hist_rgb = cv2.calcHist([img_rgb], [0,1,2], mask, [8,8,8], [0,256]*3)',
      '    hist_rgb = cv2.normalize(hist_rgb, hist_rgb).flatten()',
      '    hist_lbp = feat_lbp(img_rgb, P=8, R=1)',
      '    return np.concatenate([hist_rgb, hist_lbp])'
    ].join('\n')
  });

  const bbCodeLabelEncoder = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 1',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [2, 3],
    highlightColor: 'sapphire',
    annotations: {
      2: 'Fit on 68 train names',
      3: 'Apply same map to test'
    },
    code: [
      'le = LabelEncoder()',
      'y_train = le.fit_transform(train_labels)',
      'y_test  = le.transform(test_labels)',
      'class_names = le.classes_  # 68 IDs → names'
    ].join('\n')
  });

  const bbCodeSmote = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 2',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [1, 2],
    highlightColor: 'emerald',
    annotations: {
      1: '4-NN oversampler',
      2: 'Train split only'
    },
    code: [
      'smote = SMOTE(k_neighbors=4, random_state=42)',
      'X_bal, y_bal = smote.fit_resample(X_train, y_train)',
      '# 2,042 → 2,992 balanced train vectors'
    ].join('\n')
  });

  const bbCodeClassifiers = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 3',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [1, 4, 6],
    highlightColor: 'amethyst',
    annotations: {
      1: 'Optional OvR-SVM',
      4: 'Table 1 grids',
      6: '6 or 7 models'
    },
    code: [
      'def get_classifiers(include_svm=False):',
      '    models = {',
      '        "LR":  (LogisticRegression(), lr_grid),',
      '        "RF":  (RandomForestClassifier(random_state=42), rf_grid),',
      '        "LDA": (LinearDiscriminantAnalysis(), lda_grid),  # + KNN, DT, NB',
      '    }',
      '    if include_svm: models["SVM"] = (OneVsRestClassifier(SVC()), svm_grid)',
      '    return models'
    ].join('\n')
  });

  const bbCodeGridSearch = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 4',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [2, 4, 5],
    highlightColor: 'amethyst',
    annotations: {
      2: 'Minimize log-loss',
      4: '5-fold CV + refit',
      5: 'Optimal estimator'
    },
    code: [
      'grid = GridSearchCV(',
      '    clf, param_grid, scoring="neg_log_loss", cv=5',
      ')',
      'grid.fit(X_bal, y_bal)',
      'best_model, best_params = grid.best_estimator_, grid.best_params_'
    ].join('\n')
  });

  const bbCodeInference = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 5',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [2, 3],
    highlightColor: 'sapphire',
    annotations: {
      2: 'Hard class IDs',
      3: '284 × 68 probs'
    },
    code: [
      't0 = time.perf_counter()',
      'y_pred  = best_model.predict(X_test)',
      'y_proba = best_model.predict_proba(X_test)',
      'test_time = time.perf_counter() - t0'
    ].join('\n')
  });

  const bbCodeMetrics = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 6',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [1, 2],
    highlightColor: 'gold',
    annotations: {
      1: 'First-guess %',
      2: 'Top-5 shortlist %'
    },
    code: [
      'top1 = accuracy_score(y_test, y_pred) * 100',
      'top5 = top_k_accuracy_score(',
      '    y_test, y_proba, k=5, labels=np.arange(68)',
      ') * 100'
    ].join('\n')
  });

  const bbCodeConfusion = window.GemDeck.Code.html({
    title: 'classical_ml_paper.py · Step 7',
    lang: 'Python',
    anim: 'fade-left',
    highlightLines: [1, 3, 4],
    highlightColor: 'ruby',
    annotations: {
      1: '68 × 68 error grid',
      3: 'Ignore diagonal',
      4: 'Top-10 twins'
    },
    code: [
      'cm = confusion_matrix(y_test, y_pred)',
      'off_diag = cm.copy(); np.fill_diagonal(off_diag, 0)',
      'top_pairs = rank_top_errors(off_diag, le.classes_, k=10)',
      'return cm, top_pairs'
    ].join('\n')
  });

  function renderBlackBoxFlow({ inputs, role, outputs, accent = 'amethyst' }) {
    return `
      <div style="display:grid; grid-template-columns:1fr 38px 1.25fr 38px 1fr; gap:14px; align-items:stretch;" data-anim="stagger" data-delay="180" data-stagger="70">
        <div class="card card-accent-sapphire" style="display:flex; flex-direction:column; justify-content:center; padding:28px 30px; gap:12px;">
          <div class="card-label text-sapphire" style="font-size:22px;">01 &middot; Inputs</div>
          <p class="body-text" style="font-size:30px; line-height:1.32; color:var(--text-primary); font-weight:500;">${inputs}</p>
        </div>

        <div style="display:flex; align-items:center; justify-content:center; color:#38bdf8; font-size:38px; font-weight:700;" aria-hidden="true">&rarr;</div>

        <div class="card card-accent-${accent}" style="display:flex; flex-direction:column; justify-content:center; padding:28px 32px; gap:12px; box-shadow:0 0 28px rgba(168,85,247,0.14);">
          <div class="card-label text-${accent}" style="font-size:22px;">02 &middot; Black-Box Function</div>
          <p class="body-text" style="font-size:30px; line-height:1.32; color:var(--text-primary); font-weight:600;">${role}</p>
        </div>

        <div style="display:flex; align-items:center; justify-content:center; color:#10b981; font-size:38px; font-weight:700;" aria-hidden="true">&rarr;</div>

        <div class="card card-accent-emerald" style="display:flex; flex-direction:column; justify-content:center; padding:28px 30px; gap:12px;">
          <div class="card-label text-emerald" style="font-size:22px;">03 &middot; Outputs</div>
          <p class="body-text" style="font-size:30px; line-height:1.32; color:var(--text-primary); font-weight:500;">${outputs}</p>
        </div>
      </div>
    `;
  }

  window.GemDeck.registerAct({
    id: 'act2',
    order: 2,
    title: 'Act II · Paper Implementation Deep Dive',
    shortTitle: 'ACT II · PAPER IMPL',
    defaultSpeaker: 'speaker1',
    slides: [
      /* --------------------------------------------------------------------
         1 (45s, Speaker 1): Interactive Before & After Segmentation Showcase
         -------------------------------------------------------------------- */
      {
        id: 'act2-seg-showcase',
        title: 'Live Segmentation Showcase',
        breadcrumb: 'Segmentation Demo',
        speaker: 'speaker1',
        duration: 0.75,
        durationSec: 45,
        notes: [
          '<strong>[Act II · Slide 1 · 45s · Speaker 1 (Sherif Emad Naem)] Talking Points:</strong>',
          '1. Drag the live slider across the Amazonite sphere to reveal how HSV Saturation Otsu cleanly strips both the bright studio table and the dark cast shadow on the right.',
          '2. Point to the three proof cards on the right: Grey-level Intensity Otsu fails on Amazonite by merging the cast shadow into the mask, whereas HSV Saturation rejects the achromatic grey shadow.',
          '3. Highlight the slight specular-highlight notch at top-right of the masked Amazonite: bright white glare has near-zero saturation, foreshadowing why rigid single-channel rules are fragile.',
          '4. Contrast with Alexandrite: low-saturation dark stones still need Grey Intensity Otsu to preserve crisp facet edges.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:24px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Paper Implementation · Segmentation</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Live Segmentation: Raw vs. Masked</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-emerald" style="font-size:18px;">Drag Slider Live</span>
              <span class="pill pill-sapphire" style="font-size:18px;">BG = 0</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px;">
            <div class="split-60-40 flex-1">
              <!-- Left: Large Interactive Before/After Slider -->
              <div class="ba-slider h-full" data-initial="50" data-anim="scale-in" data-delay="180" style="min-height:480px;">
                <span class="ba-label ba-label-before" style="background:rgba(136,19,55,0.9); border-color:rgba(244,63,94,0.75); color:#ffffff; font-size:18px;">Raw Input</span>
                <span class="ba-label ba-label-after" style="font-size:18px;">HSV Masked</span>
                <div class="ba-layer ba-layer-before" style="background:#e5e7eb;">
                  <img src="assets/notebook_paper/fig_07_amazonite_original.jpg" alt="Raw Amazonite with cast shadow" />
                </div>
                <div class="ba-layer ba-layer-after" style="background:#000000;">
                  <img src="assets/notebook_paper/fig_10_amazonite_masked.jpg" alt="HSV Saturation Otsu masked Amazonite" />
                </div>
                <span class="ba-instruction" style="font-size:18px;">Drag handle to compare · Amazonite</span>
              </div>

              <!-- Right: 3 Clean Mask Proof Cards -->
              <div class="stack-sm h-full" data-anim="stagger" data-delay="260" data-stagger="80" style="justify-content:space-between;">
                <div class="card card-compact card-accent-ruby" style="padding:16px 20px; display:flex; align-items:center; gap:20px; flex:1;">
                  <div style="width:150px; height:120px; background:#050811; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:6px; flex-shrink:0;">
                    <img src="assets/notebook_paper/fig_08_amazonite_mask_intensity_fail.png" alt="Intensity Otsu fails on Amazonite shadow" style="max-height:100%; max-width:100%; object-fit:contain; border-radius:4px;" />
                  </div>
                  <div>
                    <div class="text-ruby" style="font-size:20px; font-family:var(--font-mono); font-weight:700; margin-bottom:4px;">INTENSITY FAIL</div>
                    <div style="font-size:26px; font-weight:600; color:var(--text-primary);">Cast shadow merged</div>
                  </div>
                </div>

                <div class="card card-compact card-accent-emerald" style="padding:16px 20px; display:flex; align-items:center; gap:20px; flex:1;">
                  <div style="width:150px; height:120px; background:#050811; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:6px; flex-shrink:0;">
                    <img src="assets/notebook_paper/fig_09_amazonite_mask_saturation_win.png" alt="HSV Saturation Otsu succeeds on Amazonite" style="max-height:100%; max-width:100%; object-fit:contain; border-radius:4px;" />
                  </div>
                  <div>
                    <div class="text-emerald" style="font-size:20px; font-family:var(--font-mono); font-weight:700; margin-bottom:4px;">HSV SAT WIN</div>
                    <div style="font-size:26px; font-weight:600; color:var(--text-primary);">Grey shadow rejected</div>
                  </div>
                </div>

                <div class="card card-compact card-accent-sapphire" style="padding:16px 20px; display:flex; align-items:center; gap:20px; flex:1;">
                  <div style="width:150px; height:120px; background:#050811; border-radius:10px; display:flex; align-items:center; justify-content:center; gap:6px; padding:6px; flex-shrink:0;">
                    <img src="assets/notebook_paper/fig_03_alexandrite_original.jpg" alt="Raw Alexandrite" style="max-height:100%; max-width:46%; object-fit:contain; border-radius:4px;" />
                    <img src="assets/notebook_paper/fig_06_alexandrite_masked.jpg" alt="Masked Alexandrite" style="max-height:100%; max-width:46%; object-fit:contain; border-radius:4px;" />
                  </div>
                  <div>
                    <div class="text-sapphire" style="font-size:20px; font-family:var(--font-mono); font-weight:700; margin-bottom:4px;">ALEXANDRITE</div>
                    <div style="font-size:26px; font-weight:600; color:var(--text-primary);">Intensity preserves facets</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="callout-banner" data-anim="reveal-wipe" data-delay="420">
              <div class="callout-text">
                <strong>Key Insight:</strong> <span>HSV beats shadows; Intensity preserves dark facets—both still rely on labels.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         2 (40s, Speaker 1): Segmentation Code Spotlight + Handoff to Mina
         -------------------------------------------------------------------- */
      {
        id: 'act2-seg-code',
        title: 'Segmentation Pipeline Code',
        breadcrumb: 'Segmentation Code',
        speaker: 'speaker1',
        duration: 0.65,
        durationSec: 40,
        notes: [
          '<strong>[Act II · Slide 2 · 40s · Speaker 1 (Sherif Emad Naem)] Talking Points:</strong>',
          '1. Walk through our clean 11-step Python implementation of Chow & Reyes-Aldasoro Section 2.2.1.',
          '2. 16 low-saturation classes route to Grayscale Intensity (sigma=2, disk=8); 52 vivid classes route to HSV Saturation (sigma=5, disk=9).',
          '3. Highlight our two transparent engineering choices: lossless PNG export keeps background pixels strictly 0 (avoiding JPEG ringing), and Cell 2 tested a 10×10 erosion kernel to strip border halos.',
          '4. Live Speaker Handoff: "With all 2,326 gemstones cleanly segmented into lossless PNGs, I\'ll now hand over to Mina (Speaker 2) for Feature Extraction, Classical ML, and Deep Learning."',
          '<strong>Anticipated Dr. Atef Q&amp;A:</strong> <em>"Why did Cell 2 use 10×10 erosion instead of the paper\'s 2×2?"</em> — Cell 2 of our standalone notebook deliberately tested a stronger 10×10 erosion kernel to strip residual background halos (vs. 2×2 in Paper Sec. 2.2.1 & hybchow/gems), while our executed ML benchmark and Act III blind pipeline both preserve the paper\'s exact 2×2 erosion.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Paper Implementation · Section 2.2.1</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Segmentation Pipeline &amp; Audit Choices</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-emerald" style="font-size:18px;">16 Gray · 52 Sat</span>
              <span class="pill pill-amethyst" style="font-size:18px;">Next → Mina</span>
            </div>
          </div>

          <div class="slide-body" style="gap:18px;">
            <div class="split-60-40 flex-1" style="align-items:stretch;">
              <!-- Left: Clean Code Spotlight -->
              <div class="h-full" style="display:flex; flex-direction:column; justify-content:center;">
                ${segCodeHtml}
              </div>

              <!-- Right: 3 Crisp Implementation Points -->
              <div class="stack-sm h-full" data-anim="stagger" data-delay="240" data-stagger="90" style="justify-content:center; gap:16px;">
                <div class="card card-accent-emerald" style="padding:20px 24px;">
                  <div class="text-emerald" style="font-family:var(--font-mono); font-size:18px; font-weight:700; margin-bottom:6px;">CHOICE #1 · LOSSLESS EXPORT</div>
                  <h3 style="font-size:26px; font-weight:700; color:var(--text-primary); margin-bottom:6px;">Lossless <code>.png</code> Masks</h3>
                  <p class="body-text" style="font-size:28px;">Guarantees exact <code>0</code> background without JPEG ringing.</p>
                </div>

                <div class="card card-accent-gold" style="padding:20px 24px;">
                  <div class="text-gold" style="font-family:var(--font-mono); font-size:18px; font-weight:700; margin-bottom:6px;">CHOICE #2 · HALO TRIMMING</div>
                  <h3 style="font-size:26px; font-weight:700; color:var(--text-primary); margin-bottom:6px;"><code>10×10</code> vs. <code>2×2</code> Erosion</h3>
                  <p class="body-text" style="font-size:28px;">Cell 2 strips border halos; ML keeps <code>2×2</code>.</p>
                </div>

                <div class="card card-accent-sapphire" style="padding:20px 24px;">
                  <div class="text-sapphire" style="font-family:var(--font-mono); font-size:18px; font-weight:700; margin-bottom:6px;">POLARITY CHECK</div>
                  <h3 style="font-size:26px; font-weight:700; color:var(--text-primary); margin-bottom:6px;"><code>20×20</code> Corner-Flip</h3>
                  <p class="body-text" style="font-size:28px;">Inverts masks automatically on bright studio tables.</p>
                </div>
              </div>
            </div>

            <div class="callout-banner callout-amethyst" data-anim="reveal-wipe" data-delay="420">
              <div class="callout-text">
                <strong>Handoff (Sherif → Mina):</strong> <span>2,326 masked PNGs ready for Feature Extraction &amp; Classical ML.</span>
              </div>
              <span class="pill pill-amethyst" style="flex-shrink:0; font-size:18px;">Speaker 2 Next</span>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         3 (55s, Speaker 2): Feature Extraction — Color, Texture & 522-d Vector
         -------------------------------------------------------------------- */
      {
        id: 'act2-features',
        title: 'Feature Extraction & the 522-d Vector',
        breadcrumb: 'Feature Extraction',
        speaker: 'speaker2',
        duration: 0.9,
        durationSec: 55,
        notes: [
          '<strong>[Act II · Slide 3 · 55s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Taking over from Sherif after segmentation: Chow & Reyes-Aldasoro tested 33 feature extraction combinations built from 5 primitives across Color (RGB/HSV/CIELAB histograms & K-Means) and Texture (LBP, GLCM, Haralick). Our notebook registers all 33 methods cleanly.',
          '2. Color insight: Why did 3D RGB histograms outperform HSV? In HSV, pure red wraps across Hue = 0° and 360°, fragmenting red gems (Ruby, Almandine, Pyrope, Carnelian) across opposite histogram bins.',
          '3. Texture insight: Color alone cannot separate visually same-hue stones with different surface structure—like faceted Emerald vs banded Malachite. Adding Uniform LBP(P=8, R=1) captures micro-facets and surface banding in just 10 bins.',
          '4. Point to the bottom formula strip: the winning Table 4 feature vector concatenates an 8×8×8 foreground-masked RGB histogram (512 dims, 98.1%) with 10-bin Uniform LBP (background kept per Paper Sec. 2.2.2, 1.9%) = 522 dimensions.',
          '<strong>Anticipated Dr. Atef Q&amp;A:</strong> <em>"Why wasn\'t the background excluded from LBP?"</em> — Because LBP computes circular 3×3 neighborhood transitions; masking pixels creates artificial boundary discontinuities, and keeping the uniform black background simply concentrates into a single flat-pattern bin (visible as the tall spike in the LBP plot).'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Paper Implementation · Section 2.2.2</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">33 Feature Sets &amp; the 522-d Descriptor</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-sapphire" style="font-size:18px;">512-d RGB</span>
              <span class="pill pill-emerald" style="font-size:18px;">+ 10-d LBP = 522-d</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px;">
            <div class="grid-2 flex-1" style="gap:28px;">
              <!-- Left Card: Color Descriptors -->
              <div class="card card-accent-sapphire" data-anim="fade-right" data-delay="180" style="padding:24px 28px; display:flex; flex-direction:column; gap:18px; min-height:0;">
                <div class="row-between">
                  <h3 style="font-size:30px; font-weight:700; color:var(--text-primary);">Color Descriptors</h3>
                  <span class="pill pill-sapphire" style="font-size:18px;">RGB · HSV · LAB</span>
                </div>
                <ul class="bullet-list compact" style="gap:12px;">
                  <li><strong>3D Histograms:</strong> Foreground-only <code>4³</code> and <code>8³</code> bins.</li>
                  <li><strong>RGB Beats HSV:</strong> Avoids red wraparound at <code>0°/360°</code>.</li>
                </ul>
                <div class="media-frame flex-1" style="min-height:220px;">
                  <div class="media-frame-viewport is-light-plot" style="padding:10px;">
                    <img src="assets/notebook_paper/fig_14_paper_rgb_histogram.png" alt="RGB color channel density plot" />
                  </div>
                  <div class="media-frame-caption" style="padding:10px 16px; font-size:18px;">
                    <strong>RGB Density:</strong><span>Foreground-only 3-channel color profile</span>
                  </div>
                </div>
              </div>

              <!-- Right Card: Texture Descriptors -->
              <div class="card card-accent-emerald" data-anim="fade-left" data-delay="220" style="padding:24px 28px; display:flex; flex-direction:column; gap:18px; min-height:0;">
                <div class="row-between">
                  <h3 style="font-size:30px; font-weight:700; color:var(--text-primary);">Texture Descriptors</h3>
                  <span class="pill pill-emerald" style="font-size:18px;">LBP · GLCM</span>
                </div>
                <ul class="bullet-list compact" style="gap:12px;">
                  <li><strong>Uniform LBP:</strong> 10 bins (<code>P=8, R=1</code>) capture micro-facets.</li>
                  <li><strong>Separates Twins:</strong> Splits faceted Emerald from banded Malachite.</li>
                </ul>
                <div class="media-frame flex-1" style="min-height:220px;">
                  <div class="media-frame-viewport is-light-plot" style="padding:10px;">
                    <img src="assets/notebook_paper/fig_15_paper_lbp_histogram.png" alt="Uniform LBP 10-bin histogram" />
                  </div>
                  <div class="media-frame-caption" style="padding:10px 16px; font-size:18px;">
                    <strong>Uniform LBP:</strong><span>10 texture bins capture facets &amp; banding</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Winning 522-d Feature Vector Bar -->
            <div class="card card-compact" data-anim="reveal-wipe" data-delay="380" style="padding:18px 28px; background:linear-gradient(90deg, rgba(56,189,248,0.10) 0%, rgba(16,185,129,0.12) 60%, rgba(15,22,38,0.92) 100%); border-color:var(--emerald-border);">
              <div class="row-between" style="gap:24px;">
                <div style="font-size:25px; font-weight:600; color:var(--text-primary);">
                  <span class="text-sapphire">RGB 8×8×8 (512-d)</span>
                  <span style="color:var(--text-muted); margin:0 12px;">⊕</span>
                  <span class="text-emerald">Uniform LBP (10-d)</span>
                  <span style="color:var(--text-muted); margin:0 12px;">=</span>
                  <span class="gradient-emerald" style="font-family:var(--font-mono); font-weight:700;">522-d Vector</span>
                </div>
                <div style="width:430px; flex-shrink:0;">
                  <div style="display:flex; height:18px; border-radius:99px; overflow:hidden; background:rgba(148,163,184,0.14); border:1px solid var(--border-subtle);">
                    <div style="width:94%; background:linear-gradient(90deg,#0284c7,#38bdf8);" title="512-d RGB (98.1%)"></div>
                    <div style="width:6%; background:linear-gradient(90deg,#10b981,#34d399);" title="10-d LBP (1.9%)"></div>
                  </div>
                  <div class="row-between" style="margin-top:8px; font-family:var(--font-mono); font-size:18px; color:var(--text-muted);">
                    <span class="text-sapphire">98.1% Color</span>
                    <span class="text-emerald">1.9% Texture</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         Feature Box 1/6 (Speaker 2): get_fg_mask(img_rgb)
         -------------------------------------------------------------------- */
      {
        id: 'act2-feat-bb-mask',
        title: 'Feature Function 1: Foreground Pixel Mask',
        breadcrumb: 'Feat 1 · FG Mask',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Feature Box 1/6 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Before computing color histograms, we must tell OpenCV to ignore the black (0,0,0) background pixels created by Sherif\'s segmentation.',
          '2. Treated as a black box, get_fg_mask scans every RGB pixel: pure black becomes 0 (ignored), and any non-zero gemstone pixel becomes 255 (counted).'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Feature Extraction · Function 1 of 6</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Foreground Pixel Mask (<code>get_fg_mask</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-emerald" style="font-size:18px;">Skip (0,0,0) Backdrop</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Masked RGB gemstone image (black background).',
              role: 'Separates non-zero stone pixels from <code>(0,0,0)</code> backdrop.',
              outputs: 'Binary uint8 mask (<code>255</code> stone, <code>0</code> ignore).',
              accent: 'emerald'
            })}

            <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${featCodeFgMask}</div>

              <div class="card card-compact" style="padding:16px 20px; background:#060911;">
                <svg viewBox="0 0 640 190" width="100%" height="175" style="display:block;">
                  <rect x="14" y="24" width="230" height="140" rx="14" fill="#0d1424" stroke="rgba(148,163,184,0.35)" stroke-width="1.8" />
                  <text x="129" y="54" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="16" font-weight="700">MASKED RGB PIXELS</text>
                  <rect x="34" y="72" width="190" height="32" rx="8" fill="#020408" stroke="rgba(244,63,94,0.55)" />
                  <text x="129" y="94" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="17">(0, 0, 0) &rarr; Backdrop</text>
                  <rect x="34" y="114" width="190" height="32" rx="8" fill="rgba(16,185,129,0.18)" stroke="#10b981" />
                  <text x="129" y="136" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="17">(42, 185, 130) &rarr; Stone</text>

                  <path d="M 262 94 L 352 94" stroke="#10b981" stroke-width="3.5" fill="none" />
                  <polygon points="352,86 368,94 352,102" fill="#10b981" />
                  <text x="312" y="80" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">any &gt; 0</text>

                  <rect x="382" y="24" width="244" height="140" rx="14" fill="#0d1424" stroke="#10b981" stroke-width="2" />
                  <text x="504" y="54" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="16" font-weight="700">BINARY MASK</text>
                  <rect x="404" y="72" width="200" height="32" rx="8" fill="#020408" stroke="rgba(148,163,184,0.3)" />
                  <text x="504" y="94" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="17">0 (Ignored in Hist)</text>
                  <rect x="404" y="114" width="200" height="32" rx="8" fill="#f8fafc" />
                  <text x="504" y="136" text-anchor="middle" fill="#064e3b" font-family="var(--font-mono)" font-size="17" font-weight="700">255 (Counted)</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         Feature Box 2/6 (Speaker 2): feat_color_hist(img_rgb, space, bins)
         -------------------------------------------------------------------- */
      {
        id: 'act2-feat-bb-color-hist',
        title: 'Feature Function 2: 3D Color Histogram',
        breadcrumb: 'Feat 2 · Color Hist',
        speaker: 'speaker2',
        duration: 0.45,
        durationSec: 28,
        notes: [
          '<strong>[Act II · Feature Box 2/6 · 28s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. feat_color_hist captures the gemstone\'s exact 3D color signature across RGB, HSV, or CIELAB.',
          '2. Using 8 bins per axis divides the color space into an 8×8×8 = 512-cell cube, counting only foreground pixels via get_fg_mask.',
          '3. Flattening and normalizing the cube produces a clean 512-dimensional chromatic fingerprint.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Feature Extraction · Function 2 of 6</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">3D Color Histogram (<code>feat_color_hist</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-sapphire" style="font-size:18px;">8×8×8 = 512-d Cube</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Masked RGB image, color space, bin count (<code>4</code> or <code>8</code>).',
              role: 'Bins stone pixels into a 3D color cube (<code>64</code> or <code>512</code> cells).',
              outputs: 'Normalized <code>512-d</code> (or <code>64-d</code>) color vector.',
              accent: 'sapphire'
            })}

            <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${featCodeColorHist}</div>

              <div class="card card-compact" style="padding:16px 20px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- 3D RGB Cube Illustration -->
                  <g transform="translate(36,20)">
                    <polygon points="48,14 168,14 206,46 86,46" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2" />
                    <polygon points="86,46 206,46 206,154 86,154" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2" />
                    <polygon points="48,14 86,46 86,154 48,122" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="2" />
                    <!-- Grid lines on front face -->
                    <line x1="116" y1="46" x2="116" y2="154" stroke="rgba(125,211,252,0.35)" />
                    <line x1="146" y1="46" x2="146" y2="154" stroke="rgba(125,211,252,0.35)" />
                    <line x1="176" y1="46" x2="176" y2="154" stroke="rgba(125,211,252,0.35)" />
                    <line x1="86" y1="73" x2="206" y2="73" stroke="rgba(125,211,252,0.35)" />
                    <line x1="86" y1="100" x2="206" y2="100" stroke="rgba(125,211,252,0.35)" />
                    <line x1="86" y1="127" x2="206" y2="127" stroke="rgba(125,211,252,0.35)" />
                    <text x="146" y="178" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="16" font-weight="700">8 × 8 × 8 Cube</text>
                  </g>

                  <path d="M 272 104 L 340 104" stroke="#38bdf8" stroke-width="3.5" fill="none" />
                  <polygon points="340,96 356,104 340,112" fill="#38bdf8" />
                  <text x="310" y="90" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15">flatten</text>

                  <!-- Flattened 512-d Bar Chart -->
                  <rect x="370" y="28" width="252" height="142" rx="12" fill="#0d1424" stroke="rgba(56,189,248,0.4)" stroke-width="1.8" />
                  <g fill="#38bdf8">
                    <rect x="392" y="128" width="14" height="24" rx="2" opacity="0.5" />
                    <rect x="414" y="96" width="14" height="56" rx="2" opacity="0.8" />
                    <rect x="436" y="54" width="14" height="98" rx="2" />
                    <rect x="458" y="72" width="14" height="80" rx="2" opacity="0.9" />
                    <rect x="480" y="114" width="14" height="38" rx="2" opacity="0.65" />
                    <rect x="502" y="134" width="14" height="18" rx="2" opacity="0.45" />
                    <rect x="524" y="84" width="14" height="68" rx="2" fill="#10b981" />
                    <rect x="546" y="62" width="14" height="90" rx="2" fill="#10b981" />
                    <rect x="568" y="106" width="14" height="46" rx="2" fill="#a855f7" />
                    <rect x="590" y="124" width="14" height="28" rx="2" fill="#a855f7" />
                  </g>
                  <text x="496" y="194" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="16" font-weight="700">512-d Normalized Vector</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         Feature Box 3/6 (Speaker 2): feat_lbp(img_rgb, P=8, R=1)
         -------------------------------------------------------------------- */
      {
        id: 'act2-feat-bb-lbp',
        title: 'Feature Function 3: Uniform LBP Texture',
        breadcrumb: 'Feat 3 · Uniform LBP',
        speaker: 'speaker2',
        duration: 0.45,
        durationSec: 28,
        notes: [
          '<strong>[Act II · Feature Box 3/6 · 28s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Color alone cannot separate stones with identical hues—so feat_lbp captures surface micro-texture, facets, and banding.',
          '2. For every pixel, it compares the center intensity against P=8 circular neighbors at radius R=1, producing an 8-bit binary pattern grouped into P+2 = 10 uniform bins.',
          '3. Matches Chow 2022 Section 2.2.2 by computing LBP over the full grayscale image.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Feature Extraction · Function 3 of 6</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Uniform Local Binary Patterns (<code>feat_lbp</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-emerald" style="font-size:18px;">P=8, R=1 &rarr; 10-d</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Masked RGB image + neighborhood (<code>P=8</code>, <code>R=1</code>).',
              role: 'Compares each pixel to 8 circular neighbors for micro-texture.',
              outputs: '<code>10-d</code> L1-normalized uniform texture histogram.',
              accent: 'emerald'
            })}

            <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${featCodeLbp}</div>

              <div class="card card-compact" style="padding:16px 20px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- 8-Neighbor Circular LBP Ring -->
                  <circle cx="140" cy="100" r="66" fill="none" stroke="rgba(16,185,129,0.45)" stroke-width="2" stroke-dasharray="5 5" />
                  <circle cx="140" cy="100" r="22" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.2" />
                  <text x="140" y="106" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="16" font-weight="700">54</text>

                  <!-- 8 Neighbors (green = >=54 -> 1, dark = <54 -> 0) -->
                  <g font-family="var(--font-mono)" font-size="15" font-weight="700">
                    <circle cx="140" cy="34" r="15" fill="#10b981" /><text x="140" y="39" text-anchor="middle" fill="#03130e">1</text>
                    <circle cx="187" cy="53" r="15" fill="#10b981" /><text x="187" y="58" text-anchor="middle" fill="#03130e">1</text>
                    <circle cx="206" cy="100" r="15" fill="#10b981" /><text x="206" y="105" text-anchor="middle" fill="#03130e">1</text>
                    <circle cx="187" cy="147" r="15" fill="#1e293b" stroke="#64748b" /><text x="187" y="152" text-anchor="middle" fill="#cbd5e1">0</text>
                    <circle cx="140" cy="166" r="15" fill="#1e293b" stroke="#64748b" /><text x="140" y="171" text-anchor="middle" fill="#cbd5e1">0</text>
                    <circle cx="93" cy="147" r="15" fill="#1e293b" stroke="#64748b" /><text x="93" y="152" text-anchor="middle" fill="#cbd5e1">0</text>
                    <circle cx="74" cy="100" r="15" fill="#1e293b" stroke="#64748b" /><text x="74" y="105" text-anchor="middle" fill="#cbd5e1">0</text>
                    <circle cx="93" cy="53" r="15" fill="#10b981" /><text x="93" y="58" text-anchor="middle" fill="#03130e">1</text>
                  </g>
                  <text x="140" y="196" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">P=8, R=1 Ring</text>

                  <path d="M 244 100 L 314 100" stroke="#10b981" stroke-width="3.5" fill="none" />
                  <polygon points="314,92 330,100 314,108" fill="#10b981" />

                  <!-- 10 Uniform Bins -->
                  <rect x="344" y="28" width="280" height="142" rx="12" fill="#0d1424" stroke="rgba(16,185,129,0.45)" stroke-width="1.8" />
                  <text x="484" y="52" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">10 UNIFORM TEXTURE BINS</text>
                  <g fill="#10b981">
                    <rect x="364" y="128" width="18" height="28" rx="3" opacity="0.6" />
                    <rect x="388" y="114" width="18" height="42" rx="3" opacity="0.7" />
                    <rect x="412" y="96" width="18" height="60" rx="3" opacity="0.85" />
                    <rect x="436" y="76" width="18" height="80" rx="3" />
                    <rect x="460" y="68" width="18" height="88" rx="3" />
                    <rect x="484" y="88" width="18" height="68" rx="3" opacity="0.9" />
                    <rect x="508" y="108" width="18" height="48" rx="3" opacity="0.75" />
                    <rect x="532" y="120" width="18" height="36" rx="3" opacity="0.65" />
                    <rect x="556" y="64" width="18" height="92" rx="3" fill="#38bdf8" />
                    <rect x="580" y="94" width="18" height="62" rx="3" fill="#f59e0b" />
                  </g>
                  <text x="484" y="196" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Edges · Corners · Flat Facets</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         Feature Box 4/6 (Speaker 2): feat_glcm_prop & feat_haralick
         -------------------------------------------------------------------- */
      {
        id: 'act2-feat-bb-glcm',
        title: 'Feature Function 4: GLCM & Haralick Texture',
        breadcrumb: 'Feat 4 · GLCM / Haralick',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Feature Box 4/6 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. To cover all 33 paper feature sets, we also implemented co-occurrence texture extractors: single GLCM properties and 13-d Haralick features.',
          '2. Both count how often pairs of grayscale intensities occur side-by-side—explicitly slicing out level 0 so the black masked background never corrupts contrast or homogeneity.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Feature Extraction · Function 4 of 6</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">GLCM &amp; Haralick Texture (<code>feat_glcm</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-amethyst" style="font-size:18px;">1-d GLCM · 13-d Haralick</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Masked grayscale gemstone image + property name.',
              role: 'Counts adjacent intensity pairs while dropping level <code>0</code>.',
              outputs: '<code>1-d</code> GLCM scalar or <code>13-d</code> Haralick mean vector.',
              accent: 'amethyst'
            })}

            <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${featCodeGlcm}</div>

              <div class="card card-compact" style="padding:16px 20px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- GLCM Matrix Grid -->
                  <rect x="24" y="24" width="210" height="156" rx="10" fill="#0d1424" stroke="rgba(168,85,247,0.45)" stroke-width="1.8" />
                  <!-- Level 0 row & col crossed out in ruby -->
                  <rect x="34" y="34" width="190" height="28" rx="4" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" stroke-dasharray="4 3" />
                  <rect x="34" y="34" width="40" height="136" rx="4" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" stroke-dasharray="4 3" />
                  <text x="129" y="53" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="14" font-weight="700">Level 0 Sliced Out</text>
                  <!-- Active 1..255 sub-matrix -->
                  <rect x="82" y="70" width="140" height="98" rx="6" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="2" />
                  <text x="152" y="114" text-anchor="middle" fill="#e9d5ff" font-family="var(--font-mono)" font-size="17" font-weight="700">glcm[1:, 1:]</text>
                  <text x="152" y="140" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14">Stone Pairs Only</text>

                  <path d="M 252 104 L 312 104" stroke="#a855f7" stroke-width="3.5" fill="none" />
                  <polygon points="312,96 328,104 312,112" fill="#a855f7" />

                  <!-- Extracted Texture Properties -->
                  <rect x="342" y="24" width="280" height="156" rx="12" fill="#0d1424" stroke="rgba(168,85,247,0.45)" stroke-width="1.8" />
                  <text x="482" y="52" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="16" font-weight="700">6 GLCM + 13 HARALICK</text>
                  <g font-family="var(--font-mono)" font-size="15" fill="#e2e8f0">
                    <text x="364" y="84">&bull; Contrast &amp; Dissimilarity</text>
                    <text x="364" y="112">&bull; Energy &amp; ASM</text>
                    <text x="364" y="140">&bull; Homogeneity &amp; Correlation</text>
                    <text x="364" y="166" fill="#6ee7b7">&bull; 4-direction Haralick mean</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         Feature Box 5/6 (Speaker 2): feat_kmeans(img_rgb, space)
         -------------------------------------------------------------------- */
      {
        id: 'act2-feat-bb-kmeans',
        title: 'Feature Function 5: Dominant Color K-Means',
        breadcrumb: 'Feat 5 · K-Means',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Feature Box 5/6 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. feat_kmeans compresses an entire gemstone image into just 3 numbers—its dominant color center in RGB, HSV, or CIELAB.',
          '2. Running K-Means with k=2 splits pixels into the dark background cluster and the gemstone cluster, returning only the brighter foreground centroid.',
          '3. This compact 3-d CIELAB vector was Decision Tree\'s winning feature in the paper (42.61% in our run vs. 14.44% on sparse 522-d histograms).'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Feature Extraction · Function 5 of 6</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Dominant Color Cluster (<code>feat_kmeans</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-gold" style="font-size:18px;">k=2 &rarr; 3-d Centroid</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Masked image + color space (<code>RGB</code>, <code>HSV</code>, <code>CIELAB</code>).',
              role: 'Runs <code>k=2</code> K-Means and selects the stone cluster center.',
              outputs: '<code>3-d</code> dominant color vector (wins for Decision Tree).',
              accent: 'gold'
            })}

            <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${featCodeKmeans}</div>

              <div class="card card-compact" style="padding:16px 20px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <rect x="20" y="18" width="600" height="170" rx="12" fill="#0d1424" stroke="rgba(245,158,11,0.4)" stroke-width="1.8" />
                  <!-- Axes -->
                  <line x1="60" y1="158" x2="588" y2="158" stroke="rgba(148,163,184,0.35)" stroke-width="1.5" />
                  <line x1="60" y1="34" x2="60" y2="158" stroke="rgba(148,163,184,0.35)" stroke-width="1.5" />

                  <!-- Background Cluster (Dark, Bottom-Left) -->
                  <circle cx="155" cy="128" r="34" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-dasharray="4 4" />
                  <circle cx="142" cy="124" r="5" fill="#64748b" />
                  <circle cx="164" cy="134" r="5" fill="#64748b" />
                  <circle cx="152" cy="138" r="5" fill="#64748b" />
                  <circle cx="155" cy="128" r="7" fill="#f43f5e" />
                  <text x="155" y="84" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="15" font-weight="700">Cluster 0: Backdrop</text>

                  <!-- Foreground Stone Cluster (Bright, Upper-Right) -->
                  <circle cx="445" cy="78" r="42" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2" />
                  <circle cx="426" cy="72" r="5.5" fill="#10b981" />
                  <circle cx="458" cy="64" r="5.5" fill="#10b981" />
                  <circle cx="466" cy="88" r="5.5" fill="#10b981" />
                  <circle cx="434" cy="92" r="5.5" fill="#10b981" />
                  <circle cx="445" cy="78" r="9" fill="#f59e0b" stroke="#fef3c7" stroke-width="2" data-anim="pulse-node" />
                  <text x="445" y="142" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="16" font-weight="700">Selected: (L*, a*, b*)</text>

                  <text x="324" y="179" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">Max L* / (R+G+B) picks stone centroid</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         Feature Box 6/6 (Speaker 2): extract_rgb8_lbp_l2(img_rgb)
         -------------------------------------------------------------------- */
      {
        id: 'act2-feat-bb-fusion',
        title: 'Feature Function 6: Winning 522-d Fusion',
        breadcrumb: 'Feat 6 · 522-d Fusion',
        speaker: 'speaker2',
        duration: 0.45,
        durationSec: 28,
        notes: [
          '<strong>[Act II · Feature Box 6/6 · 28s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Finally, extract_rgb8_lbp_l2 combines the two winning descriptors from Chow 2022 into one unified vector per stone.',
          '2. It fuses the L2-normalized 512-d RGB 8-bin cube (using OpenCV\'s default L2 norm, which recovered +0.71 pp on Random Forest) with the 10-d Uniform LBP histogram.',
          '3. Running this across all 2,042 train and 284 test stones produces the exact numerical matrices fed into our 7 Classical ML black boxes!'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Feature Extraction · Function 6 of 6</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Winning 522-d Fusion (<code>extract_rgb8_lbp_l2</code>)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-emerald" style="font-size:18px;">512 + 10 = 522-d</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Masked RGB gemstone image (train or test).',
              role: 'Concatenates L2 <code>512-d</code> RGB cube + <code>10-d</code> Uniform LBP.',
              outputs: 'Final <code>522-d</code> vector &rarr; <code>X_train (2042×522)</code>.',
              accent: 'emerald'
            })}

            <div class="split-55-45" style="gap:22px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${featCodeFusion}</div>

              <div class="card card-compact" style="padding:18px 22px; background:#060911;">
                <svg viewBox="0 0 640 190" width="100%" height="175" style="display:block;">
                  <rect x="18" y="24" width="230" height="58" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2" />
                  <text x="133" y="59" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="18" font-weight="700">512-d RGB (L2 Norm)</text>

                  <rect x="18" y="106" width="230" height="58" rx="10" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2" />
                  <text x="133" y="141" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="18" font-weight="700">10-d Uniform LBP</text>

                  <path d="M 248 53 C 294 53, 294 94, 336 94" stroke="#38bdf8" stroke-width="3" fill="none" />
                  <path d="M 248 135 C 294 135, 294 94, 336 94" stroke="#10b981" stroke-width="3" fill="none" />
                  <polygon points="336,86 352,94 336,102" fill="#f59e0b" />

                  <rect x="360" y="42" width="262" height="104" rx="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2.4" />
                  <text x="491" y="84" text-anchor="middle" fill="#fcd34d" font-family="var(--font-display)" font-size="26" font-weight="700">522-d Feature Vector</text>
                  <text x="491" y="118" text-anchor="middle" fill="#e2e8f0" font-family="var(--font-mono)" font-size="16">Feeds Classical ML Pipeline</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         4 (25s, Speaker 2): Black Box 1/7 — Class Label Encoding
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-label-encoder',
        title: 'Black Box 1: Class Label Encoding',
        breadcrumb: '1 · Label Encoding',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Slide 4 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Now let\'s walk through our Classical ML baseline pipeline as 7 modular black-box stages.',
          '2. Stage 1 — Class Label Encoding: scikit-learn classifiers require numeric targets rather than folder strings like "Alexandrite" or "Ruby".',
          '3. We fit LabelEncoder on the training names once, transform both train and test splits into integer IDs 0 through 67, and keep the reverse map for human-readable reports and error diagnostics.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 1 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Class Label Encoding</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-sapphire" style="font-size:18px;">Step 1 / 7</span>
              <span class="pill pill-amethyst" style="font-size:18px;">68 Classes</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Text gemstone class names (train &amp; test).',
              role: 'Converts 68 text names to integer IDs <code>0..67</code>.',
              outputs: 'Integer label arrays + reverse name map.',
              accent: 'sapphire'
            })}
            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeLabelEncoder}</div>

              <div class="card card-compact" style="padding:14px 18px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <text x="128" y="22" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="15" font-weight="700">TEXT LABELS (68)</text>
                  <text x="328" y="22" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="14" font-weight="600">LabelEncoder</text>
                  <text x="518" y="22" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">INT IDs (0..67)</text>

                  <!-- Row 1: Alexandrite -> 0 -->
                  <rect x="18" y="34" width="220" height="40" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.8" />
                  <text x="128" y="60" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">"Alexandrite"</text>
                  <path d="M 244 54 L 396 54" stroke="#38bdf8" stroke-width="3" fill="none" data-anim="draw-svg" data-delay="280" />
                  <polygon points="396,47 410,54 396,61" fill="#38bdf8" />
                  <rect x="420" y="34" width="198" height="40" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8" />
                  <text x="519" y="60" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="18" font-weight="700">0</text>

                  <!-- Row 2: Emerald -> 21 -->
                  <rect x="18" y="84" width="220" height="40" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.8" />
                  <text x="128" y="110" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">"Emerald"</text>
                  <path d="M 244 104 L 396 104" stroke="#10b981" stroke-width="3" fill="none" data-anim="draw-svg" data-delay="380" />
                  <polygon points="396,97 410,104 396,111" fill="#10b981" />
                  <rect x="420" y="84" width="198" height="40" rx="8" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2" />
                  <circle cx="444" cy="104" r="6" fill="#10b981" data-anim="pulse-node" data-delay="440" />
                  <text x="519" y="110" text-anchor="middle" fill="#a7f3d0" font-family="var(--font-mono)" font-size="18" font-weight="700">21</text>

                  <!-- Row 3: Zircon -> 67 -->
                  <rect x="18" y="134" width="220" height="40" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.8" />
                  <text x="128" y="160" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">"Zircon"</text>
                  <path d="M 244 154 L 396 154" stroke="#a855f7" stroke-width="3" fill="none" data-anim="draw-svg" data-delay="480" />
                  <polygon points="396,147 410,154 396,161" fill="#a855f7" />
                  <rect x="420" y="134" width="198" height="40" rx="8" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="1.8" />
                  <text x="519" y="160" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="18" font-weight="700">67</text>

                  <text x="320" y="196" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="15">Fit once on train · same map for test &amp; reports</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         5 (35s, Speaker 2): Black Box 2/7 — Class Imbalance Oversampling (SMOTE)
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-smote',
        title: 'Black Box 2: Class Imbalance Oversampling',
        breadcrumb: '2 · SMOTE',
        speaker: 'speaker2',
        duration: 0.6,
        durationSec: 35,
        notes: [
          '<strong>[Act II · Slide 5 · 35s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Stage 2 — Class Imbalance Oversampling (SMOTE): our 68 gemstone classes have a 2× training skew (23 to 44 images per class).',
          '2. Treated as a black box, SMOTE takes the imbalanced training matrix and equalizes every class to 44 samples via 4-nearest-neighbor synthetic interpolation in 522-d feature space.',
          '3. Outputs: 2,992 balanced training vectors. Crucially, the 284 test samples are NEVER touched—preventing synthetic leakage.',
          '<strong>Anticipated Dr. Atef Q&amp;A:</strong> <em>"Why k=4 instead of default k=5?"</em> — Matches Chow & Reyes-Aldasoro exactly so synthetic points stay tight within each gemstone cluster.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 2 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Class Imbalance Oversampling (SMOTE)</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-emerald" style="font-size:18px;">Step 2 / 7</span>
              <span class="pill pill-sapphire" style="font-size:18px;">Train-Only</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Imbalanced train features (<code>2,042 × 522</code>) + labels.',
              role: 'Equalizes all 68 classes via 4-NN interpolation.',
              outputs: 'Balanced feature matrix (<strong>2,992 samples</strong>) + labels.',
              accent: 'emerald'
            })}

            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeSmote}</div>

              <!-- Compact SMOTE Equalization Visual -->
              <div class="card card-compact" style="padding:12px 16px; background:#060911;">
                <svg viewBox="0 0 820 215" width="100%" height="180" style="display:block;">
                  <text x="18" y="24" fill="#94a3b8" font-family="var(--font-mono)" font-size="16" font-weight="600">4-NN INTERPOLATION</text>
                  <rect x="16" y="36" width="356" height="168" rx="12" fill="rgba(15,22,38,0.85)" stroke="rgba(148,163,184,0.18)" />
                  <g stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.75" data-anim="draw-svg" data-delay="280">
                    <path d="M 118 142 L 220 88" fill="none" />
                    <path d="M 118 142 L 265 158" fill="none" />
                    <path d="M 118 142 L 155 72" fill="none" />
                    <path d="M 118 142 L 74 96" fill="none" />
                  </g>
                  <circle cx="118" cy="142" r="10" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2" />
                  <circle cx="220" cy="88" r="8" fill="#38bdf8" opacity="0.85" />
                  <circle cx="265" cy="158" r="8" fill="#38bdf8" opacity="0.85" />
                  <circle cx="155" cy="72" r="8" fill="#38bdf8" opacity="0.85" />
                  <circle cx="74" cy="96" r="8" fill="#38bdf8" opacity="0.85" />
                  <circle cx="169" cy="115" r="8" fill="#10b981" stroke="#d1fae5" stroke-width="2" data-anim="pulse-node" data-delay="440" />
                  <circle cx="192" cy="150" r="8" fill="#10b981" stroke="#d1fae5" stroke-width="2" />
                  <text x="194" y="192" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">Real (Blue) → Synthetic (Green)</text>

                  <path d="M 384 120 L 434 120" stroke="#10b981" stroke-width="3.5" fill="none" />
                  <polygon points="434,113 448,120 434,127" fill="#10b981" />

                  <text x="458" y="24" fill="#94a3b8" font-family="var(--font-mono)" font-size="16" font-weight="600">EQUALIZE TO 44 / CLASS</text>
                  <rect x="456" y="36" width="348" height="168" rx="12" fill="rgba(15,22,38,0.85)" stroke="rgba(16,185,129,0.28)" />
                  <line x1="478" y1="74" x2="782" y2="74" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 5" />
                  <g>
                    <rect x="492" y="128" width="32" height="46" rx="4" fill="#38bdf8" /><rect x="492" y="74" width="32" height="54" rx="4" fill="#10b981" opacity="0.72" />
                    <rect x="540" y="112" width="32" height="62" rx="4" fill="#38bdf8" /><rect x="540" y="74" width="32" height="38" rx="4" fill="#10b981" opacity="0.72" />
                    <rect x="588" y="122" width="32" height="52" rx="4" fill="#38bdf8" /><rect x="588" y="74" width="32" height="48" rx="4" fill="#10b981" opacity="0.72" />
                    <rect x="636" y="96" width="32" height="78" rx="4" fill="#38bdf8" /><rect x="636" y="74" width="32" height="22" rx="4" fill="#10b981" opacity="0.72" />
                    <rect x="684" y="116" width="32" height="58" rx="4" fill="#38bdf8" /><rect x="684" y="74" width="32" height="42" rx="4" fill="#10b981" opacity="0.72" />
                    <rect x="732" y="74" width="32" height="100" rx="4" fill="#38bdf8" />
                  </g>
                  <text x="630" y="194" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="15">2,042 → 2,992 train · 284 test untouched</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         6 (25s, Speaker 2): Black Box 3/7 — Classifier & Search Space Registry
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-classifiers',
        title: 'Black Box 3: Classifier & Search Registry',
        breadcrumb: '3 · Model Registry',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Slide 6 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Stage 3 — Classifier & Search Space Registry: a single clean registry factory defines all 7 classical ML families from Table 1 of Chow 2022.',
          '2. Inputs: an optional SVM toggle flag (since 68-class OvR-SVM takes ~23 minutes on CPU) plus a fixed random seed for reproducibility.',
          '3. Outputs: untrained model instances—Logistic Regression, LDA, KNN, Decision Tree, Random Forest, Naive Bayes, and optional OvR-SVM—paired with their exact paper hyperparameter grids.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 3 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Classifier &amp; Search Space Registry</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-amethyst" style="font-size:18px;">Step 3 / 7</span>
              <span class="pill pill-gold" style="font-size:18px;">7 Models · Table 1</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'SVM toggle flag + fixed random seed.',
              role: 'Registers 7 classical models and Table 1 grids.',
              outputs: 'Untrained classifiers paired with search grids.',
              accent: 'amethyst'
            })}
            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeClassifiers}</div>

              <div class="card card-compact" style="padding:14px 18px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- Source Factory Node -->
                  <rect x="12" y="54" width="150" height="96" rx="12" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="2" />
                  <text x="87" y="92" text-anchor="middle" fill="#e9d5ff" font-family="var(--font-mono)" font-size="16" font-weight="700">Registry</text>
                  <text x="87" y="116" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14">seed = 42</text>
                  <text x="87" y="136" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="14">Table 1 Grids</text>

                  <!-- Animated Fan-out Curves -->
                  <g fill="none" stroke-width="2.6" data-anim="draw-svg" data-delay="280">
                    <path d="M 162 82 C 188 82, 188 62, 214 62" stroke="#38bdf8" />
                    <path d="M 162 102 L 214 114" stroke="#f59e0b" />
                    <path d="M 162 122 C 188 122, 188 166, 214 166" stroke="#a855f7" stroke-dasharray="5 4" />
                  </g>

                  <!-- 7-Model Registry Frame -->
                  <rect x="214" y="10" width="414" height="186" rx="12" fill="#0d1424" stroke="rgba(168,85,247,0.4)" stroke-width="1.6" />
                  <text x="421" y="30" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="14.5" font-weight="700">7 CLASSICAL FAMILIES + GRIDS</text>

                  <!-- Row 1: LR, LDA, KNN -->
                  <rect x="226" y="42" width="122" height="42" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.5" />
                  <text x="287" y="68" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">LR</text>

                  <rect x="360" y="42" width="122" height="42" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.5" />
                  <text x="421" y="68" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">LDA</text>

                  <rect x="494" y="42" width="122" height="42" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.5" />
                  <text x="555" y="68" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">KNN</text>

                  <!-- Row 2: DT, Pulsing Gold RF, NB -->
                  <rect x="226" y="94" width="122" height="44" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.5" />
                  <text x="287" y="121" text-anchor="middle" fill="#e0f2fe" font-family="var(--font-mono)" font-size="16" font-weight="700">DT</text>

                  <rect x="360" y="94" width="122" height="44" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2.2" />
                  <circle cx="380" cy="116" r="6" fill="#f59e0b" data-anim="pulse-node" data-delay="420" />
                  <text x="428" y="122" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="17" font-weight="700">RF ★</text>

                  <rect x="494" y="94" width="122" height="44" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5" />
                  <text x="555" y="121" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="16" font-weight="700">NB</text>

                  <!-- Row 3: Optional OvR-SVM -->
                  <rect x="226" y="148" width="390" height="36" rx="8" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="1.6" stroke-dasharray="6 4" />
                  <text x="421" y="171" text-anchor="middle" fill="#e9d5ff" font-family="var(--font-mono)" font-size="15" font-weight="700">OvR-SVM · optional toggle (~23m CPU)</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         7 (30s, Speaker 2): Black Box 4/7 — 5-Fold CV Hyperparameter Tuning
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-gridsearch',
        title: 'Black Box 4: 5-Fold CV Hyperparameter Tuning',
        breadcrumb: '4 · GridSearchCV',
        speaker: 'speaker2',
        duration: 0.5,
        durationSec: 30,
        notes: [
          '<strong>[Act II · Slide 7 · 30s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Stage 4 — 5-Fold Cross-Validated Hyperparameter Tuning: each registered classifier is passed into GridSearchCV.',
          '2. Inside the black box, it tests every hyperparameter combination across 5 validation folds minimizing log-loss, then automatically retrains the winning configuration on the full balanced training set.',
          '3. Outputs: the optimal trained classifier, its best hyperparameter combination, and total training runtime.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 4 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">5-Fold Cross-Validated Tuning</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-amethyst" style="font-size:18px;">Step 4 / 7</span>
              <span class="pill pill-emerald" style="font-size:18px;">5-Fold · Log-Loss</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Balanced train features, labels, classifier, grid.',
              role: 'Tests all combos via 5-fold CV; retrains winner.',
              outputs: 'Optimal trained classifier, best params, train time.',
              accent: 'amethyst'
            })}
            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeGridSearch}</div>

              <div class="card card-compact" style="padding:14px 18px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- 5-Fold Rotating Matrix -->
                  <rect x="12" y="10" width="380" height="186" rx="12" fill="#0d1424" stroke="rgba(168,85,247,0.4)" stroke-width="1.6" />
                  <text x="202" y="32" text-anchor="middle" fill="#d8b4fe" font-family="var(--font-mono)" font-size="14.5" font-weight="700">5-FOLD CV (4 TRAIN / 1 VAL)</text>

                  <!-- Fold 1 -->
                  <text x="26" y="59" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14" font-weight="700">F1</text>
                  <rect x="60" y="44" width="58" height="19" rx="4" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.4" data-anim="pulse-node" data-delay="300" />
                  <rect x="124" y="44" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="188" y="44" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="252" y="44" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="316" y="44" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />

                  <!-- Fold 2 -->
                  <text x="26" y="85" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14" font-weight="700">F2</text>
                  <rect x="60" y="70" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="124" y="70" width="58" height="19" rx="4" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.4" />
                  <rect x="188" y="70" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="252" y="70" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="316" y="70" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />

                  <!-- Fold 3 -->
                  <text x="26" y="111" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14" font-weight="700">F3</text>
                  <rect x="60" y="96" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="124" y="96" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="188" y="96" width="58" height="19" rx="4" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.4" data-anim="pulse-node" data-delay="420" />
                  <rect x="252" y="96" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="316" y="96" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />

                  <!-- Fold 4 -->
                  <text x="26" y="137" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14" font-weight="700">F4</text>
                  <rect x="60" y="122" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="124" y="122" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="188" y="122" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="252" y="122" width="58" height="19" rx="4" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.4" />
                  <rect x="316" y="122" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />

                  <!-- Fold 5 -->
                  <text x="26" y="163" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14" font-weight="700">F5</text>
                  <rect x="60" y="148" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="124" y="148" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="188" y="148" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="252" y="148" width="58" height="19" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.2" />
                  <rect x="316" y="148" width="58" height="19" rx="4" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.4" data-anim="pulse-node" data-delay="540" />

                  <!-- Legend -->
                  <rect x="74" y="176" width="14" height="10" rx="2" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" />
                  <text x="94" y="186" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14">Train (80%)</text>
                  <rect x="220" y="176" width="14" height="10" rx="2" fill="#a855f7" />
                  <text x="240" y="186" fill="#e9d5ff" font-family="var(--font-mono)" font-size="14">Val (20%)</text>

                  <!-- Arrow to Winner -->
                  <path d="M 396 103 L 444 103" stroke="#10b981" stroke-width="3.2" fill="none" data-anim="draw-svg" data-delay="320" />
                  <polygon points="444,96 458,103 444,110" fill="#10b981" />

                  <!-- Winner Card -->
                  <rect x="464" y="28" width="164" height="150" rx="12" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2" />
                  <circle cx="546" cy="56" r="10" fill="#f59e0b" stroke="#fef3c7" stroke-width="2" data-anim="pulse-node" data-delay="480" />
                  <text x="546" y="92" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15.5" font-weight="700">Best Log-Loss</text>
                  <text x="546" y="116" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="22" font-weight="700">Winner</text>
                  <text x="546" y="144" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14">Refit 100% Train</text>
                  <text x="546" y="165" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="14">best_estimator_</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         8 (25s, Speaker 2): Black Box 5/7 — Test Set Inference
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-inference',
        title: 'Black Box 5: Test Set Inference',
        breadcrumb: '5 · Test Inference',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Slide 8 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Stage 5 — Test Set Inference: we lock the optimal trained classifier and evaluate it on the 284 unseen test gemstones.',
          '2. We generate both hard class predictions for Top-1 accuracy and full 68-class probability distributions for Top-5 ranking, while timing exact inference latency.',
          '3. Random Forest completes all 284 test predictions in just 46 milliseconds—orders of magnitude faster than human inspection.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 5 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Test Set Inference</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-sapphire" style="font-size:18px;">Step 5 / 7</span>
              <span class="pill pill-emerald" style="font-size:18px;">n = 284 Unseen</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'Optimal trained classifier + 284 unseen test features.',
              role: 'Predicts hard classes and 68-class probabilities.',
              outputs: 'Top classes, <code>284 × 68</code> probabilities, test time.',
              accent: 'sapphire'
            })}
            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeInference}</div>

              <div class="card card-compact" style="padding:14px 18px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- Unseen Test Matrix -->
                  <rect x="14" y="34" width="166" height="132" rx="12" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2" />
                  <text x="97" y="66" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="17" font-weight="700">X_test</text>
                  <text x="97" y="102" text-anchor="middle" fill="#f8fafc" font-family="var(--font-mono)" font-size="20" font-weight="700">284 × 522</text>
                  <text x="97" y="132" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14.5">Unseen Gems</text>
                  <text x="97" y="152" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="13.5">Zero SMOTE</text>

                  <!-- Animated Inference Arrow -->
                  <text x="225" y="84" text-anchor="middle" fill="#7dd3fc" font-family="var(--font-mono)" font-size="13.5" font-weight="700">predict()</text>
                  <path d="M 184 100 L 254 100" stroke="#38bdf8" stroke-width="3.2" fill="none" data-anim="draw-svg" data-delay="280" />
                  <polygon points="254,93 268,100 254,107" fill="#38bdf8" />

                  <!-- 284 x 68 Probability Bars Panel -->
                  <rect x="276" y="14" width="350" height="176" rx="12" fill="#0d1424" stroke="rgba(16,185,129,0.42)" stroke-width="1.8" />
                  <text x="294" y="38" fill="#6ee7b7" font-family="var(--font-mono)" font-size="15" font-weight="700">284 × 68 PROBS</text>

                  <!-- 0.046s Speed Badge -->
                  <rect x="524" y="20" width="88" height="26" rx="13" fill="#10b981" data-anim="pulse-node" data-delay="460" />
                  <text x="568" y="38" text-anchor="middle" fill="#03130e" font-family="var(--font-mono)" font-size="15" font-weight="700">0.046s</text>

                  <!-- Baseline -->
                  <line x1="296" y1="156" x2="606" y2="156" stroke="rgba(148,163,184,0.35)" stroke-width="1.5" />

                  <!-- Probability Bars -->
                  <rect x="306" y="138" width="24" height="18" rx="3" fill="rgba(56,189,248,0.45)" />
                  <rect x="338" y="124" width="24" height="32" rx="3" fill="rgba(56,189,248,0.55)" />
                  <rect x="370" y="142" width="24" height="14" rx="3" fill="rgba(56,189,248,0.45)" />
                  <rect x="402" y="64" width="28" height="92" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.6" />
                  <circle cx="416" cy="56" r="7" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.8" data-anim="pulse-node" data-delay="380" />
                  <text x="456" y="62" fill="#fcd34d" font-family="var(--font-mono)" font-size="14" font-weight="700">Top-1 Peak</text>
                  <rect x="438" y="112" width="24" height="44" rx="3" fill="rgba(56,189,248,0.65)" />
                  <rect x="470" y="132" width="24" height="24" rx="3" fill="rgba(56,189,248,0.5)" />
                  <rect x="502" y="144" width="24" height="12" rx="3" fill="rgba(56,189,248,0.4)" />
                  <rect x="534" y="128" width="24" height="28" rx="3" fill="rgba(56,189,248,0.5)" />
                  <rect x="566" y="140" width="24" height="16" rx="3" fill="rgba(56,189,248,0.4)" />

                  <text x="451" y="179" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14.5">68 Classes · argmax → y_pred</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         9 (25s, Speaker 2): Black Box 6/7 — Performance Metric Computation
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-metrics',
        title: 'Black Box 6: Performance Metric Computation',
        breadcrumb: '6 · Metrics',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Slide 9 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Stage 6 — Performance Metric Computation: converts raw predictions and probabilities into two benchmark metrics matching Chow 2022.',
          '2. Top-1 Accuracy measures exact first-guess correctness; Top-5 Accuracy checks whether the true mineral appears in the model\'s top 5 ranked candidates—critical for assisting jewelers with lookalike stones.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 6 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Performance Metric Computation</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-gold" style="font-size:18px;">Step 6 / 7</span>
              <span class="pill pill-emerald" style="font-size:18px;">Top-1 &amp; Top-5</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'True labels, hard predictions, 68-class probabilities.',
              role: 'Measures first-guess accuracy and Top-5 accuracy.',
              outputs: 'Top-1 accuracy (%) and Top-5 accuracy (%).',
              accent: 'gold'
            })}
            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeMetrics}</div>

              <div class="card card-compact" style="padding:14px 18px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- Ranked Candidate Probability Window -->
                  <rect x="12" y="12" width="346" height="182" rx="12" fill="#0d1424" stroke="rgba(245,158,11,0.4)" stroke-width="1.6" />
                  <text x="28" y="34" fill="#fcd34d" font-family="var(--font-mono)" font-size="14.5" font-weight="700">RANKED PROBABILITY WINDOW</text>

                  <!-- Top-5 Highlight Frame -->
                  <rect x="22" y="42" width="326" height="122" rx="8" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4" />

                  <!-- Ranked Bars #1..#6 -->
                  <text x="34" y="62" fill="#fcd34d" font-family="var(--font-mono)" font-size="14.5" font-weight="700">#1</text>
                  <rect x="66" y="48" width="230" height="18" rx="4" fill="#f59e0b" />
                  <circle cx="306" cy="57" r="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" data-anim="pulse-node" data-delay="340" />

                  <text x="34" y="86" fill="#6ee7b7" font-family="var(--font-mono)" font-size="14.5" font-weight="700">#2</text>
                  <rect x="66" y="72" width="148" height="18" rx="4" fill="#10b981" opacity="0.9" />

                  <text x="34" y="110" fill="#6ee7b7" font-family="var(--font-mono)" font-size="14.5" font-weight="700">#3</text>
                  <rect x="66" y="96" width="96" height="18" rx="4" fill="#10b981" opacity="0.78" />

                  <text x="34" y="134" fill="#6ee7b7" font-family="var(--font-mono)" font-size="14.5" font-weight="700">#4</text>
                  <rect x="66" y="120" width="64" height="18" rx="4" fill="#10b981" opacity="0.68" />

                  <text x="34" y="158" fill="#6ee7b7" font-family="var(--font-mono)" font-size="14.5" font-weight="700">#5</text>
                  <rect x="66" y="144" width="44" height="18" rx="4" fill="#10b981" opacity="0.58" />

                  <text x="34" y="184" fill="#64748b" font-family="var(--font-mono)" font-size="14">#6..</text>
                  <rect x="66" y="170" width="24" height="16" rx="4" fill="#334155" />

                  <!-- Animated Connector Arrows -->
                  <path d="M 358 57 L 422 57" stroke="#f59e0b" stroke-width="3" fill="none" data-anim="draw-svg" data-delay="280" />
                  <polygon points="422,50 434,57 422,64" fill="#f59e0b" />

                  <path d="M 358 128 C 390 128, 390 148, 422 148" stroke="#10b981" stroke-width="3" fill="none" data-anim="draw-svg" data-delay="380" />
                  <polygon points="422,141 434,148 422,155" fill="#10b981" />

                  <!-- Top-1 Score Card -->
                  <rect x="440" y="14" width="188" height="82" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2" />
                  <text x="534" y="40" text-anchor="middle" fill="#fcd34d" font-family="var(--font-mono)" font-size="14.5" font-weight="700">TOP-1 EXACT</text>
                  <text x="534" y="78" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="30" font-weight="700">67.61%</text>

                  <!-- Top-5 Score Card -->
                  <rect x="440" y="108" width="188" height="86" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2.2" />
                  <circle cx="460" cy="130" r="5.5" fill="#10b981" data-anim="pulse-node" data-delay="480" />
                  <text x="540" y="135" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-mono)" font-size="14.5" font-weight="700">TOP-5 WINDOW</text>
                  <text x="534" y="176" text-anchor="middle" fill="#6ee7b7" font-family="var(--font-display)" font-size="30" font-weight="700">95.07%</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         10 (25s, Speaker 2): Black Box 7/7 — Confusion Matrix & Error Pairs
         -------------------------------------------------------------------- */
      {
        id: 'act2-bb-confusion',
        title: 'Black Box 7: Confusion Matrix & Error Analysis',
        breadcrumb: '7 · Error Analysis',
        speaker: 'speaker2',
        duration: 0.4,
        durationSec: 25,
        notes: [
          '<strong>[Act II · Slide 10 · 25s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Stage 7 — Confusion Matrix & Error Pair Analysis: accuracy alone hides WHERE the classifier fails.',
          '2. This final black box takes true labels, best-model predictions, and the 68 class names to build a 68×68 confusion grid and rank the Top-10 most frequently misclassified gemstone pairs.',
          '3. Next, let\'s inspect the actual benchmark scores and confusion matrix produced by these 7 stages.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical ML Pipeline · Black Box 7 of 7</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Confusion Matrix &amp; Error Pair Analysis</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-ruby" style="font-size:18px;">Step 7 / 7</span>
              <span class="pill pill-amethyst" style="font-size:18px;">68×68 Diagnostics</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px; justify-content:center;">
            ${renderBlackBoxFlow({
              inputs: 'True labels, best predictions, 68 class names.',
              role: 'Builds 68×68 grid and ranks Top-10 errors.',
              outputs: '<code>68 × 68</code> confusion matrix + Top-10 error pairs.',
              accent: 'ruby'
            })}
            <div class="split-55-45" style="gap:20px; align-items:center;" data-anim="fade-up" data-delay="300">
              <div>${bbCodeConfusion}</div>

              <div class="card card-compact" style="padding:14px 18px; background:#060911;">
                <svg viewBox="0 0 640 205" width="100%" height="190" style="display:block;">
                  <!-- 68x68 Mini Confusion Matrix Grid -->
                  <rect x="14" y="12" width="214" height="182" rx="12" fill="#0d1424" stroke="rgba(244,63,94,0.42)" stroke-width="1.6" />
                  <text x="121" y="34" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="14.5" font-weight="700">68 × 68 MATRIX</text>

                  <!-- 7x7 Grid Background Frame -->
                  <rect x="44" y="44" width="154" height="126" rx="6" fill="#09101f" stroke="rgba(148,163,184,0.22)" />
                  <!-- Subtle grid lines -->
                  <g stroke="rgba(148,163,184,0.12)" stroke-width="1">
                    <line x1="66" y1="44" x2="66" y2="170" /><line x1="88" y1="44" x2="88" y2="170" />
                    <line x1="110" y1="44" x2="110" y2="170" /><line x1="132" y1="44" x2="132" y2="170" />
                    <line x1="154" y1="44" x2="154" y2="170" /><line x1="176" y1="44" x2="176" y2="170" />
                    <line x1="44" y1="62" x2="198" y2="62" /><line x1="44" y1="80" x2="198" y2="80" />
                    <line x1="44" y1="98" x2="198" y2="98" /><line x1="44" y1="116" x2="198" y2="116" />
                    <line x1="44" y1="134" x2="198" y2="134" /><line x1="44" y1="152" x2="198" y2="152" />
                  </g>

                  <!-- Bright Emerald Diagonal (Correct Hits) -->
                  <g fill="#10b981">
                    <rect x="46" y="46" width="18" height="14" rx="2" />
                    <rect x="68" y="64" width="18" height="14" rx="2" />
                    <rect x="90" y="82" width="18" height="14" rx="2" />
                    <rect x="112" y="100" width="18" height="14" rx="2" />
                    <rect x="134" y="118" width="18" height="14" rx="2" />
                    <rect x="156" y="136" width="18" height="14" rx="2" />
                    <rect x="178" y="154" width="18" height="14" rx="2" />
                  </g>

                  <!-- Pulsing Ruby Off-Diagonal Lookalike Cells -->
                  <rect x="134" y="64" width="18" height="14" rx="2" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.2" data-anim="pulse-node" data-delay="320" />
                  <rect x="178" y="100" width="18" height="14" rx="2" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.2" data-anim="pulse-node" data-delay="440" />
                  <rect x="68" y="136" width="18" height="14" rx="2" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.2" data-anim="pulse-node" data-delay="560" />

                  <text x="121" y="186" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14">Diag: Hit · Ruby: Twins</text>

                  <!-- Animated Extraction Arrow -->
                  <text x="275" y="88" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="14" font-weight="700">off_diag</text>
                  <path d="M 232 103 L 306 103" stroke="#f43f5e" stroke-width="3.2" fill="none" data-anim="draw-svg" data-delay="300" />
                  <polygon points="306,96 320,103 306,110" fill="#f43f5e" />

                  <!-- Top-10 Pairs Output Card -->
                  <rect x="328" y="14" width="298" height="178" rx="12" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" stroke-width="2" />
                  <text x="477" y="40" text-anchor="middle" fill="#fda4af" font-family="var(--font-mono)" font-size="16" font-weight="700">TOP-10 PAIRS</text>

                  <rect x="346" y="54" width="262" height="30" rx="6" fill="#0d1424" stroke="rgba(244,63,94,0.4)" />
                  <text x="360" y="74" fill="#ffe4e6" font-family="var(--font-mono)" font-size="14.5" font-weight="700">1. Ruby ↔ Garnet</text>

                  <rect x="346" y="92" width="262" height="30" rx="6" fill="#0d1424" stroke="rgba(244,63,94,0.35)" />
                  <text x="360" y="112" fill="#ffe4e6" font-family="var(--font-mono)" font-size="14.5" font-weight="700">2. Emerald ↔ Peridot</text>

                  <rect x="346" y="130" width="262" height="30" rx="6" fill="#0d1424" stroke="rgba(244,63,94,0.3)" />
                  <text x="360" y="150" fill="#ffe4e6" font-family="var(--font-mono)" font-size="14.5" font-weight="700">3. Sapphire ↔ Tanzanite</text>

                  <text x="477" y="180" text-anchor="middle" fill="#cbd5e1" font-family="var(--font-mono)" font-size="14">Ranks color-identical lookalikes</text>
                </svg>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         11 (45s, Speaker 2): Classical ML Benchmark — Paper vs Our Impl
         -------------------------------------------------------------------- */
      {
        id: 'act2-classical-ml',
        title: 'Classical ML Benchmark',
        breadcrumb: 'Classical ML',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes: [
          '<strong>[Act II · Slide 11 · 45s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Here are the executed results across all 6 classical ML families using exact Table 1 5-fold GridSearchCV (scoring=neg_log_loss) on the winning 522-d RGB 8-bin + LBP(8,1) descriptor (and 3-d CIELAB K-Means for Decision Tree).',
          '2. Random Forest reaches 66.90% (L1) and 67.61% (L2, Seed 1) vs Paper\'s 69.4%—and BEATS the paper on Top-5 Accuracy (95.07% L1 / 94.72% L2 vs 94.4%)!',
          '3. Naive Bayes hits 63.73%, outperforming the paper\'s 62.7% best (+1.0 pp). KNN matches the paper\'s same-feature score identically at 51.76% (0.00 pp delta!).',
          '4. Key takeaway: Random Forest is ultra-fast (0.046s inference) but classical color+LBP features hit a hard ceiling near 70%.'
        ].join('\n'),
        charts: [
          {
            selector: '#chart-act2-ml-grouped',
            config: {
              type: 'groupedBar',
              width: 1120,
              height: 480,
              max: 80,
              ticks: 4,
              unit: '%',
              decimals: 1,
              categories: ['RF (L2)', 'Naive Bayes', 'Log. Reg.', 'LDA', 'KNN', 'DT (LAB)'],
              series: [
                { name: 'Chow 2022 Paper (Best)', color: 'slate', values: [69.4, 62.7, 68.7, 59.9, 54.6, 46.5] },
                { name: 'Our Paper-Impl Run', color: 'amethyst', values: [67.6, 63.7, 62.0, 56.7, 51.8, 42.6] }
              ]
            }
          }
        ],
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Classical Machine Learning · 5-Fold GridSearchCV</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Classical ML: Paper vs. Our Run</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-amethyst" style="font-size:18px;">n = 284 Test Gems</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px;">
            <div class="split-60-40 flex-1" style="grid-template-columns: 68% 32%;">
              <!-- Left: Spacious Grouped Bar Chart -->
              <div class="card chart-card card-accent-amethyst" data-anim="fade-up" data-delay="160" style="padding:22px 26px; display:flex; flex-direction:column; gap:10px; min-height:0;">
                <div style="font-size:24px; font-weight:600; color:var(--text-primary);">Test Top-1 Accuracy Across 6 Classifiers</div>
                <div id="chart-act2-ml-grouped" class="chart-mount flex-1"></div>
              </div>

              <!-- Right: 3 Clean KPI Highlights -->
              <div class="stack-sm h-full" data-anim="stagger" data-delay="260" data-stagger="80" style="justify-content:space-between;">
                <div class="kpi-card card-accent-emerald" style="padding:22px 24px; flex:1;">
                  <div class="kpi-sub text-emerald" style="font-size:18px; font-weight:700;">RANDOM FOREST TOP-5</div>
                  <div class="kpi-value kpi-value-sm gradient-emerald">95.07%</div>
                  <div class="kpi-label" style="font-size:22px;">Beats paper (94.4%) in <code>0.046s</code></div>
                </div>

                <div class="kpi-card card-accent-gold" style="padding:22px 24px; flex:1;">
                  <div class="kpi-sub text-gold" style="font-size:18px; font-weight:700;">NAIVE BAYES GAIN</div>
                  <div class="kpi-value kpi-value-sm text-gold">63.73%</div>
                  <div class="kpi-label" style="font-size:22px;">+1.0 pp above paper best</div>
                </div>

                <div class="kpi-card card-accent-sapphire" style="padding:22px 24px; flex:1;">
                  <div class="kpi-sub text-sapphire" style="font-size:18px; font-weight:700;">EXACT KNN PARITY</div>
                  <div class="kpi-value kpi-value-sm text-sapphire">51.76%</div>
                  <div class="kpi-label" style="font-size:22px;">0.00 pp same-feature delta</div>
                </div>
              </div>
            </div>

            <div class="callout-banner callout-amethyst" data-anim="reveal-wipe" data-delay="420">
              <div class="callout-text">
                <strong>Takeaway:</strong> <span>Random Forest leads at <strong>67.61%</strong>, but handcrafted features stall near 70%.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         12 (45s, Speaker 2): Experts vs. Algorithms & Frozen ResNet Baseline
         -------------------------------------------------------------------- */
      {
        id: 'act2-experts-dl',
        title: 'Experts vs. Algorithms & Frozen ResNet',
        breadcrumb: 'Experts & Frozen DL',
        speaker: 'speaker2',
        duration: 0.75,
        durationSec: 45,
        notes: [
          '<strong>[Act II · Slide 12 · 45s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. How do automated classifiers compare against certified GIA/FGA human gemmologists on the exact same 284 test images?',
          '2. The best human expert (Expert #1) scored 66.9%—and needed 175 minutes (nearly 3 hours!). Experts #2 and #3 scored 46.8% (97 min) and 42.6% (42 min). Random Forest matches or beats Expert #1 in 0.017–0.046 seconds (~630,000× faster!).',
          '3. Surprise finding in our Deep Learning reproduction (purple bars): Paper Frozen ResNet-50 stalled at 63.4% and ResNet-18 at 62.0% because Chow 2022 trained on masked black-background images with plain shuffling. Training frozen ResNet-50 on raw unmasked images with WeightedRandomSampler and 100% of train_selected (T4 GPU, 173.7s) jumped +7.75 pp to 71.13% (ResNet-18 jumped +7.40 pp to 69.37%)!',
          '<strong>Anticipated Dr. Atef Q&amp;A:</strong> <em>"Wait—why did unmasked images beat masked images for frozen ResNet?"</em> — Two reasons: (1) ImageNet-pretrained filters react strongly to harsh artificial black mask contours and specular notches; (2) WeightedRandomSampler equalized all 68 classes during SGD instead of letting 44-image classes dominate 23-image classes.'
        ].join('\n'),
        charts: [
          {
            selector: '#chart-act2-experts-dl',
            config: {
              type: 'horizontalBar',
              width: 1080,
              rowHeight: 54,
              labelWidth: 290,
              valueWidth: 92,
              max: 85,
              ticks: 4,
              unit: '%',
              decimals: 1,
              referenceLines: [{ value: 66.9, label: 'Best Human Expert (66.9%)', color: 'gold' }],
              data: [
                { label: 'Our Frozen ResNet-50', sublabel: 'Raw + WRS · 1.05s · Top-5 91.6%', value: 71.1, color: 'amethyst', highlight: true },
                { label: 'Paper Random Forest', sublabel: 'Leaked Oracle · 0.017s · Top-5 94.4%', value: 69.4, color: 'sapphire' },
                { label: 'Our Frozen ResNet-18', sublabel: 'Raw + WRS · 0.79s · Top-5 93.3%', value: 69.4, color: 'amethyst' },
                { label: 'Our Reproduced RF (L2)', sublabel: 'Seed 1 · 0.046s · Top-5 94.7%', value: 67.6, color: 'emerald' },
                { label: 'Human Expert #1 (GIA)', sublabel: '175 min manual inspection', value: 66.9, color: 'gold' },
                { label: 'Paper Frozen ResNet-50', sublabel: 'Masked · skorch · 4.52s', value: 63.4, color: 'slate' },
                { label: 'Paper Frozen ResNet-18', sublabel: 'Masked · skorch · Top-5 89.4%', value: 62.0, color: 'slate' },
                { label: 'Human Experts #2 & #3', sublabel: '46.8% (97m) · #3: 42.6% (42m)', value: 46.8, color: 'ruby' }
              ]
            }
          }
        ],
        html: `
          <div class="slide-header" style="margin-bottom:20px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Human Benchmarks &amp; Deep Learning Baseline</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Algorithms vs. GIA Experts &amp; Frozen DL</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-amethyst" style="font-size:18px;">ResNet-50: 71.13%</span>
              <span class="pill pill-gold" style="font-size:18px;">Expert #1: 66.9%</span>
            </div>
          </div>

          <div class="slide-body" style="gap:18px;">
            <div class="split-60-40 flex-1" style="grid-template-columns: 67% 33%;">
              <!-- Left: Horizontal Benchmark Chart -->
              <div class="card chart-card card-accent-amethyst" data-anim="fade-up" data-delay="160" style="padding:20px 24px; display:flex; flex-direction:column; gap:8px; min-height:0;">
                <div style="font-size:22px; font-weight:600; color:var(--text-primary);">Top-1 Test Accuracy: Paper vs. Baseline vs. Experts</div>
                <div id="chart-act2-experts-dl" class="chart-mount flex-1"></div>
              </div>

              <!-- Right: 2 Big Insight Cards -->
              <div class="stack-md h-full" data-anim="stagger" data-delay="260" data-stagger="90" style="justify-content:center;">
                <div class="kpi-card card-accent-amethyst" style="padding:26px 28px; flex:1;">
                  <div class="kpi-sub text-amethyst" style="font-size:18px; font-weight:700;">FROZEN RESNET GAIN</div>
                  <div class="kpi-value kpi-value-sm gradient-amethyst">+7.8 pp</div>
                  <p class="body-text" style="font-size:28px;">Raw RGB + <code>WeightedRandomSampler</code> beat masked <code>skorch</code>.</p>
                </div>

                <div class="kpi-card card-accent-gold" style="padding:26px 28px; flex:1;">
                  <div class="kpi-sub text-gold" style="font-size:18px; font-weight:700;">SPEED VS. EXPERTS</div>
                  <div class="kpi-value kpi-value-sm text-gold">1.05s</div>
                  <p class="body-text" style="font-size:28px;">Beats GIA Expert #1 (<code>175 min</code>) by <strong>+4.2 pp</strong>.</p>
                </div>
              </div>
            </div>

            <div class="callout-banner callout-gold" data-anim="reveal-wipe" data-delay="420">
              <div class="callout-text">
                <strong>Ceiling:</strong> <span>Frozen ImageNet filters beat experts, yet still cap accuracy at <strong>71.13%</strong>.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         13 (35s, Speaker 2): Error Analysis — 68x68 Confusion Matrix & Twins
         -------------------------------------------------------------------- */
      {
        id: 'act2-confusion-twins',
        title: 'Error Analysis: Lookalike Color Twins',
        breadcrumb: 'Color Twins',
        speaker: 'speaker2',
        duration: 0.6,
        durationSec: 35,
        notes: [
          '<strong>[Act II · Slide 13 · 35s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Inspecting our 68×68 Confusion Matrix for Random Forest (66.90% on 284 test images) reveals a strong blue diagonal—confirming solid overall recognition.',
          '2. However, almost every top off-diagonal error is a same-hue color twin: Citrine confused with Beryl Golden (3×), Sapphire Purple confused with Amethyst/Iolite (2×), and Rhodolite confused with Kunzite/Bixbite (2×).',
          '3. This explains why static color histograms hit a ~70% ceiling: when two minerals share identical yellow, violet, or rose-pink RGB bins, only fine-grained crystal geometry and luster can separate them.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:22px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II · Error Analysis · 68-Class Diagnostics</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Why Classical ML Stalls: Color Twins</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-ruby" style="font-size:18px;">RF 66.90% · n = 284</span>
            </div>
          </div>

          <div class="slide-body" style="gap:20px;">
            <div class="split-55-45 flex-1">
              <!-- Left: Large Confusion Matrix -->
              <div class="media-frame h-full" data-anim="scale-in" data-delay="180">
                <div class="media-frame-viewport is-light-plot" style="padding:10px;">
                  <img src="assets/notebook_paper/fig_01_confusion_matrix_rf_66_90.png" alt="68x68 Confusion Matrix for Reproduced Random Forest (66.90%)" />
                </div>
                <div class="media-frame-caption" style="padding:12px 18px; font-size:19px;">
                  <strong>68×68 Confusion Matrix:</strong><span>Reproduced Random Forest (n = 284)</span>
                </div>
              </div>

              <!-- Right: Top 3 Lookalike Twin Confusions -->
              <div class="stack-md h-full" data-anim="stagger" data-delay="240" data-stagger="90" style="justify-content:center;">
                <div class="card card-accent-ruby" style="padding:24px 28px;">
                  <div class="row-between" style="margin-bottom:8px;">
                    <span class="text-ruby" style="font-family:var(--font-mono); font-size:18px; font-weight:700;">TOP CONFUSION #1</span>
                    <span class="pill pill-ruby" style="font-size:18px;">3× Errors</span>
                  </div>
                  <div style="font-size:28px; font-weight:700; color:var(--text-primary);">Citrine → Beryl Golden</div>
                </div>

                <div class="card card-accent-amethyst" style="padding:24px 28px;">
                  <div class="row-between" style="margin-bottom:8px;">
                    <span class="text-amethyst" style="font-family:var(--font-mono); font-size:18px; font-weight:700;">TOP CONFUSION #2</span>
                    <span class="pill pill-amethyst" style="font-size:18px;">2× Errors</span>
                  </div>
                  <div style="font-size:28px; font-weight:700; color:var(--text-primary);">Sapphire Purple → Amethyst / Iolite</div>
                </div>

                <div class="card card-accent-gold" style="padding:24px 28px;">
                  <div class="row-between" style="margin-bottom:8px;">
                    <span class="text-gold" style="font-family:var(--font-mono); font-size:18px; font-weight:700;">TOP CONFUSION #3</span>
                    <span class="pill pill-gold" style="font-size:18px;">2× Errors</span>
                  </div>
                  <div style="font-size:28px; font-weight:700; color:var(--text-primary);">Rhodolite → Kunzite / Bixbite</div>
                </div>
              </div>
            </div>

            <div class="callout-banner callout-ruby" data-anim="reveal-wipe" data-delay="420">
              <div class="callout-text">
                <strong>Diagnosis:</strong> <span>Static color histograms blur same-hue mineral pairs with different crystal structures.</span>
              </div>
            </div>
          </div>
        `
      },

      /* --------------------------------------------------------------------
         14 (60s, Speaker 2): The Two Critical Flaws We Uncovered (Bridge)
         -------------------------------------------------------------------- */
      {
        id: 'act2-two-flaws',
        title: 'Two Critical Flaws We Uncovered',
        breadcrumb: 'Two Critical Flaws',
        speaker: 'speaker2',
        duration: 1.0,
        durationSec: 60,
        notes: [
          '<strong>[Act II · Slide 14 · 60s · Speaker 2 (Mina Shohdy ElHanash)] Talking Points:</strong>',
          '1. Reproducing the paper from scratch wasn\'t just verification—it exposed two fundamental engineering flaws that motivate our entire contribution in Act III.',
          '2. Flaw #1 (Image Processing — Test-Time Label Leakage): Look at the actual routing line in Chow 2022: `if class_name in INTENSITY_CLASSES`. To segment an unseen test gemstone, the paper peeks at its ground-truth label! In real deployment—when a jeweler photographs an unknown stone—you don\'t have `class_name`, so the pipeline literally cannot choose a branch.',
          '3. Flaw #2 (Deep Learning — Frozen Backbone + Wasted Pixels): Keeping all convolutional layers frozen forces ResNet-50 to describe crystal facets, inclusions, and luster using ImageNet dog/car filters, while uncropped masks waste 40–70% of the 224×224 canvas on dead black margins.',
          '4. Dramatic bridge handing back to Speaker 1 (Sherif): "Fixing both flaws simultaneously—zero test-time leakage in Image Processing plus domain-adapted Deep Learning—is our Two-Pillar Contribution. Sherif, show us how we broke the oracle!"',
          '<strong>Anticipated Dr. Atef Q&amp;A:</strong> <em>"Did Chow 2022 acknowledge the label-dependent routing?"</em> — They chose Grayscale vs Saturation visually per class across the dataset, leaving an open deployment gap for unseen single images; our blind dual-pipeline solves this cleanly without ever touching labels.'
        ].join('\n'),
        html: `
          <div class="slide-header" style="margin-bottom:24px;">
            <div class="slide-header-main">
              <div class="eyebrow" data-anim="fade-right" data-delay="60">Act II → Act III · Diagnostic Bridge</div>
              <h2 class="slide-title" data-anim="fade-up" data-delay="120">Two Critical Flaws We Uncovered</h2>
            </div>
            <div class="slide-header-aside" data-anim="fade-left" data-delay="160">
              <span class="pill pill-ruby" style="font-size:18px;">2 Structural Flaws</span>
            </div>
          </div>

          <div class="slide-body" style="gap:22px;">
            <div class="grid-2 flex-1" style="gap:28px;">
              <!-- Flaw #1: IP Test-Time Label Leakage -->
              <div class="card card-accent-ruby" data-anim="fade-right" data-delay="180" style="padding:28px 32px; display:flex; flex-direction:column; justify-content:space-between; gap:20px; background:linear-gradient(165deg, rgba(244,63,94,0.10) 0%, rgba(12,18,32,0.96) 55%);">
                <div class="stack-md">
                  <div class="row-between">
                    <span class="pill pill-ruby" style="font-size:18px;">FLAW #1 · IMAGE PROCESSING</span>
                    <span class="text-ruby" style="font-family:var(--font-mono); font-size:18px; font-weight:700;">LEAKAGE</span>
                  </div>
                  <h3 style="font-family:var(--font-display); font-size:34px; font-weight:700; color:var(--text-primary); line-height:1.15;">
                    Test-Time Label Routing
                  </h3>

                  <div style="background:#060911; border:1px solid var(--ruby-border); border-left:4px solid var(--ruby); border-radius:10px; padding:16px 20px; font-family:var(--font-mono); font-size:19px; line-height:1.45; color:#fecdd3;">
                    method = <span style="color:#34d399;">"intensity"</span> <span style="color:#f43f5e; font-weight:700;">if class_name in INTENSITY_16</span> else <span style="color:#38bdf8;">"saturation"</span>
                  </div>

                  <ul class="bullet-list compact" style="gap:14px;">
                    <li><strong>Oracle Peeking:</strong> Reads ground-truth class before segmenting.</li>
                    <li><strong>Deployment Blocker:</strong> Fails on unknown stones without labels.</li>
                  </ul>
                </div>

                <div class="row-between" style="border-top:1px solid rgba(244,63,94,0.22); padding-top:16px;">
                  <span style="font-family:var(--font-mono); font-size:18px; color:var(--text-muted);">PILLAR 1 FIX</span>
                  <span class="pill pill-emerald" style="font-size:18px;">Blind Dual-Pipeline</span>
                </div>
              </div>

              <!-- Flaw #2: DL Frozen Backbone + Wasted Pixels -->
              <div class="card card-accent-amethyst" data-anim="fade-left" data-delay="240" style="padding:28px 32px; display:flex; flex-direction:column; justify-content:space-between; gap:20px; background:linear-gradient(165deg, rgba(168,85,247,0.11) 0%, rgba(12,18,32,0.96) 55%);">
                <div class="stack-md">
                  <div class="row-between">
                    <span class="pill pill-amethyst" style="font-size:18px;">FLAW #2 · DEEP LEARNING</span>
                    <span class="text-amethyst" style="font-family:var(--font-mono); font-size:18px; font-weight:700;">63.4% CAP</span>
                  </div>
                  <h3 style="font-family:var(--font-display); font-size:34px; font-weight:700; color:var(--text-primary); line-height:1.15;">
                    Frozen Conv + Dead Margins
                  </h3>

                  <div style="background:#060911; border:1px solid var(--amethyst-border); border-left:4px solid var(--amethyst); border-radius:10px; padding:16px 20px; font-family:var(--font-mono); font-size:19px; line-height:1.45; color:#e9d5ff;">
                    <span style="color:#c084fc;">for</span> p <span style="color:#c084fc;">in</span> model.parameters(): p.<span style="color:#f43f5e; font-weight:700;">requires_grad = False</span>
                  </div>

                  <ul class="bullet-list compact" style="gap:14px;">
                    <li><strong>Domain Mismatch:</strong> Frozen filters miss crystal facets and luster.</li>
                    <li><strong>Wasted Canvas:</strong> Black margins eat 40–70% of resolution.</li>
                  </ul>
                </div>

                <div class="row-between" style="border-top:1px solid rgba(168,85,247,0.22); padding-top:16px;">
                  <span style="font-family:var(--font-mono); font-size:18px; color:var(--text-muted);">PILLAR 2 FIX</span>
                  <span class="pill pill-amethyst" style="font-size:18px;">Tight Crop + Unfreezing</span>
                </div>
              </div>
            </div>

            <!-- Handoff Banner back to Speaker 1 for Act III -->
            <div class="callout-banner" data-anim="reveal-wipe" data-delay="420">
              <div class="callout-text">
                <strong>Next → Act III (Sherif):</strong> <span>Label-free segmentation + selective unfreezing unlock <strong>79.93%</strong> accuracy.</span>
              </div>
              <span class="pill pill-emerald" style="flex-shrink:0; font-size:18px;">Act III · Contribution</span>
            </div>
          </div>
        `
      }
    ]
  });
})();
