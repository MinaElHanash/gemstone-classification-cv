/* ==========================================================================
   GEMSTONE PRESENTATION — Pure SVG + Anime.js Charting Engine
   Razor-sharp at 1080p & 4K · Zero heavy dependencies
   Types: horizontalBar | verticalBar | groupedBar | delta | donut
   ========================================================================== */

(function (global) {
  'use strict';

  const GemDeck = (global.GemDeck = global.GemDeck || {});

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const PALETTE = {
    emerald:  { start: '#10b981', end: '#34d399', solid: '#10b981', soft: 'rgba(16,185,129,0.2)' },
    sapphire: { start: '#0284c7', end: '#38bdf8', solid: '#38bdf8', soft: 'rgba(56,189,248,0.2)' },
    amethyst: { start: '#9333ea', end: '#c084fc', solid: '#a855f7', soft: 'rgba(168,85,247,0.2)' },
    gold:     { start: '#d97706', end: '#fbbf24', solid: '#f59e0b', soft: 'rgba(245,158,11,0.2)' },
    ruby:     { start: '#e11d48', end: '#fb7185', solid: '#f43f5e', soft: 'rgba(244,63,94,0.2)' },
    slate:    { start: '#475569', end: '#64748b', solid: '#64748b', soft: 'rgba(100,116,139,0.2)' }
  };

  let uidCounter = 0;
  function uid(prefix) {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const k in attrs) {
        if (attrs[k] !== undefined && attrs[k] !== null) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function resolveColor(colorName) {
    if (!colorName) return PALETTE.sapphire;
    if (PALETTE[colorName]) return PALETTE[colorName];
    return { start: colorName, end: colorName, solid: colorName, soft: colorName };
  }

  function formatVal(val, decimals, unit) {
    const num = decimals > 0 ? Number(val).toFixed(decimals) : Math.round(val).toString();
    return `${num}${unit || ''}`;
  }

  function addGradient(defs, id, colorObj, horizontal) {
    const grad = svgEl(
      'linearGradient',
      horizontal
        ? { id, x1: '0%', y1: '0%', x2: '100%', y2: '0%' }
        : { id, x1: '0%', y1: '100%', x2: '0%', y2: '0%' },
      defs
    );
    svgEl('stop', { offset: '0%', 'stop-color': colorObj.start }, grad);
    svgEl('stop', { offset: '100%', 'stop-color': colorObj.end }, grad);
    return `url(#${id})`;
  }

  /* ------------------------------------------------------------------------
     1. Horizontal Bar Chart (Model Rankings & Benchmark Comparisons)
     ------------------------------------------------------------------------ */
  function buildHorizontalBar(container, cfg) {
    const data = cfg.data || [];
    const width = cfg.width || 860;
    const rowH = cfg.rowHeight || 48;
    const padTop = cfg.referenceLines && cfg.referenceLines.length ? 34 : 12;
    const padBottom = 26;
    const labelW = cfg.labelWidth || 215;
    const valueW = cfg.valueWidth || 96;
    const barAreaW = width - labelW - valueW - 18;
    const height = cfg.height || padTop + data.length * rowH + padBottom;
    const maxVal = cfg.max || Math.max(...data.map((d) => d.value), 100);
    const unit = cfg.unit !== undefined ? cfg.unit : '%';
    const decimals = cfg.decimals !== undefined ? cfg.decimals : 1;

    const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'xMidYMid meet' });
    const defs = svgEl('defs', {}, svg);

    // Subtle vertical gridlines
    const ticks = cfg.ticks || 4;
    for (let t = 0; t <= ticks; t++) {
      const ratio = t / ticks;
      const x = labelW + ratio * barAreaW;
      svgEl(
        'line',
        {
          x1: x,
          y1: padTop - 4,
          x2: x,
          y2: height - padBottom,
          stroke: 'rgba(148,163,184,0.1)',
          'stroke-width': 1
        },
        svg
      );
      const tickLabel = svgEl(
        'text',
        {
          x: x,
          y: height - 6,
          'text-anchor': 'middle',
          fill: '#94a3b8',
          'font-family': 'var(--font-mono)',
          'font-size': 15
        },
        svg
      );
      tickLabel.textContent = formatVal(maxVal * ratio, 0, unit);
    }

    const bars = [];
    const valTexts = [];

    data.forEach((item, i) => {
      const yCenter = padTop + i * rowH + rowH * 0.5;
      const barH = Math.min(24, rowH * 0.52);
      const barY = yCenter - barH / 2;
      const targetW = Math.max(2, (item.value / maxVal) * barAreaW);
      const colorObj = resolveColor(item.color || (item.highlight ? 'emerald' : 'sapphire'));
      const gradId = uid('hbar');
      const fillUrl = addGradient(defs, gradId, colorObj, true);

      // Subtle highlight backdrop row
      if (item.highlight) {
        svgEl(
          'rect',
          {
            x: 0,
            y: padTop + i * rowH + 3,
            width: width,
            height: rowH - 6,
            rx: 8,
            fill: colorObj.soft,
            opacity: 0.45
          },
          svg
        );
      }

      // Label
      const lbl = svgEl(
        'text',
        {
          x: labelW - 16,
          y: item.sublabel ? yCenter - 3 : yCenter + 6,
          'text-anchor': 'end',
          fill: item.highlight ? '#f8fafc' : '#e2e8f0',
          'font-family': 'var(--font-sans)',
          'font-size': item.highlight ? 19 : 18,
          'font-weight': item.highlight ? 700 : 500
        },
        svg
      );
      lbl.textContent = item.label;

      if (item.sublabel) {
        const sub = svgEl(
          'text',
          {
            x: labelW - 16,
            y: yCenter + 15,
            'text-anchor': 'end',
            fill: '#94a3b8',
            'font-family': 'var(--font-mono)',
            'font-size': 14
          },
          svg
        );
        sub.textContent = item.sublabel;
      }

      // Track
      svgEl(
        'rect',
        {
          x: labelW,
          y: barY,
          width: barAreaW,
          height: barH,
          rx: barH / 2,
          fill: 'rgba(148,163,184,0.09)'
        },
        svg
      );

      // Animated Bar
      const rect = svgEl(
        'rect',
        {
          x: labelW,
          y: barY,
          width: 0,
          height: barH,
          rx: barH / 2,
          fill: fillUrl
        },
        svg
      );
      bars.push({ el: rect, targetW, item });

      // Value readout
      const vTxt = svgEl(
        'text',
        {
          x: labelW + barAreaW + 14,
          y: yCenter + 6,
          'text-anchor': 'start',
          fill: item.highlight ? colorObj.end : '#f1f5f9',
          'font-family': 'var(--font-mono)',
          'font-size': item.highlight ? 19 : 18,
          'font-weight': item.highlight ? 700 : 600,
          opacity: 0
        },
        svg
      );
      vTxt.textContent = formatVal(item.value, decimals, unit);
      valTexts.push(vTxt);
    });

    // Optional reference lines (e.g. Expert Gemmologist benchmark)
    const refGroups = [];
    (cfg.referenceLines || []).forEach((ref) => {
      const rx = labelW + (ref.value / maxVal) * barAreaW;
      const c = resolveColor(ref.color || 'gold').solid;
      const g = svgEl('g', { opacity: 0 }, svg);
      svgEl(
        'line',
        {
          x1: rx,
          y1: padTop - 8,
          x2: rx,
          y2: height - padBottom,
          stroke: c,
          'stroke-width': 2,
          'stroke-dasharray': '5 5'
        },
        g
      );
      const t = svgEl(
        'text',
        {
          x: rx,
          y: padTop - 15,
          'text-anchor': 'middle',
          fill: c,
          'font-family': 'var(--font-mono)',
          'font-size': 15,
          'font-weight': 700
        },
        g
      );
      t.textContent = ref.label || formatVal(ref.value, decimals, unit);
      refGroups.push(g);
    });

    container.innerHTML = '';
    container.appendChild(svg);

    function reset() {
      bars.forEach((b) => b.el.setAttribute('width', '0'));
      valTexts.forEach((t) => t.setAttribute('opacity', '0'));
      refGroups.forEach((g) => g.setAttribute('opacity', '0'));
    }

    function showFinal() {
      bars.forEach((b) => b.el.setAttribute('width', String(b.targetW)));
      valTexts.forEach((t) => t.setAttribute('opacity', '1'));
      refGroups.forEach((g) => g.setAttribute('opacity', '1'));
    }

    function animate() {
      if (typeof global.anime !== 'function') {
        showFinal();
        return null;
      }
      reset();
      const tl = global.anime.timeline({ easing: 'easeOutExpo' });
      bars.forEach((b, i) => {
        tl.add(
          {
            targets: b.el,
            width: [0, b.targetW],
            duration: 780
          },
          120 + i * 65
        );
      });
      tl.add(
        {
          targets: valTexts,
          opacity: [0, 1],
          duration: 420,
          delay: global.anime.stagger(55)
        },
        340
      );
      if (refGroups.length) {
        tl.add(
          {
            targets: refGroups,
            opacity: [0, 1],
            duration: 500
          },
          560
        );
      }
      return tl;
    }

    return { reset, animate, showFinal };
  }

  /* ------------------------------------------------------------------------
     2. Vertical & Grouped Bar Chart
     ------------------------------------------------------------------------ */
  function buildGroupedBar(container, cfg) {
    const categories = cfg.categories || [];
    const series =
      cfg.series ||
      [
        {
          name: cfg.seriesName || 'Value',
          color: cfg.color || 'sapphire',
          values: (cfg.data || []).map((d) => d.value)
        }
      ];
    const cats = categories.length ? categories : (cfg.data || []).map((d) => d.label);

    const width = cfg.width || 860;
    const height = cfg.height || 420;
    const padTop = series.length > 1 ? 52 : 34;
    const padBottom = 48;
    const padLeft = 56;
    const padRight = 24;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    const allVals = series.flatMap((s) => s.values || []);
    const maxVal = cfg.max || Math.ceil(Math.max(...allVals, 100) / 10) * 10;
    const unit = cfg.unit !== undefined ? cfg.unit : '%';
    const decimals = cfg.decimals !== undefined ? cfg.decimals : 1;

    const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'xMidYMid meet' });
    const defs = svgEl('defs', {}, svg);

    // Legend (if multi-series)
    if (series.length > 1) {
      let lx = padLeft;
      series.forEach((s) => {
        const c = resolveColor(s.color);
        svgEl('rect', { x: lx, y: 12, width: 12, height: 12, rx: 3, fill: c.solid }, svg);
        const t = svgEl(
          'text',
          {
            x: lx + 18,
            y: 23,
            fill: '#e2e8f0',
            'font-family': 'var(--font-sans)',
            'font-size': 17,
            'font-weight': 600
          },
          svg
        );
        t.textContent = s.name;
        lx += 24 + s.name.length * 10 + 28;
      });
    }

    // Horizontal gridlines
    const ticks = cfg.ticks || 4;
    for (let i = 0; i <= ticks; i++) {
      const ratio = i / ticks;
      const y = padTop + plotH - ratio * plotH;
      svgEl(
        'line',
        {
          x1: padLeft,
          y1: y,
          x2: width - padRight,
          y2: y,
          stroke: i === 0 ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.1)',
          'stroke-width': 1
        },
        svg
      );
      const lbl = svgEl(
        'text',
        {
          x: padLeft - 10,
          y: y + 5,
          'text-anchor': 'end',
          fill: '#94a3b8',
          'font-family': 'var(--font-mono)',
          'font-size': 15
        },
        svg
      );
      lbl.textContent = formatVal(maxVal * ratio, 0, unit);
    }

    const groupW = plotW / Math.max(cats.length, 1);
    const barGap = series.length > 1 ? 8 : 0;
    const innerPad = Math.min(groupW * 0.22, 34);
    const availW = Math.max(16, groupW - innerPad * 2);
    const barW = Math.min(54, (availW - barGap * (series.length - 1)) / series.length);
    const totalBarsW = barW * series.length + barGap * (series.length - 1);

    const rects = [];
    const labels = [];

    cats.forEach((cat, ci) => {
      const gx = padLeft + ci * groupW + (groupW - totalBarsW) / 2;

      const xLbl = svgEl(
        'text',
        {
          x: padLeft + ci * groupW + groupW / 2,
          y: height - 14,
          'text-anchor': 'middle',
          fill: '#e2e8f0',
          'font-family': 'var(--font-sans)',
          'font-size': 18,
          'font-weight': 600
        },
        svg
      );
      xLbl.textContent = cat;

      series.forEach((s, si) => {
        const val = (s.values && s.values[ci]) || 0;
        const h = Math.max(2, (val / maxVal) * plotH);
        const yFinal = padTop + plotH - h;
        const x = gx + si * (barW + barGap);
        const colName = (cfg.data && cfg.data[ci] && cfg.data[ci].color) || s.color;
        const colorObj = resolveColor(colName);
        const fillUrl = addGradient(defs, uid('vbar'), colorObj, false);

        const rect = svgEl(
          'rect',
          {
            x: x,
            y: padTop + plotH,
            width: barW,
            height: 0,
            rx: 6,
            fill: fillUrl
          },
          svg
        );
        rects.push({ el: rect, yFinal, h });

        const vTxt = svgEl(
          'text',
          {
            x: x + barW / 2,
            y: yFinal - 9,
            'text-anchor': 'middle',
            fill: colorObj.end,
            'font-family': 'var(--font-mono)',
            'font-size': 16,
            'font-weight': 700,
            opacity: 0
          },
          svg
        );
        vTxt.textContent = formatVal(val, decimals, unit);
        labels.push(vTxt);
      });
    });

    container.innerHTML = '';
    container.appendChild(svg);

    function reset() {
      rects.forEach((r) => {
        r.el.setAttribute('y', String(padTop + plotH));
        r.el.setAttribute('height', '0');
      });
      labels.forEach((l) => l.setAttribute('opacity', '0'));
    }

    function showFinal() {
      rects.forEach((r) => {
        r.el.setAttribute('y', String(r.yFinal));
        r.el.setAttribute('height', String(r.h));
      });
      labels.forEach((l) => l.setAttribute('opacity', '1'));
    }

    function animate() {
      if (typeof global.anime !== 'function') {
        showFinal();
        return null;
      }
      reset();
      const tl = global.anime.timeline({ easing: 'easeOutExpo' });
      rects.forEach((r, idx) => {
        tl.add(
          {
            targets: r.el,
            y: [padTop + plotH, r.yFinal],
            height: [0, r.h],
            duration: 780
          },
          100 + idx * 55
        );
      });
      tl.add(
        {
          targets: labels,
          opacity: [0, 1],
          duration: 380,
          delay: global.anime.stagger(45)
        },
        360
      );
      return tl;
    }

    return { reset, animate, showFinal };
  }

  /* ------------------------------------------------------------------------
     3. Delta / Dumbbell Gain Chart (Baseline -> Contribution)
     ------------------------------------------------------------------------ */
  function buildDeltaChart(container, cfg) {
    const data = cfg.data || [];
    const width = cfg.width || 860;
    const rowH = cfg.rowHeight || 62;
    const padTop = 38;
    const padBottom = 30;
    const labelW = cfg.labelWidth || 210;
    const badgeW = 115;
    const plotW = width - labelW - badgeW - 20;
    const height = cfg.height || padTop + data.length * rowH + padBottom;
    const minVal = cfg.min !== undefined ? cfg.min : 0;
    const maxVal = cfg.max || 100;
    const unit = cfg.unit !== undefined ? cfg.unit : '%';
    const decimals = cfg.decimals !== undefined ? cfg.decimals : 1;

    const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'xMidYMid meet' });

    const beforeColor = resolveColor(cfg.beforeColor || 'slate').solid;
    const afterColor = resolveColor(cfg.afterColor || 'emerald').solid;

    // Legend
    svgEl('circle', { cx: labelW + 8, cy: 14, r: 5.5, fill: beforeColor }, svg);
    const l1 = svgEl('text', { x: labelW + 20, y: 19, fill: '#94a3b8', 'font-size': 13.5, 'font-family': 'var(--font-sans)' }, svg);
    l1.textContent = cfg.beforeLabel || 'Paper Baseline';

    svgEl('circle', { cx: labelW + 170, cy: 14, r: 6.5, fill: afterColor }, svg);
    const l2 = svgEl('text', { x: labelW + 183, y: 19, fill: '#f8fafc', 'font-size': 13.5, 'font-weight': 600, 'font-family': 'var(--font-sans)' }, svg);
    l2.textContent = cfg.afterLabel || 'Our Contribution';

    const scaleX = (v) => labelW + ((v - minVal) / (maxVal - minVal)) * plotW;

    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const v = minVal + ((maxVal - minVal) * i) / ticks;
      const x = scaleX(v);
      svgEl('line', { x1: x, y1: padTop, x2: x, y2: height - padBottom, stroke: 'rgba(148,163,184,0.1)' }, svg);
      const t = svgEl('text', { x, y: height - 8, 'text-anchor': 'middle', fill: '#64748b', 'font-family': 'var(--font-mono)', 'font-size': 12 }, svg);
      t.textContent = formatVal(v, 0, unit);
    }

    const connectors = [];
    const afterDots = [];
    const deltaBadges = [];

    data.forEach((d, i) => {
      const y = padTop + i * rowH + rowH * 0.5;
      const x1 = scaleX(d.before);
      const x2 = scaleX(d.after);
      const diff = d.after - d.before;
      const gainColor = diff >= 0 ? afterColor : PALETTE.ruby.solid;

      // Track line
      svgEl('line', { x1: labelW, y1: y, x2: labelW + plotW, y2: y, stroke: 'rgba(148,163,184,0.08)', 'stroke-width': 2 }, svg);

      // Row label
      const lbl = svgEl('text', { x: labelW - 18, y: y + 5, 'text-anchor': 'end', fill: '#e2e8f0', 'font-family': 'var(--font-sans)', 'font-size': 15.5, 'font-weight': 500 }, svg);
      lbl.textContent = d.label;

      // Connector line
      const conn = svgEl('line', { x1, y1: y, x2: x1, y2: y, stroke: gainColor, 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
      connectors.push({ el: conn, x1, x2 });

      // Before dot
      svgEl('circle', { cx: x1, cy: y, r: 6, fill: '#0f172a', stroke: beforeColor, 'stroke-width': 2.5 }, svg);

      // After dot
      const dot = svgEl('circle', { cx: x2, cy: y, r: 8, fill: gainColor, stroke: '#070a12', 'stroke-width': 2, opacity: 0 }, svg);
      afterDots.push(dot);

      // Value labels
      const bVal = svgEl('text', { x: x1, y: y - 13, 'text-anchor': 'middle', fill: '#94a3b8', 'font-family': 'var(--font-mono)', 'font-size': 12 }, svg);
      bVal.textContent = formatVal(d.before, decimals, unit);

      const aVal = svgEl('text', { x: x2, y: y - 14, 'text-anchor': 'middle', fill: gainColor, 'font-family': 'var(--font-mono)', 'font-size': 13.5, 'font-weight': 700, opacity: 0 }, svg);
      aVal.textContent = formatVal(d.after, decimals, unit);
      afterDots.push(aVal);

      // Delta badge
      const gBadge = svgEl('g', { opacity: 0 }, svg);
      svgEl('rect', {
        x: labelW + plotW + 16,
        y: y - 14,
        width: 92,
        height: 28,
        rx: 14,
        fill: diff >= 0 ? 'rgba(16,185,129,0.16)' : 'rgba(244,63,94,0.16)',
        stroke: diff >= 0 ? 'rgba(16,185,129,0.45)' : 'rgba(244,63,94,0.45)'
      }, gBadge);
      const dTxt = svgEl('text', {
        x: labelW + plotW + 62,
        y: y + 5,
        'text-anchor': 'middle',
        fill: diff >= 0 ? '#6ee7b7' : '#fda4af',
        'font-family': 'var(--font-mono)',
        'font-size': 13,
        'font-weight': 700
      }, gBadge);
      const sign = diff >= 0 ? '+' : '';
      dTxt.textContent = `${sign}${formatVal(diff, decimals, unit)}`;
      deltaBadges.push(gBadge);
    });

    container.innerHTML = '';
    container.appendChild(svg);

    function reset() {
      connectors.forEach((c) => c.el.setAttribute('x2', String(c.x1)));
      afterDots.forEach((d) => d.setAttribute('opacity', '0'));
      deltaBadges.forEach((b) => b.setAttribute('opacity', '0'));
    }

    function showFinal() {
      connectors.forEach((c) => c.el.setAttribute('x2', String(c.x2)));
      afterDots.forEach((d) => d.setAttribute('opacity', '1'));
      deltaBadges.forEach((b) => b.setAttribute('opacity', '1'));
    }

    function animate() {
      if (typeof global.anime !== 'function') {
        showFinal();
        return null;
      }
      reset();
      const tl = global.anime.timeline({ easing: 'easeOutExpo' });
      connectors.forEach((c, i) => {
        tl.add({ targets: c.el, x2: [c.x1, c.x2], duration: 720 }, 120 + i * 90);
      });
      tl.add({ targets: afterDots, opacity: [0, 1], duration: 400, delay: global.anime.stagger(40) }, 380);
      tl.add({ targets: deltaBadges, opacity: [0, 1], duration: 420, delay: global.anime.stagger(75) }, 520);
      return tl;
    }

    return { reset, animate, showFinal };
  }

  /* ------------------------------------------------------------------------
     4. Donut / Radial Distribution Chart
     ------------------------------------------------------------------------ */
  function buildDonutChart(container, cfg) {
    const data = cfg.data || [];
    const width = cfg.width || 560;
    const height = cfg.height || 260;
    const cx = 132;
    const cy = height / 2;
    const r = cfg.radius || 92;
    const strokeW = cfg.strokeWidth || 24;
    const circ = 2 * Math.PI * r;
    const total = data.reduce((acc, d) => acc + d.value, 0) || 1;

    const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'xMidYMid meet' });

    // Background track
    svgEl('circle', { cx, cy, r, fill: 'none', stroke: 'rgba(148,163,184,0.12)', 'stroke-width': strokeW }, svg);

    const arcs = [];
    let accOffset = 0;

    data.forEach((d, idx) => {
      const frac = d.value / total;
      const segLen = Math.max(2, frac * circ - 4);
      const colorObj = resolveColor(d.color || ['emerald', 'sapphire', 'amethyst', 'gold', 'ruby'][idx % 5]);

      const circle = svgEl(
        'circle',
        {
          cx,
          cy,
          r,
          fill: 'none',
          stroke: colorObj.solid,
          'stroke-width': strokeW,
          'stroke-linecap': 'butt',
          'stroke-dasharray': `0 ${circ}`,
          'stroke-dashoffset': -accOffset,
          transform: `rotate(-90 ${cx} ${cy})`
        },
        svg
      );
      arcs.push({ el: circle, segLen, circ });
      accOffset += frac * circ;

      // Right-hand legend
      const ly = Math.max(34, cy - ((data.length - 1) * 44) / 2 + idx * 44);
      svgEl('rect', { x: 274, y: ly - 10, width: 12, height: 12, rx: 3, fill: colorObj.solid }, svg);
      const tLbl = svgEl('text', { x: 296, y: ly, fill: '#f8fafc', 'font-family': 'var(--font-sans)', 'font-size': 15.5, 'font-weight': 600 }, svg);
      tLbl.textContent = d.label;

      const pct = ((d.value / total) * 100).toFixed(1);
      const tVal = svgEl('text', { x: 296, y: ly + 18, fill: '#94a3b8', 'font-family': 'var(--font-mono)', 'font-size': 13 }, svg);
      tVal.textContent = `${d.value.toLocaleString('en-US')} (${pct}%)`;
    });

    // Center readout
    if (cfg.centerValue !== undefined) {
      const cv = svgEl('text', { x: cx, y: cy + 4, 'text-anchor': 'middle', fill: '#f8fafc', 'font-family': 'var(--font-display)', 'font-size': 32, 'font-weight': 700 }, svg);
      cv.textContent = cfg.centerValue;
    }
    if (cfg.centerLabel) {
      const cl = svgEl('text', { x: cx, y: cy + 26, 'text-anchor': 'middle', fill: '#94a3b8', 'font-family': 'var(--font-mono)', 'font-size': 12.5 }, svg);
      cl.textContent = cfg.centerLabel;
    }

    container.innerHTML = '';
    container.appendChild(svg);

    function reset() {
      arcs.forEach((a) => a.el.setAttribute('stroke-dasharray', `0 ${a.circ}`));
    }

    function showFinal() {
      arcs.forEach((a) => a.el.setAttribute('stroke-dasharray', `${a.segLen} ${a.circ}`));
    }

    function animate() {
      if (typeof global.anime !== 'function') {
        showFinal();
        return null;
      }
      reset();
      const tl = global.anime.timeline({ easing: 'easeOutExpo' });
      arcs.forEach((a, i) => {
        const obj = { len: 0 };
        tl.add(
          {
            targets: obj,
            len: [0, a.segLen],
            duration: 850,
            update: function () {
              a.el.setAttribute('stroke-dasharray', `${obj.len.toFixed(2)} ${a.circ}`);
            }
          },
          100 + i * 110
        );
      });
      return tl;
    }

    return { reset, animate, showFinal };
  }

  /**
   * Public render API: mounts a chart into `container` and attaches lifecycle hooks.
   */
  function render(container, config) {
    if (!container || !config) return null;
    let chart = null;

    switch (config.type) {
      case 'horizontalBar':
        chart = buildHorizontalBar(container, config);
        break;
      case 'verticalBar':
      case 'groupedBar':
        chart = buildGroupedBar(container, config);
        break;
      case 'delta':
        chart = buildDeltaChart(container, config);
        break;
      case 'donut':
        chart = buildDonutChart(container, config);
        break;
      default:
        console.warn('[GemDeck.Charts] Unknown chart type:', config.type);
        return null;
    }

    container.setAttribute('data-gem-chart-mounted', 'true');
    container.__gemChart = chart;
    // Start in completed state so overview thumbnails & static print are crisp;
    // Animations.prepareSlide() resets right before live slide entry.
    if (typeof chart.showFinal === 'function') chart.showFinal();
    return chart;
  }

  /**
   * Auto-mount any declarative <div data-chart='...'> inside a slide element.
   */
  function mountDeclarative(rootEl) {
    if (!rootEl) return;
    const nodes = rootEl.querySelectorAll('[data-chart]');
    nodes.forEach((el) => {
      if (el.getAttribute('data-gem-chart-mounted') === 'true') return;
      try {
        const cfg = JSON.parse(el.getAttribute('data-chart'));
        render(el, cfg);
      } catch (err) {
        console.error('[GemDeck.Charts] Invalid data-chart JSON:', err);
      }
    });
  }

  GemDeck.Charts = {
    render,
    mountDeclarative,
    PALETTE
  };
})(window);
