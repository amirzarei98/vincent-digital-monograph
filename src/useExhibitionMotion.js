import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  PALETTE_TOKENS,
  SECTION_ORDER,
  STAGE_PALETTES,
  formatColor,
  paletteToChannels,
  setThemeColor,
} from './palette.js';

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = 56;

export function useExhibitionMotion() {
  const lenisRef = useRef(null);
  const [activeSection, setActiveSection] = useState('chronicles');

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = reduceQuery.matches;

    const channels = paletteToChannels(STAGE_PALETTES.chronicles);
    const paint = () => {
      PALETTE_TOKENS.forEach((token) => {
        root.style.setProperty(token, formatColor(channels[token]));
      });
    };
    const paintInstant = (id) => {
      const target = paletteToChannels(STAGE_PALETTES[id]);
      PALETTE_TOKENS.forEach((token) => {
        Object.assign(channels[token], target[token]);
      });
      paint();
    };

    paint();

    const blend = (fromId, toId, progress) => {
      const from = paletteToChannels(STAGE_PALETTES[fromId]);
      const to = paletteToChannels(STAGE_PALETTES[toId]);
      PALETTE_TOKENS.forEach((token) => {
        const a = from[token];
        const b = to[token];
        root.style.setProperty(
          token,
          formatColor({
            r: a.r + (b.r - a.r) * progress,
            g: a.g + (b.g - a.g) * progress,
            b: a.b + (b.b - a.b) * progress,
            a: a.a + (b.a - a.a) * progress,
          }),
        );
      });
    };

    let lenis = null;
    let tick = null;
    let parallaxMatch = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      SECTION_ORDER.forEach((id, index) => {
        const section = document.getElementById(id);
        if (!section) return;

        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (!self.isActive) return;
            setActiveSection(id);
            if (reduced) paintInstant(id);
          },
        });

        if (reduced || index === 0) return;

        const previousId = SECTION_ORDER[index - 1];
        const driver = { t: 0 };
        const transition = gsap.fromTo(
          driver,
          { t: 0 },
          {
            t: 1,
            duration: 1,
            ease: 'none',
            paused: true,
            immediateRender: false,
            onUpdate: () => {
              if (driver.t <= 0.0001) return;
              blend(previousId, id, Math.min(1, driver.t));
            },
          },
        );

        ScrollTrigger.create({
          trigger: section,
          start: 'top 82%',
          end: 'top 28%',
          scrub: 0.8,
          animation: transition,
        });
      });

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          root.style.setProperty('--scroll-progress', self.progress.toFixed(4));
        },
      });

      const header = document.querySelector('.site-header');
      if (header) {
        ScrollTrigger.create({
          start: 120,
          end: 'max',
          onToggle: (self) => header.classList.toggle('is-condensed', self.isActive),
        });
      }

      const parallax = gsap.matchMedia();
      parallaxMatch = parallax;
      parallax.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const plates = gsap.utils.toArray('.chapter-plates .plate:nth-child(2)');
        plates.forEach((plate) => {
          gsap.fromTo(
            plate,
            { y: 26 },
            {
              y: -26,
              ease: 'none',
              scrollTrigger: {
                trigger: plate,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        const hero = document.querySelector('.hero');
        const layers = hero ? gsap.utils.toArray('[data-depth]', hero) : [];
        const canvasFloat = hero?.querySelector('.hero-canvas-float');
        const shimmer = hero?.querySelector('.hero-light-shimmer');
        const canvasActive = Boolean(
          canvasFloat &&
            shimmer &&
            window.matchMedia('(pointer: fine)').matches,
        );

        if (!hero || (layers.length === 0 && !canvasActive)) return undefined;

        const setters = layers.map((layer) => ({
          element: layer,
          depth: Number(layer.dataset.depth || 1),
          x: gsap.quickTo(layer, 'x', { duration: 0.7, ease: 'power2.out' }),
          y: gsap.quickTo(layer, 'y', { duration: 0.7, ease: 'power2.out' }),
        }));

        let canvasX = null;
        let canvasY = null;
        let lightX = null;
        let lightY = null;
        if (canvasActive) {
          gsap.set(shimmer, { '--mx': 0, '--my': 0 });
          canvasX = gsap.quickTo(canvasFloat, 'x', {
            duration: 1.5,
            ease: 'power3.out',
          });
          canvasY = gsap.quickTo(canvasFloat, 'y', {
            duration: 1.5,
            ease: 'power3.out',
          });
          lightX = gsap.quickTo(shimmer, '--mx', {
            duration: 1.4,
            ease: 'power3.out',
          });
          lightY = gsap.quickTo(shimmer, '--my', {
            duration: 1.4,
            ease: 'power3.out',
          });
        }

        const onMove = (event) => {
          const bounds = hero.getBoundingClientRect();
          const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
          const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
          setters.forEach((setter) => {
            setter.x(gsap.utils.clamp(-10, 10, nx * 10 * setter.depth));
            setter.y(gsap.utils.clamp(-10, 10, ny * 10 * setter.depth));
          });
          if (canvasActive) {
            canvasX(gsap.utils.clamp(-5, 5, nx * 10));
            canvasY(gsap.utils.clamp(-3.5, 3.5, ny * 7));
            lightX(gsap.utils.clamp(-50, 50, nx * 100));
            lightY(gsap.utils.clamp(-50, 50, ny * 100));
          }
        };

        const onLeave = () => {
          setters.forEach((setter) => {
            setter.x(0);
            setter.y(0);
          });
          if (canvasActive) {
            canvasX(0);
            canvasY(0);
            lightX(0);
            lightY(0);
          }
        };

        hero.addEventListener('pointermove', onMove);
        hero.addEventListener('pointerleave', onLeave);

        return () => {
          hero.removeEventListener('pointermove', onMove);
          hero.removeEventListener('pointerleave', onLeave);
          setters.forEach((setter) => {
            gsap.killTweensOf(setter.element);
            gsap.set(setter.element, { clearProps: 'transform' });
          });
          if (canvasActive) {
            gsap.killTweensOf([canvasFloat, shimmer]);
            gsap.set(canvasFloat, { clearProps: 'transform' });
            gsap.set(shimmer, { clearProps: '--mx,--my' });
          }
        };
      });

      if (!reduced) {
        gsap.utils.toArray('.plate--starry-night').forEach((plate) => {
          gsap.fromTo(
            plate,
            { scale: 1.03 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: plate,
                start: 'top bottom',
                end: 'center center',
                scrub: true,
              },
            },
          );
        });
      }

      document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
        window.dispatchEvent(new Event('vincent:refresh'));
      });
    });

    return () => {
      parallaxMatch?.revert();
      context.revert();
      if (lenis) {
        if (tick) gsap.ticker.remove(tick);
        lenisRef.current = null;
        lenis.destroy();
      }
    };
  }, []);

  const scrollTo = useCallback((target) => {
    const lenis = lenisRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target, { duration: 1.15 });
      else window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }

    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;

    if (lenis) {
      lenis.scrollTo(element, { offset: -HEADER_OFFSET - 24, duration: 1.15 });
      return;
    }

    element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const jumpTo = useCallback((target) => {
    const lenis = lenisRef.current;

    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else window.scrollTo(0, target);
      return;
    }

    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;
    const top = window.scrollY + element.getBoundingClientRect().top - HEADER_OFFSET - 24;

    if (lenis) lenis.scrollTo(top, { immediate: true });
    else window.scrollTo(0, top);
  }, []);

  const refresh = useCallback(() => {
    ScrollTrigger.refresh();
    window.dispatchEvent(new Event('vincent:refresh'));
  }, []);

  const setScrollLocked = useCallback((locked) => {
    document.documentElement.classList.toggle('is-inspecting', locked);
    if (!lenisRef.current) return;
    if (locked) lenisRef.current.stop();
    else lenisRef.current.start();
  }, []);

  useEffect(() => {
    const stage = STAGE_PALETTES[activeSection] ?? STAGE_PALETTES.chronicles;
    setThemeColor(stage['--bg-canvas']);
  }, [activeSection]);

  return { activeSection, scrollTo, jumpTo, refresh, setScrollLocked };
}
