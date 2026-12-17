/* ==========================================================================
   GEMSTONE PRESENTATION — Anime.js Choreography & Transition Engine
   Refined, executive motion (~440ms easeOutExpo), zero jitter on rapid nav
   ========================================================================== */

(function (global) {
  'use strict';

  const GemDeck = (global.GemDeck = global.GemDeck || {});

  const slideInstances = new WeakMap();
  let activeTransitions = [];

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasAnime() {
    return typeof global.anime === 'function' && !reducedMotion;
  }

  function trackInstance(slideEl, instance) {
    if (!slideEl || !instance) return;
    let list = slideInstances.get(slideEl);
    if (!list) {
      list = [];
      slideInstances.set(slideEl, list);
    }
    list.push(instance);
  }

  function killSlideAnimations(slideEl) {
    if (!slideEl) return;
    const list = slideInstances.get(slideEl);
    if (list && list.length) {
      for (let i = 0; i < list.length; i++) {
        try {
          if (typeof list[i].pause === 'function') list[i].pause();
        } catch (_) {}
      }
      list.length = 0;
    }
    if (typeof global.anime === 'function') {
      const targets = slideEl.querySelectorAll('[data-anim], [data-anim="stagger"] > *');
      if (targets.length) global.anime.remove(targets);
    }
  }

  function killTransitions(allSlides) {
    if (activeTransitions.length) {
      for (let i = 0; i < activeTransitions.length; i++) {
        try {
          activeTransitions[i].pause();
        } catch (_) {}
      }
      activeTransitions.length = 0;
    }
    if (typeof global.anime === 'function' && allSlides && allSlides.length) {
      global.anime.remove(allSlides);
    }
  }

  function formatNumber(val, decimals, prefix, suffix, useLocale) {
    const fixed = decimals > 0 ? Number(val).toFixed(decimals) : Math.round(val).toString();
    let str = fixed;
    if (useLocale) {
      const parts = fixed.split('.');
      parts[0] = Number(parts[0]).toLocaleString('en-US');
      str = parts.join('.');
    }
    return `${prefix}${str}${suffix}`;
  }

  function getSvgDrawableTargets(el) {
    const tag = el.tagName ? el.tagName.toLowerCase() : '';
    if (['path', 'line', 'polyline', 'polygon', 'rect', 'circle', 'ellipse'].includes(tag)) {
      return [el];
    }
    return Array.from(el.querySelectorAll('path, line, polyline, polygon, rect, circle, ellipse'));
  }

  function getPathLengthSafe(svgEl) {
    if (typeof global.anime === 'function' && typeof global.anime.setDashoffset === 'function') {
      try {
        return global.anime.setDashoffset(svgEl);
      } catch (_) {}
    }
    if (typeof svgEl.getTotalLength === 'function') {
      try {
        return svgEl.getTotalLength();
      } catch (_) {}
    }
    return 300;
  }

  /**
   * Put all animated elements on a slide into their pre-entrance state
   * so there is never a flash before choreography starts.
   */
  function prepareSlide(slideEl) {
    if (!slideEl) return;
    killSlideAnimations(slideEl);

    if (!hasAnime()) {
      showFinalState(slideEl);
      return;
    }

    const animEls = slideEl.querySelectorAll('[data-anim]');
    animEls.forEach((el) => {
      const type = el.getAttribute('data-anim');

      switch (type) {
        case 'fade-up':
          el.style.opacity = '0';
          el.style.transform = 'translateY(18px)';
          break;
        case 'fade-down':
          el.style.opacity = '0';
          el.style.transform = 'translateY(-16px)';
          break;
        case 'fade-left':
          el.style.opacity = '0';
          el.style.transform = 'translateX(22px)';
          break;
        case 'fade-right':
          el.style.opacity = '0';
          el.style.transform = 'translateX(-22px)';
          break;
        case 'fade-in':
          el.style.opacity = '0';
          el.style.transform = '';
          break;
        case 'scale-in':
          el.style.opacity = '0';
          el.style.transform = 'scale(0.95)';
          break;
        case 'stagger': {
          const children = Array.from(el.children);
          children.forEach((child) => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(16px)';
          });
          break;
        }
        case 'reveal-wipe':
          el.style.opacity = '0.2';
          el.style.clipPath = 'inset(0 100% 0 0)';
          el.style.webkitClipPath = 'inset(0 100% 0 0)';
          break;
        case 'bar':
          el.style.width = '0%';
          break;
        case 'counter': {
          const from = parseFloat(el.getAttribute('data-from') || '0');
          const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const useLocale = el.getAttribute('data-locale') !== 'false';
          el.textContent = formatNumber(from, decimals, prefix, suffix, useLocale);
          break;
        }
        case 'draw-svg': {
          const shapes = getSvgDrawableTargets(el);
          shapes.forEach((shape) => {
            const len = getPathLengthSafe(shape);
            shape.setAttribute('data-gem-dashlen', String(len));
            shape.style.strokeDasharray = `${len}`;
            shape.style.strokeDashoffset = `${len}`;
            shape.style.opacity = '0.2';
          });
          break;
        }
        case 'pulse-node':
          el.style.opacity = '0.88';
          break;
        default:
          break;
      }
    });

    // Reset mounted charts cleanly before slide enters
    const chartMounts = slideEl.querySelectorAll('[data-gem-chart-mounted="true"]');
    chartMounts.forEach((mount) => {
      if (mount.__gemChart && typeof mount.__gemChart.reset === 'function') {
        mount.__gemChart.reset();
      }
    });
  }

  /**
   * Execute crisp executive slide-to-slide transition.
   */
  function transitionSlides(outgoingEl, incomingEl, direction, allSlides) {
    killTransitions(allSlides);

    const dir = direction >= 0 ? 1 : -1;

    // Cleanly hide every other slide
    if (allSlides) {
      allSlides.forEach((s) => {
        if (s !== outgoingEl && s !== incomingEl) {
          s.classList.remove('is-active', 'is-exiting');
          s.style.opacity = '0';
          s.style.transform = '';
        }
      });
    }

    if (!hasAnime()) {
      if (outgoingEl && outgoingEl !== incomingEl) {
        outgoingEl.classList.remove('is-active', 'is-exiting');
        outgoingEl.style.opacity = '0';
        outgoingEl.style.transform = '';
      }
      if (incomingEl) {
        incomingEl.classList.add('is-active');
        incomingEl.classList.remove('is-exiting');
        incomingEl.style.opacity = '1';
        incomingEl.style.transform = 'none';
      }
      return;
    }

    if (outgoingEl && outgoingEl !== incomingEl) {
      killSlideAnimations(outgoingEl);
      outgoingEl.classList.remove('is-active');
      outgoingEl.classList.add('is-exiting');

      const outAnim = global.anime({
        targets: outgoingEl,
        opacity: [1, 0],
        translateX: [0, -dir * 18],
        scale: [1, 0.994],
        duration: 340,
        easing: 'easeOutCubic',
        complete: function () {
          outgoingEl.classList.remove('is-exiting');
          outgoingEl.style.transform = '';
          outgoingEl.style.opacity = '0';
        }
      });
      activeTransitions.push(outAnim);
    }

    if (incomingEl) {
      incomingEl.classList.remove('is-exiting');
      incomingEl.classList.add('is-active');

      const inAnim = global.anime({
        targets: incomingEl,
        opacity: [0, 1],
        translateX: [dir * 18, 0],
        scale: [0.995, 1],
        duration: 460,
        easing: 'easeOutExpo',
        complete: function () {
          incomingEl.style.transform = '';
          incomingEl.style.opacity = '1';
        }
      });
      activeTransitions.push(inAnim);
    }
  }

  /**
   * Run all choreographed per-slide entrance animations.
   */
  function enterSlide(slideEl) {
    if (!slideEl) return;

    if (!hasAnime()) {
      showFinalState(slideEl);
      return;
    }

    const animEls = slideEl.querySelectorAll('[data-anim]');
    animEls.forEach((el, idx) => {
      const type = el.getAttribute('data-anim');
      const delay = el.hasAttribute('data-delay')
        ? parseInt(el.getAttribute('data-delay'), 10)
        : Math.min(90 + idx * 45, 380);
      const duration = el.hasAttribute('data-duration')
        ? parseInt(el.getAttribute('data-duration'), 10)
        : 580;

      let inst = null;

      switch (type) {
        case 'fade-up':
          inst = global.anime({
            targets: el,
            opacity: [0, 1],
            translateY: [18, 0],
            duration: duration,
            delay: delay,
            easing: 'easeOutExpo'
          });
          break;

        case 'fade-down':
          inst = global.anime({
            targets: el,
            opacity: [0, 1],
            translateY: [-16, 0],
            duration: duration,
            delay: delay,
            easing: 'easeOutExpo'
          });
          break;

        case 'fade-left':
          inst = global.anime({
            targets: el,
            opacity: [0, 1],
            translateX: [22, 0],
            duration: duration,
            delay: delay,
            easing: 'easeOutExpo'
          });
          break;

        case 'fade-right':
          inst = global.anime({
            targets: el,
            opacity: [0, 1],
            translateX: [-22, 0],
            duration: duration,
            delay: delay,
            easing: 'easeOutExpo'
          });
          break;

        case 'fade-in':
          inst = global.anime({
            targets: el,
            opacity: [0, 1],
            duration: duration,
            delay: delay,
            easing: 'easeOutQuad'
          });
          break;

        case 'scale-in':
          inst = global.anime({
            targets: el,
            opacity: [0, 1],
            scale: [0.95, 1],
            duration: duration,
            delay: delay,
            easing: 'easeOutExpo'
          });
          break;

        case 'stagger': {
          const children = Array.from(el.children);
          const step = parseInt(el.getAttribute('data-stagger') || '75', 10);
          if (children.length) {
            inst = global.anime({
              targets: children,
              opacity: [0, 1],
              translateY: [16, 0],
              duration: duration,
              delay: global.anime.stagger(step, { start: delay }),
              easing: 'easeOutExpo'
            });
          }
          break;
        }

        case 'reveal-wipe': {
          const obj = { pct: 100 };
          inst = global.anime({
            targets: obj,
            pct: [100, 0],
            duration: el.hasAttribute('data-duration') ? duration : 720,
            delay: delay,
            easing: 'easeOutExpo',
            begin: function () {
              el.style.opacity = '1';
            },
            update: function () {
              const clip = `inset(0 ${obj.pct.toFixed(2)}% 0 0)`;
              el.style.clipPath = clip;
              el.style.webkitClipPath = clip;
            },
            complete: function () {
              el.style.clipPath = 'inset(0 0% 0 0)';
              el.style.webkitClipPath = 'inset(0 0% 0 0)';
            }
          });
          break;
        }

        case 'bar': {
          const targetVal = el.getAttribute('data-value') || '0%';
          inst = global.anime({
            targets: el,
            width: ['0%', targetVal],
            duration: el.hasAttribute('data-duration') ? duration : 820,
            delay: delay,
            easing: 'easeOutExpo'
          });
          break;
        }

        case 'counter': {
          const from = parseFloat(el.getAttribute('data-from') || '0');
          const to = parseFloat(el.getAttribute('data-to') || '0');
          const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const useLocale = el.getAttribute('data-locale') !== 'false';
          const counterDelay = Math.min(delay, 180);
          const counterDuration = el.hasAttribute('data-duration') ? duration : 680;
          const tracker = { val: from };
          inst = global.anime({
            targets: tracker,
            val: [from, to],
            duration: counterDuration,
            delay: counterDelay,
            easing: 'easeOutExpo',
            update: function () {
              el.textContent = formatNumber(tracker.val, decimals, prefix, suffix, useLocale);
            },
            complete: function () {
              el.textContent = formatNumber(to, decimals, prefix, suffix, useLocale);
            }
          });
          break;
        }

        case 'draw-svg': {
          const shapes = getSvgDrawableTargets(el);
          const step = parseInt(el.getAttribute('data-stagger') || '65', 10);
          if (shapes.length) {
            inst = global.anime({
              targets: shapes,
              strokeDashoffset: [
                function (target) {
                  return parseFloat(target.getAttribute('data-gem-dashlen') || getPathLengthSafe(target));
                },
                0
              ],
              opacity: [0.2, 1],
              duration: el.hasAttribute('data-duration') ? duration : 900,
              delay: global.anime.stagger(step, { start: delay }),
              easing: 'easeInOutSine'
            });
          }
          break;
        }

        case 'pulse-node': {
          inst = global.anime({
            targets: el,
            opacity: [0.82, 1],
            scale: [1, 1.028],
            duration: 1650,
            delay: delay,
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
          });
          break;
        }

        default:
          break;
      }

      if (inst) trackInstance(slideEl, inst);
    });

    // Trigger pure SVG charts on this slide
    const chartMounts = slideEl.querySelectorAll('[data-gem-chart-mounted="true"]');
    chartMounts.forEach((mount) => {
      if (mount.__gemChart && typeof mount.__gemChart.animate === 'function') {
        const chartInst = mount.__gemChart.animate();
        if (chartInst) trackInstance(slideEl, chartInst);
      }
    });

    // Trigger subtle Before/After demo sweep if present
    const sliders = slideEl.querySelectorAll('.ba-slider');
    sliders.forEach((slider) => {
      if (slider.__gemSlider && typeof slider.__gemSlider.playDemoSweep === 'function') {
        const sweepInst = slider.__gemSlider.playDemoSweep();
        if (sweepInst) trackInstance(slideEl, sweepInst);
      }
    });
  }

  /**
   * Immediately snap every animated element, counter, bar, SVG path, and chart
   * on a slide to its final completed visible state (Print / Overview / Instant).
   */
  function showFinalState(slideEl) {
    if (!slideEl) return;
    killSlideAnimations(slideEl);

    const animEls = slideEl.querySelectorAll('[data-anim]');
    animEls.forEach((el) => {
      const type = el.getAttribute('data-anim');
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.clipPath = 'none';
      el.style.webkitClipPath = 'none';

      if (type === 'stagger') {
        Array.from(el.children).forEach((child) => {
          child.style.opacity = '1';
          child.style.transform = 'none';
        });
      } else if (type === 'bar') {
        el.style.width = el.getAttribute('data-value') || '0%';
      } else if (type === 'counter') {
        const to = parseFloat(el.getAttribute('data-to') || '0');
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const useLocale = el.getAttribute('data-locale') !== 'false';
        el.textContent = formatNumber(to, decimals, prefix, suffix, useLocale);
      } else if (type === 'draw-svg') {
        getSvgDrawableTargets(el).forEach((shape) => {
          shape.style.strokeDashoffset = '0';
          shape.style.opacity = '1';
        });
      }
    });

    const chartMounts = slideEl.querySelectorAll('[data-gem-chart-mounted="true"]');
    chartMounts.forEach((mount) => {
      if (mount.__gemChart && typeof mount.__gemChart.showFinal === 'function') {
        mount.__gemChart.showFinal();
      }
    });
  }

  function resetSlide(slideEl) {
    killSlideAnimations(slideEl);
  }

  GemDeck.Animations = {
    prepareSlide,
    transitionSlides,
    enterSlide,
    showFinalState,
    resetSlide,
    killTransitions,
    formatNumber
  };
})(window);
