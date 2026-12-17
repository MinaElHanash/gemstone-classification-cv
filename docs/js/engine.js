/* ==========================================================================
   GEMSTONE PRESENTATION — Core Presentation Engine & Interactive Widgets
   Strict 1920x1080 Stage · HUD · Overview · Presenter Timer · Widgets · Print
   ========================================================================== */

(function (global) {
  'use strict';

  const GemDeck = (global.GemDeck = global.GemDeck || {});

  const actsRegistry = [];
  let slides = [];
  let slideEls = [];
  let currentIndex = -1;
  let overviewBuilt = false;

  // 25:00 Pacing Timer State
  const TOTAL_TARGET_SEC = 25 * 60;
  let timerRunning = false;
  let timerElapsedSec = 0;
  let timerInterval = null;

  const SPEAKER_META = {
    speaker1: { label: 'Speaker 1 · Image Processing' },
    speaker2: { label: 'Speaker 2 · ML & Deep Learning' },
    both:     { label: 'Team · Joint Presentation' },
    none:     { label: '' }
  };

  /* ========================================================================
     Public Registration API for Modular slides/act*.js Files
     ======================================================================== */
  function registerAct(actDef) {
    if (!actDef || !Array.isArray(actDef.slides)) return;
    actsRegistry.push(actDef);
  }

  /* ========================================================================
     Widget Helper: Syntax-Highlighted Code Spotlight (GemDeck.Code.html)
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightPythonLine(rawLine) {
    // Tokenize safely in one pass: comments, strings, numbers, keywords, defs/classes
    const escaped = escapeHtml(rawLine);
    const tokenRegex = /(#.*$)|(&#39;[^&#]*&#39;|'[^']*'|"[^"]*")|\b(def|class|return|if|elif|else|for|in|while|import|from|as|with|try|except|and|or|not|True|False|None|lambda|pass|break|continue)\b|\b([0-9]+(?:\.[0-9]+)?(?:e-?[0-9]+)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()/gm;

    return escaped.replace(tokenRegex, function (match, comment, str, kw, num, fn) {
      if (comment) return `<span class="tok-cm">${comment}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      if (fn) return `<span class="tok-fn">${fn}</span>`;
      return match;
    });
  }

  function renderCodeSpotlightHtml(opts) {
    const title = opts.title || 'pipeline.py';
    const lang = opts.lang || 'Python';
    const lines = String(opts.code || '').replace(/^\n+|\n+$/g, '').split('\n');
    const hlSet = new Set(opts.highlightLines || []);
    const hlClass =
      opts.highlightColor === 'emerald'
        ? 'is-highlight-emerald'
        : opts.highlightColor === 'amethyst'
          ? 'is-highlight-amethyst'
          : 'is-highlight';
    const dimOthers = opts.dimOthers !== false && hlSet.size > 0;
    const annotations = opts.annotations || {};
    const startLine = opts.startLine || 1;

    const linesHtml = lines
      .map((line, i) => {
        const lineNum = startLine + i;
        const isHl = hlSet.has(lineNum);
        const cls = isHl ? hlClass : dimOthers ? 'is-dim' : '';
        const note = annotations[lineNum]
          ? `<span class="code-note">${escapeHtml(annotations[lineNum])}</span>`
          : '';
        return (
          `<div class="code-line ${cls}">` +
          `<span class="code-ln">${lineNum}</span>` +
          `<span class="code-text">${highlightPythonLine(line)}</span>` +
          `${note}` +
          `</div>`
        );
      })
      .join('');

    return (
      `<div class="code-card" ${opts.anim ? `data-anim="${opts.anim}"` : ''}>` +
      `  <div class="code-card-header">` +
      `    <div class="row-center" style="gap:0;">` +
      `      <div class="code-card-dots"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span></div>` +
      `      <span class="code-card-title">${escapeHtml(title)}</span>` +
      `    </div>` +
      `    <span class="code-card-lang">${escapeHtml(lang)}</span>` +
      `  </div>` +
      `  <div class="code-card-body">${linesHtml}</div>` +
      `</div>`
    );
  }

  GemDeck.Code = {
    html: renderCodeSpotlightHtml
  };

  /* ========================================================================
     Widget Helper: Animated SVG Pipeline Flowchart (GemDeck.Pipeline.html)
     ======================================================================== */
  const ACCENT_HEX = {
    emerald:  { stroke: '#10b981', fill: 'rgba(16,185,129,0.12)', text: '#6ee7b7' },
    sapphire: { stroke: '#38bdf8', fill: 'rgba(56,189,248,0.12)', text: '#7dd3fc' },
    amethyst: { stroke: '#a855f7', fill: 'rgba(168,85,247,0.13)', text: '#d8b4fe' },
    gold:     { stroke: '#f59e0b', fill: 'rgba(245,158,11,0.13)', text: '#fcd34d' },
    ruby:     { stroke: '#f43f5e', fill: 'rgba(244,63,94,0.13)', text: '#fda4af' },
    slate:    { stroke: 'rgba(148,163,184,0.38)', fill: 'rgba(15,23,42,0.9)', text: '#cbd5e1' }
  };

  function renderPipelineHtml(opts) {
    const w = opts.width || 1100;
    const h = opts.height || 320;
    const nodes = opts.nodes || [];
    const edges = opts.edges || [];
    const markerId = 'pipe-arrow-' + Math.random().toString(36).slice(2, 7);

    const edgesSvg = edges
      .map((e, idx) => {
        const c = (ACCENT_HEX[e.accent] || ACCENT_HEX.sapphire).stroke;
        const delay = 180 + idx * 110;
        const labelSvg = e.label
          ? `<text x="${e.lx}" y="${e.ly}" text-anchor="middle" fill="#94a3b8" font-family="var(--font-mono)" font-size="12.5">${escapeHtml(e.label)}</text>`
          : '';
        return (
          `<path d="${e.d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" ` +
          `marker-end="url(#${markerId})" data-anim="draw-svg" data-delay="${delay}" data-duration="680" />` +
          labelSvg
        );
      })
      .join('');

    const nodesSvg = nodes
      .map((n, idx) => {
        const st = ACCENT_HEX[n.accent] || ACCENT_HEX.slate;
        const nw = n.w || 210;
        const nh = n.h || 84;
        const delay = 80 + idx * 90;
        const pulseAttr = n.pulse ? 'data-anim="pulse-node"' : `data-anim="fade-up" data-delay="${delay}"`;
        const tagSvg = n.tag
          ? `<text x="${n.x + nw / 2}" y="${n.y + 24}" text-anchor="middle" fill="${st.text}" font-family="var(--font-mono)" font-size="11.5" font-weight="600" letter-spacing="0.09em">${escapeHtml(n.tag.toUpperCase())}</text>`
          : '';
        const titleY = n.tag ? n.y + 49 : n.y + nh / 2 + (n.sub ? -4 : 6);
        const subSvg = n.sub
          ? `<text x="${n.x + nw / 2}" y="${titleY + 20}" text-anchor="middle" fill="#94a3b8" font-family="var(--font-sans)" font-size="13">${escapeHtml(n.sub)}</text>`
          : '';
        return (
          `<g ${pulseAttr} style="transform-origin:${n.x + nw / 2}px ${n.y + nh / 2}px;">` +
          `  <rect x="${n.x}" y="${n.y}" width="${nw}" height="${nh}" rx="14" fill="#0d1424" stroke="${st.stroke}" stroke-width="1.6" />` +
          `  <rect x="${n.x}" y="${n.y}" width="${nw}" height="${nh}" rx="14" fill="${st.fill}" />` +
          `  ${tagSvg}` +
          `  <text x="${n.x + nw / 2}" y="${titleY}" text-anchor="middle" fill="#f8fafc" font-family="var(--font-display)" font-size="16.5" font-weight="600">${escapeHtml(n.title)}</text>` +
          `  ${subSvg}` +
          `</g>`
        );
      })
      .join('');

    return (
      `<div class="pipeline-stage">` +
      `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">` +
      `  <defs>` +
      `    <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
      `      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />` +
      `    </marker>` +
      `  </defs>` +
      `  ${edgesSvg}` +
      `  ${nodesSvg}` +
      `</svg>` +
      `</div>`
    );
  }

  GemDeck.Pipeline = {
    html: renderPipelineHtml
  };

  /* ========================================================================
     Widget: Interactive Before/After Comparison Slider (.ba-slider)
     ======================================================================== */
  function initBeforeAfterSliders(slideEl) {
    const sliders = slideEl.querySelectorAll('.ba-slider');
    sliders.forEach((slider) => {
      if (slider.__gemSlider) return;

      const initialPct = parseFloat(slider.getAttribute('data-initial') || '50');
      let currentPct = initialPct;
      let isDragging = false;
      let userInteracted = false;
      let sweepAnim = null;

      // Ensure divider + handle exist if author provided minimal markup
      if (!slider.querySelector('.ba-divider')) {
        const div = document.createElement('div');
        div.className = 'ba-divider';
        div.innerHTML =
          '<div class="ba-handle" tabindex="0" role="slider" aria-label="Compare before and after" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline points="9 18 3 12 9 6"></polyline><polyline points="15 6 21 12 15 18"></polyline>' +
          '</svg></div>';
        slider.appendChild(div);
      }

      const handle = slider.querySelector('.ba-handle');

      function setPosition(pct) {
        currentPct = Math.max(4, Math.min(96, pct));
        slider.style.setProperty('--ba-pos', `${currentPct.toFixed(2)}%`);
        if (handle) handle.setAttribute('aria-valuenow', String(Math.round(currentPct)));
      }

      function cancelSweep() {
        if (sweepAnim && typeof sweepAnim.pause === 'function') {
          sweepAnim.pause();
          sweepAnim = null;
        }
      }

      function updateFromClientX(clientX) {
        const rect = slider.getBoundingClientRect();
        if (!rect.width) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setPosition(pct);
      }

      slider.addEventListener('pointerdown', (e) => {
        userInteracted = true;
        cancelSweep();
        isDragging = true;
        slider.classList.add('is-dragging');
        if (slider.setPointerCapture) {
          try {
            slider.setPointerCapture(e.pointerId);
          } catch (_) {}
        }
        updateFromClientX(e.clientX);
        e.stopPropagation();
      });

      slider.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        updateFromClientX(e.clientX);
        e.stopPropagation();
      });

      function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        slider.classList.remove('is-dragging');
        if (e && slider.releasePointerCapture) {
          try {
            slider.releasePointerCapture(e.pointerId);
          } catch (_) {}
        }
      }

      slider.addEventListener('pointerup', endDrag);
      slider.addEventListener('pointercancel', endDrag);

      if (handle) {
        handle.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowLeft') {
            userInteracted = true;
            cancelSweep();
            setPosition(currentPct - 4);
            e.stopPropagation();
            e.preventDefault();
          } else if (e.key === 'ArrowRight') {
            userInteracted = true;
            cancelSweep();
            setPosition(currentPct + 4);
            e.stopPropagation();
            e.preventDefault();
          }
        });
      }

      setPosition(initialPct);

      slider.__gemSlider = {
        setPosition,
        playDemoSweep: function () {
          if (userInteracted || typeof global.anime !== 'function') {
            setPosition(initialPct);
            return null;
          }
          cancelSweep();
          const state = { pos: initialPct };
          sweepAnim = global.anime({
            targets: state,
            keyframes: [
              { pos: Math.min(82, initialPct + 18), duration: 750 },
              { pos: Math.max(18, initialPct - 18), duration: 950 },
              { pos: initialPct, duration: 700 }
            ],
            delay: 480,
            easing: 'easeInOutSine',
            update: function () {
              setPosition(state.pos);
            }
          });
          return sweepAnim;
        }
      };
    });
  }

  /* ========================================================================
     Stage Responsive Scaling (Strict 1920x1080 with Zero Clipping)
     ======================================================================== */
  function updateStageScale() {
    const stage = document.getElementById('deck-stage');
    if (!stage) return;
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty('--stage-scale', String(scale));
  }

  /* ========================================================================
     DOM Assembly from Registered Acts
     ======================================================================== */
  function buildDeckDom() {
    const container = document.getElementById('slides-container');
    if (!container) return;

    container.innerHTML = '';
    slides = [];
    slideEls = [];

    // Sort acts naturally by order if specified, otherwise preserve registration order
    const orderedActs = actsRegistry.slice().sort((a, b) => (a.order || 99) - (b.order || 99));

    let runningMinutes = 0;

    orderedActs.forEach((act) => {
      act.slides.forEach((slideDef) => {
        const durationMin = typeof slideDef.duration === 'number' ? slideDef.duration : 1.0;
        runningMinutes += durationMin;

        const slideRecord = {
          ...slideDef,
          index: slides.length,
          actId: act.id,
          actTitle: act.title || act.id,
          actShort: act.shortTitle || act.title || act.id,
          speaker: slideDef.speaker || act.defaultSpeaker || 'both',
          duration: durationMin,
          cumulativeMin: runningMinutes
        };

        const el = document.createElement('section');
        el.className = `slide ${slideDef.className || ''}`.trim();
        el.id = `slide-el-${slideRecord.index}`;
        el.setAttribute('data-slide-index', String(slideRecord.index));
        el.setAttribute('data-speaker', slideRecord.speaker);
        el.setAttribute('aria-label', slideRecord.title || `Slide ${slideRecord.index + 1}`);
        el.innerHTML = typeof slideDef.html === 'function' ? slideDef.html(slideRecord) : slideDef.html || '';

        container.appendChild(el);

        // Mount declarative charts
        if (GemDeck.Charts) {
          GemDeck.Charts.mountDeclarative(el);
          if (Array.isArray(slideDef.charts)) {
            slideDef.charts.forEach((c) => {
              const target = el.querySelector(c.selector);
              if (target) GemDeck.Charts.render(target, c.config);
            });
          }
        }

        // Initialize Before/After comparison sliders
        initBeforeAfterSliders(el);

        if (typeof slideDef.onMount === 'function') {
          try {
            slideDef.onMount(el, slideRecord);
          } catch (err) {
            console.error('[GemDeck] onMount error on slide', slideRecord.id, err);
          }
        }

        slides.push(slideRecord);
        slideEls.push(el);
      });
    });
  }

  /* ========================================================================
     HUD & Presenter Drawer Synchronization
     ======================================================================== */
  function pad2(n) {
    return n < 10 ? `0${n}` : String(n);
  }

  function formatMMSS(totalSec) {
    const abs = Math.abs(Math.floor(totalSec));
    const m = Math.floor(abs / 60);
    const s = abs % 60;
    return `${pad2(m)}:${pad2(s)}`;
  }

  function updateHud(slide) {
    const stage = document.getElementById('deck-stage');
    if (stage) stage.setAttribute('data-speaker', slide.speaker);

    const breadcrumb = document.getElementById('hud-breadcrumb');
    if (breadcrumb) {
      breadcrumb.innerHTML =
        `<span>${escapeHtml(slide.actShort)}</span>` +
        `<span class="hud-breadcrumb-sep">/</span>` +
        `<span>${escapeHtml(slide.breadcrumb || slide.title || '')}</span>`;
    }

    const speakerPill = document.getElementById('hud-speaker-pill');
    const speakerLabel = document.getElementById('hud-speaker-label');
    if (speakerPill && speakerLabel) {
      speakerPill.setAttribute('data-speaker', slide.speaker);
      const customLabel = slide.speakerLabel || (SPEAKER_META[slide.speaker] && SPEAKER_META[slide.speaker].label) || '';
      speakerLabel.textContent = customLabel;
    }

    const counter = document.getElementById('hud-counter');
    if (counter) {
      counter.innerHTML = `<strong>${pad2(slide.index + 1)}</strong> / ${pad2(slides.length)}`;
    }

    const progress = document.getElementById('hud-progress-fill');
    if (progress) {
      const pct = slides.length > 1 ? ((slide.index + 1) / slides.length) * 100 : 100;
      progress.style.width = `${pct.toFixed(2)}%`;
    }

    // Hide HUD slightly on cover if slide.hideHud is true
    const hud = document.getElementById('deck-hud');
    if (hud) {
      hud.style.opacity = slide.hideHud ? '0.28' : '1';
    }

    updatePresenterDrawer(slide);
  }

  function updatePresenterDrawer(slide) {
    const notesEl = document.getElementById('presenter-notes-content');
    const metaEl = document.getElementById('presenter-meta-row');
    const nextEl = document.getElementById('presenter-next-title');

    if (metaEl) {
      const spLabel = slide.speakerLabel || (SPEAKER_META[slide.speaker] && SPEAKER_META[slide.speaker].label) || 'Team';
      metaEl.innerHTML =
        `<span class="pill pill-sapphire">Slide ${pad2(slide.index + 1)} / ${pad2(slides.length)}</span>` +
        `<span class="pill">${escapeHtml(spLabel)}</span>` +
        `<span class="pill pill-gold">Target ~${slide.duration}m · Mark ${slide.cumulativeMin.toFixed(1)}m</span>`;
    }

    if (notesEl) {
      notesEl.innerHTML =
        slide.notes ||
        '<em>No presenter notes authored for this slide yet. Add a <code>notes</code> string to the slide object.</em>';
    }

    if (nextEl) {
      const next = slides[slide.index + 1];
      nextEl.textContent = next
        ? `${pad2(next.index + 1)} · ${next.title} (${next.actShort})`
        : 'End of Presentation — Q&A';
    }
  }

  /* ========================================================================
     Navigation Controller (Bulletproof Rapid-Key Handling)
     ======================================================================== */
  function goTo(targetIndex, opts) {
    if (!slides.length) return;
    const options = opts || {};
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
    if (clamped === currentIndex && !options.force) return;

    const prevIndex = currentIndex;
    const direction = prevIndex === -1 ? 1 : clamped >= prevIndex ? 1 : -1;
    const outgoingEl = prevIndex >= 0 ? slideEls[prevIndex] : null;
    const incomingEl = slideEls[clamped];

    if (prevIndex >= 0 && slides[prevIndex] && typeof slides[prevIndex].onLeave === 'function') {
      try {
        slides[prevIndex].onLeave(outgoingEl, slides[prevIndex]);
      } catch (_) {}
    }

    currentIndex = clamped;

    // Prepare incoming slide before transition starts
    GemDeck.Animations.prepareSlide(incomingEl);

    // Run slide transition
    if (options.instant) {
      GemDeck.Animations.killTransitions(slideEls);
      slideEls.forEach((s) => {
        s.classList.remove('is-active', 'is-exiting');
        s.style.opacity = '0';
        s.style.transform = '';
      });
      incomingEl.classList.add('is-active');
      incomingEl.style.opacity = '1';
    } else {
      GemDeck.Animations.transitionSlides(outgoingEl, incomingEl, direction, slideEls);
    }

    // Trigger choreographed slide entrance
    GemDeck.Animations.enterSlide(incomingEl);

    if (typeof slides[clamped].onEnter === 'function') {
      try {
        slides[clamped].onEnter(incomingEl, slides[clamped]);
      } catch (err) {
        console.error('[GemDeck] onEnter error:', err);
      }
    }

    updateHud(slides[clamped]);

    // Sync hash without cluttering browser history stack
    const hash = `#slide-${clamped + 1}`;
    if (window.location.hash !== hash) {
      try {
        history.replaceState(null, '', hash);
      } catch (_) {
        window.location.hash = hash;
      }
    }

    // Sync active highlight in overview if open
    const activeCard = document.querySelector('.overview-card.is-current');
    if (activeCard) activeCard.classList.remove('is-current');
    const newCard = document.querySelector(`.overview-card[data-index="${clamped}"]`);
    if (newCard) newCard.classList.add('is-current');
  }

  function nextSlide() {
    goTo(currentIndex + 1);
  }

  function prevSlide() {
    goTo(currentIndex - 1);
  }

  function replayCurrent() {
    if (currentIndex < 0) return;
    const el = slideEls[currentIndex];
    GemDeck.Animations.prepareSlide(el);
    GemDeck.Animations.enterSlide(el);
  }

  /* ========================================================================
     Overview Grid Overlay (Shortcut: O)
     ======================================================================== */
  function buildOverviewGrid() {
    const grid = document.getElementById('overview-grid');
    if (!grid) return;
    grid.innerHTML = '';

    slides.forEach((s, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `overview-card ${idx === currentIndex ? 'is-current' : ''}`;
      card.setAttribute('data-index', String(idx));

      const thumb = document.createElement('div');
      thumb.className = 'overview-thumb';

      // Ensure off-screen slides' charts are in crisp final state before cloning
      if (idx !== currentIndex) {
        slideEls[idx].querySelectorAll('[data-gem-chart-mounted="true"]').forEach((m) => {
          if (m.__gemChart && typeof m.__gemChart.showFinal === 'function') m.__gemChart.showFinal();
        });
      }

      // Clone slide into final resting state for crisp static thumbnail
      const clone = slideEls[idx].cloneNode(true);
      clone.removeAttribute('id');
      clone.classList.add('is-active');
      clone.style.position = 'absolute';
      clone.style.opacity = '1';
      clone.style.visibility = 'visible';
      clone.style.transform = 'none';
      GemDeck.Animations.showFinalState(clone);

      const inner = document.createElement('div');
      inner.className = 'overview-thumb-inner';
      inner.appendChild(clone);
      thumb.appendChild(inner);

      const meta = document.createElement('div');
      meta.className = 'overview-meta';
      meta.innerHTML =
        `<div style="min-width:0;">` +
        `  <div class="overview-meta-title">${escapeHtml(s.title || `Slide ${idx + 1}`)}</div>` +
        `  <div class="overview-meta-sub">${escapeHtml(s.actShort)} · ${escapeHtml(s.speaker === 'speaker1' ? 'Speaker 1' : s.speaker === 'speaker2' ? 'Speaker 2' : 'Team')}</div>` +
        `</div>` +
        `<span class="overview-num">${pad2(idx + 1)}</span>`;

      card.appendChild(thumb);
      card.appendChild(meta);

      card.addEventListener('click', () => {
        toggleOverview(false);
        goTo(idx);
      });

      grid.appendChild(card);
    });

    overviewBuilt = true;
    rescaleOverviewThumbs();
  }

  function rescaleOverviewThumbs() {
    const thumbs = document.querySelectorAll('.overview-thumb');
    thumbs.forEach((thumb) => {
      const inner = thumb.querySelector('.overview-thumb-inner');
      if (!inner) return;
      const w = thumb.clientWidth || 300;
      inner.style.transform = `scale(${w / 1920})`;
    });
  }

  function toggleOverview(forceState) {
    const overlay = document.getElementById('overview-overlay');
    if (!overlay) return;
    const shouldOpen = forceState !== undefined ? forceState : !overlay.classList.contains('is-open');
    if (shouldOpen) {
      if (!overviewBuilt) buildOverviewGrid();
      overlay.classList.add('is-open');
      requestAnimationFrame(rescaleOverviewThumbs);
    } else {
      overlay.classList.remove('is-open');
    }
    const btn = document.getElementById('btn-overview');
    if (btn) btn.classList.toggle('is-active', shouldOpen);
  }

  /* ========================================================================
     Presenter Notes Drawer & 25:00 Pacing Timer (Shortcut: P)
     ======================================================================== */
  function togglePresenter(forceState) {
    const drawer = document.getElementById('presenter-drawer');
    if (!drawer) return;
    const shouldOpen = forceState !== undefined ? forceState : !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', shouldOpen);
    const btn = document.getElementById('btn-notes');
    if (btn) btn.classList.toggle('is-active', shouldOpen);
  }

  function renderTimerUi() {
    const clock = document.getElementById('timer-clock');
    const sub = document.getElementById('timer-sub');
    const bar = document.getElementById('timer-bar-fill');
    const toggleBtn = document.getElementById('timer-toggle');

    const remaining = TOTAL_TARGET_SEC - timerElapsedSec;
    if (clock) {
      clock.textContent = remaining >= 0 ? formatMMSS(remaining) : `+${formatMMSS(-remaining)}`;
      clock.classList.toggle('is-warning', remaining > 0 && remaining <= 180);
      clock.classList.toggle('is-overtime', remaining < 0);
    }
    if (sub) {
      sub.textContent = `Elapsed ${formatMMSS(timerElapsedSec)} / 25:00`;
    }
    if (bar) {
      const pct = Math.min(100, (timerElapsedSec / TOTAL_TARGET_SEC) * 100);
      bar.style.width = `${pct.toFixed(1)}%`;
      bar.style.background =
        remaining < 0
          ? 'var(--ruby)'
          : remaining <= 180
            ? 'linear-gradient(90deg, var(--gold), var(--ruby))'
            : 'linear-gradient(90deg, var(--emerald), var(--sapphire))';
    }
    if (toggleBtn) {
      toggleBtn.textContent = timerRunning ? 'Pause Timer' : timerElapsedSec > 0 ? 'Resume Timer' : 'Start 25:00';
    }
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        timerElapsedSec += 1;
        renderTimerUi();
      }, 1000);
    }
    renderTimerUi();
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerElapsedSec = 0;
    renderTimerUi();
  }

  /* ========================================================================
     Blackout Curtain (B) & Fullscreen (F)
     ======================================================================== */
  function toggleBlackout(forceState) {
    const el = document.getElementById('blackout-curtain');
    if (!el) return;
    const next = forceState !== undefined ? forceState : !el.classList.contains('is-active');
    el.classList.toggle('is-active', next);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen && document.exitFullscreen().catch(() => {});
    }
  }

  /* ========================================================================
     Keyboard, Controls, Hash & Print Event Binding
     ======================================================================== */
  function bindEvents() {
    window.addEventListener('resize', () => {
      updateStageScale();
      const ov = document.getElementById('overview-overlay');
      if (ov && ov.classList.contains('is-open')) rescaleOverviewThumbs();
    });

    // Print / PDF: ensure every single slide & chart renders in completed visible state
    function prepareAllForPrint() {
      slideEls.forEach((el, idx) => {
        if (typeof mountSlideCharts === 'function') mountSlideCharts(idx);
        el.querySelectorAll('[data-gem-chart-mounted="true"]').forEach((m) => {
          if (m.__gemChart && typeof m.__gemChart.showFinal === 'function') m.__gemChart.showFinal();
        });
        GemDeck.Animations.showFinalState(el);
      });
    }
    window.addEventListener('beforeprint', prepareAllForPrint);
    GemDeck.prepareAllForPrint = prepareAllForPrint;

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;

      const blackout = document.getElementById('blackout-curtain');
      const overview = document.getElementById('overview-overlay');
      const presenter = document.getElementById('presenter-drawer');

      if (e.key === 'Escape') {
        if (blackout && blackout.classList.contains('is-active')) {
          toggleBlackout(false);
          return;
        }
        if (overview && overview.classList.contains('is-open')) {
          toggleOverview(false);
          return;
        }
        if (presenter && presenter.classList.contains('is-open')) {
          togglePresenter(false);
          return;
        }
        return;
      }

      if (e.key === 'b' || e.key === 'B' || e.key === '.') {
        e.preventDefault();
        toggleBlackout();
        return;
      }

      if (blackout && blackout.classList.contains('is-active')) return;

      if (e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        toggleOverview();
        return;
      }

      if (e.key === 'p' || e.key === 'P' || e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        togglePresenter();
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        replayCurrent();
        return;
      }

      if (overview && overview.classList.contains('is-open')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(slides.length - 1);
      }
    });

    // HUD Buttons
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnOverview = document.getElementById('btn-overview');
    const btnNotes = document.getElementById('btn-notes');
    const btnFs = document.getElementById('btn-fullscreen');
    const overviewClose = document.getElementById('overview-close');
    const presenterClose = document.getElementById('presenter-close');
    const timerToggle = document.getElementById('timer-toggle');
    const timerReset = document.getElementById('timer-reset');
    const blackoutEl = document.getElementById('blackout-curtain');

    if (btnPrev) btnPrev.addEventListener('click', prevSlide);
    if (btnNext) btnNext.addEventListener('click', nextSlide);
    if (btnOverview) btnOverview.addEventListener('click', () => toggleOverview());
    if (btnNotes) btnNotes.addEventListener('click', () => togglePresenter());
    if (btnFs) btnFs.addEventListener('click', toggleFullscreen);
    if (overviewClose) overviewClose.addEventListener('click', () => toggleOverview(false));
    if (presenterClose) presenterClose.addEventListener('click', () => togglePresenter(false));
    if (timerToggle) timerToggle.addEventListener('click', toggleTimer);
    if (timerReset) timerReset.addEventListener('click', resetTimer);
    if (blackoutEl) blackoutEl.addEventListener('click', () => toggleBlackout(false));

    // Hash change support
    window.addEventListener('hashchange', () => {
      const m = window.location.hash.match(/^#slide-(\d+)$/);
      if (m) {
        const idx = parseInt(m[1], 10) - 1;
        if (idx !== currentIndex && idx >= 0 && idx < slides.length) {
          goTo(idx);
        }
      }
    });
  }

  /* ========================================================================
     Initialization Entrypoint
     ======================================================================== */
  function init() {
    updateStageScale();
    buildDeckDom();
    bindEvents();
    renderTimerUi();

    // Parse initial slide from URL hash (#slide-N)
    let startIdx = 0;
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    if (m) {
      const parsed = parseInt(m[1], 10) - 1;
      if (parsed >= 0 && parsed < slides.length) startIdx = parsed;
    }

    if (slides.length > 0) {
      goTo(startIdx, { instant: true, force: true });
    }

    if (window.location.search.indexOf('print-pdf') !== -1 && typeof GemDeck.prepareAllForPrint === 'function') {
      GemDeck.prepareAllForPrint();
    }
  }

  GemDeck.registerAct = registerAct;
  GemDeck.init = init;
  GemDeck.goTo = goTo;
  GemDeck.next = nextSlide;
  GemDeck.prev = prevSlide;
  GemDeck.replay = replayCurrent;
  GemDeck.toggleOverview = toggleOverview;
  GemDeck.togglePresenter = togglePresenter;
  GemDeck.getSlides = () => slides;
  GemDeck.getCurrentIndex = () => currentIndex;
})(window);
