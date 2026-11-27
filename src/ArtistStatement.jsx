import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { localizeDigits, useI18n } from './i18n.jsx';
import { STATEMENT_DATA } from './data/exhibitionData.js';
import { applyPaletteTokens, setThemeColor } from './palette.js';

export default function ArtistStatement({ onNavigate, navIntent, onNavHandled }) {
  const { language, t } = useI18n();
  const reduceMotion = useReducedMotion();
  const lenisRef = useRef(null);
  const [selectedId, setSelectedId] = useState(STATEMENT_DATA.colorPairs[0].id);
  const selected =
    STATEMENT_DATA.colorPairs.find((pair) => pair.id === selectedId) ??
    STATEMENT_DATA.colorPairs[0];
  const quoteOpen = language === 'fa' ? '«' : '“';
  const quoteClose = language === 'fa' ? '»' : '”';
  const bridgeArrow = language === 'fa' ? '↖' : '↗';
  const cardTransition = {
    duration: reduceMotion ? 0.01 : 0.28,
    ease: [0.22, 1, 0.36, 1],
  };

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add('is-statement');
    applyPaletteTokens(STATEMENT_DATA.palette);
    setThemeColor(STATEMENT_DATA.palette['--bg-canvas']);
    window.scrollTo(0, 0);

    let lenis = null;
    let frame = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      const tick = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      lenisRef.current = null;
      lenis?.destroy();
      root.classList.remove('is-statement');
    };
  }, []);

  useEffect(() => {
    if (!navIntent || navIntent.view !== 'statement') return undefined;
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.15 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    onNavHandled(navIntent.id);
    return undefined;
  }, [navIntent, onNavHandled]);

  return (
    <main className="statement-page" id="statement" aria-labelledby="statement-title">
      <div className="statement-inner">
        <header className="statement-masthead">
          <p className="statement-kicker">{t.statementKicker}</p>
          <p className="statement-subtitle">{t.statementSubtitle}</p>
        </header>

        <section className="statement-manifesto" aria-labelledby="statement-title">
          <figure className="statement-portrait">
            <div
              className="statement-portrait-frame"
              style={{ aspectRatio: STATEMENT_DATA.portrait.aspectRatio }}
            >
              <img
                src={STATEMENT_DATA.portrait.src}
                alt={STATEMENT_DATA.portrait.alt[language]}
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="statement-portrait-caption">
              {STATEMENT_DATA.portrait.caption[language]}
            </figcaption>
          </figure>

          <div className="statement-manifesto-copy">
            <p className="statement-section-label">I</p>
            <h1 id="statement-title" className="statement-quote">
              {quoteOpen}
              {STATEMENT_DATA.manifesto.quote[language]}
              {quoteClose}
            </h1>
            <p className="statement-study-hex">
              {STATEMENT_DATA.manifesto.citation[language]}
            </p>
            <p className="statement-reflection">
              {STATEMENT_DATA.manifesto.reflection[language]}
            </p>
          </div>
        </section>

        <section
          className="statement-section statement-section--principles"
          aria-labelledby="statement-principles-title"
        >
          <div className="statement-section-head">
            <p className="statement-section-label">II</p>
            <h2 id="statement-principles-title">
              {t.statementPrinciplesTitle}
              <span className="period">.</span>
            </h2>
          </div>
          <div className="statement-principles">
            {STATEMENT_DATA.principles.map((principle) => (
              <article className="statement-principle" key={principle.index}>
                <p className="statement-principle-index">
                  {localizeDigits(principle.index, language)}
                </p>
                <h3>{principle.title[language]}</h3>
                <p>
                  {principle.body[language]}
                  <br />
                  <span className="statement-study-hex">{principle.citation[language]}</span>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="statement-section statement-section--colour"
          aria-labelledby="statement-colour-title"
        >
          <div className="statement-section-head">
            <p className="statement-section-label">III</p>
            <h2 id="statement-colour-title">
              {t.statementColorTitle}
              <span className="period">.</span>
            </h2>
          </div>
          <p className="statement-colour-instruction">{t.statementColorInstruction}</p>

          <div className="statement-pairs" role="group" aria-label={t.statementColorTitle}>
            {STATEMENT_DATA.colorPairs.map((pair) => (
              <button
                className="statement-pair"
                type="button"
                key={pair.id}
                aria-pressed={pair.id === selected.id}
                onClick={() => setSelectedId(pair.id)}
              >
                <span className="statement-pair-swatches" aria-hidden="true">
                  <i style={{ background: pair.colors[0] }} />
                  <i style={{ background: pair.colors[1] }} />
                </span>
                <span className="statement-pair-label">{pair.label[language]}</span>
              </button>
            ))}
          </div>

          <div className="statement-study-shell" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="statement-study"
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={cardTransition}
              >
                <div className="statement-study-swatches">
                  {selected.colors.map((color, index) => (
                    <div className="statement-study-swatch" key={color}>
                      <span
                        className="statement-study-chip"
                        style={{ background: color }}
                        aria-hidden="true"
                      />
                      <span className="statement-study-name">
                        {selected.colorNames[index][language]}
                      </span>
                      <span className="statement-study-hex">{color}</span>
                    </div>
                  ))}
                </div>

                <div className="statement-study-copy">
                  <p className="statement-study-explanation">
                    {selected.explanation[language]}
                  </p>
                  <button
                    className="statement-study-action"
                    type="button"
                    onClick={() => onNavigate('exhibition', `#work-${selected.artworkId}`)}
                  >
                    {t.statementViewArtwork}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section
          className="statement-section statement-section--bridge"
          aria-labelledby="statement-bridge-title"
        >
          <div className="statement-section-head">
            <p className="statement-section-label">IV</p>
            <h2 id="statement-bridge-title">
              {t.statementBridgeTitle}
              <span className="period">.</span>
            </h2>
          </div>

          <div className="statement-bridge-links">
            <button
              className="statement-bridge-link"
              type="button"
              onClick={() => onNavigate('exhibition', '#atelier')}
            >
              <span className="statement-bridge-copy">
                <span className="statement-bridge-title">{t.statementAtelierTitle}</span>
                <span className="statement-bridge-note">{t.statementAtelierNote}</span>
              </span>
              <span className="statement-bridge-arrow" aria-hidden="true">
                {bridgeArrow}
              </span>
            </button>

            <button
              className="statement-bridge-link"
              type="button"
              onClick={() => onNavigate('biography')}
            >
              <span className="statement-bridge-copy">
                <span className="statement-bridge-title">{t.statementJournalTitle}</span>
                <span className="statement-bridge-note">{t.statementJournalNote}</span>
              </span>
              <span className="statement-bridge-arrow" aria-hidden="true">
                {bridgeArrow}
              </span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
