import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { localizeDigits, useI18n } from './i18n.jsx';
import { ARTWORK_BY_ID, BIOGRAPHY_DATA } from './data/exhibitionData.js';
import {
  applyPaletteTokens,
  BIOGRAPHY_PALETTE,
  setThemeColor,
} from './palette.js';
import Postmark from './Postmark.jsx';
import Signature from './Signature.jsx';

function ActRule({ numeral, page }) {
  return (
    <div className="bio-act-rule" aria-hidden="true">
      <span className="bio-act-rule-numeral">{numeral}.</span>
      <span className="bio-act-rule-line" />
      <span className="bio-act-rule-page">{page}</span>
    </div>
  );
}

function ActHead({ label, title, lead, id }) {
  return (
    <header className="bio-act-head">
      <div className="bio-act-heading">
        <p className="bio-act-label">{label}</p>
        <h2 id={id}>
          {title}
          <span className="period">.</span>
        </h2>
      </div>
      {lead ? <p className="bio-act-lead">{lead}</p> : null}
    </header>
  );
}

export default function Biography({ onBack, onBridgeToWork, navIntent, onNavHandled }) {
  const { language, t } = useI18n();
  const data = BIOGRAPHY_DATA;
  const [letterOpen, setLetterOpen] = useState(false);
  const [stampInView, setStampInView] = useState(false);
  const stampRef = useRef(null);
  const quoteOpen = language === 'fa' ? '«' : '“';
  const quoteClose = language === 'fa' ? '»' : '”';

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add('is-biography');
    applyPaletteTokens(BIOGRAPHY_PALETTE);
    setThemeColor(BIOGRAPHY_PALETTE['--bg-canvas']);
    window.scrollTo(0, 0);
    return () => root.classList.remove('is-biography');
  }, []);

  useEffect(() => {
    if (!navIntent || navIntent.view !== 'biography') return undefined;
    const frame = requestAnimationFrame(() => {
      if (navIntent.target) {
        const id = String(navIntent.target).replace(/^#/, '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      onNavHandled(navIntent.id);
    });
    return () => cancelAnimationFrame(frame);
  }, [navIntent, onNavHandled]);

  useEffect(() => {
    const node = stampRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStampInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bio-view" id="biography" aria-labelledby="bio-title">
      <header className="bio-hero">
        <p className="bio-kicker">
          <span className="bio-kicker-rule" aria-hidden="true" />
          {data.pageKicker[language]}
        </p>
        <h1 id="bio-title">
          {data.pageTitle[language]}
          <span className="period">.</span>
        </h1>
        <p className="bio-hero-lead">{data.pageLead[language]}</p>
      </header>

      <div className="bio-folio">
        <section className="bio-act bio-act--one" aria-labelledby="bio-act-one">
          <ActRule numeral="I" page={localizeDigits('01 / 04', language)} />
          <ActHead
            label={data.acts.one.label[language]}
            title={data.acts.one.title[language]}
            id="bio-act-one"
          />
          <div className="bio-act-one-grid">
            <figure className="bio-passepartout">
              <div className="bio-passepartout-mat">
                <div className="bio-passepartout-window">
                  <img
                    src={data.portrait.src}
                    width={data.portrait.width}
                    height={data.portrait.height}
                    alt={data.portrait.alt[language]}
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <figcaption className="bio-passepartout-caption">
                  <span>{data.portrait.plate[language]}</span>
                  <span>{data.portrait.caption[language]}</span>
                </figcaption>
              </div>
            </figure>

            <div className="bio-identity">
              <p className="bio-identity-name">{data.fullName[language]}</p>
              <p className="bio-identity-dates">{data.dates[language]}</p>
              <Signature className="bio-signature" />
              <div className="bio-body">
                {data.acts.one.body.map((paragraph) => (
                  <p key={paragraph.en}>{paragraph[language]}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bio-act bio-act--two" aria-labelledby="bio-act-two">
          <ActRule numeral="II" page={localizeDigits('02 / 04', language)} />
          <ActHead
            label={data.acts.two.label[language]}
            title={data.acts.two.title[language]}
            lead={data.acts.two.lead[language]}
            id="bio-act-two"
          />
          <div className="bio-stations">
            {data.stations.map((station) => (
              <article
                className={`bio-station bio-station--${station.tint}`}
                key={station.id}
                aria-labelledby={`bio-station-${station.id}`}
              >
                <div className="bio-station-rail">
                  <span className="bio-station-numeral">{station.roman}</span>
                  <span className="bio-station-range">{station.range[language]}</span>
                </div>

                <figure className="bio-station-media">
                  <div className="bio-station-frame">
                    <img
                      src={station.image.src}
                      width={station.image.width}
                      height={station.image.height}
                      alt={station.image.alt[language]}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="bio-station-caption">
                    <span className="bio-station-plate">
                      {station.image.plate[language]} · {station.image.caption[language]}
                    </span>
                  </figcaption>
                </figure>

                <div className="bio-station-copy">
                  <p className="bio-station-place">{station.place[language]}</p>
                  <h3 id={`bio-station-${station.id}`}>
                    {station.title[language]}
                    <span className="period">.</span>
                  </h3>
                  <p className="bio-story">{station.story[language]}</p>
                  <blockquote className="bio-quote">
                    <p>
                      {quoteOpen}
                      {station.letter.quote[language]}
                      {quoteClose}
                    </p>
                    <cite>{station.letter.source[language]}</cite>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="bio-act bio-act--three"
          id="letters-archive"
          aria-labelledby="bio-act-three"
        >
          <ActRule numeral="III" page={localizeDigits('03 / 04', language)} />
          <ActHead
            label={data.acts.three.label[language]}
            title={data.acts.three.title[language]}
            lead={data.acts.three.lead[language]}
            id="bio-act-three"
          />
          <div className="bio-theo">
            <div className="bio-theo-copy">
              <div className="bio-metrics">
                {data.theo.metrics.map((metric) => (
                  <div className="bio-metric" key={metric.value}>
                    <strong>{localizeDigits(metric.value, language)}</strong>
                    <span>{metric.label[language]}</span>
                  </div>
                ))}
              </div>
              <p className="bio-story">{data.theo.body[language]}</p>
            </div>

            <div className="bio-facsimile">
              <div className="bio-facsimile-head">
                <p className="bio-facsimile-label">{t.biographyArchiveLabel}</p>
                <div
                  ref={stampRef}
                  className={`bio-facsimile-stamp${stampInView ? ' is-stamped' : ''}`}
                >
                  <Postmark
                    mark={data.theo.facsimile.postmark}
                    language={language}
                    className="postmark--letters"
                  />
                </div>
              </div>
              <div
                className={`bio-facsimile-stage${letterOpen ? ' is-open' : ''}`}
                id="bio-letter-stage"
              >
                <img
                  src={data.theo.facsimile.src}
                  alt={data.theo.facsimile.alt[language]}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <button
                className="bio-facsimile-toggle"
                type="button"
                aria-expanded={letterOpen}
                aria-controls="bio-letter-stage"
                onClick={() => setLetterOpen((open) => !open)}
              >
                {letterOpen ? t.closeLetter : t.openLetter}
                <span aria-hidden="true">{letterOpen ? '↑' : '↓'}</span>
              </button>
              <p className="bio-facsimile-caption">{data.theo.facsimile.caption[language]}</p>
              <p className="bio-facsimile-note">{data.theo.facsimile.note[language]}</p>
            </div>
          </div>
        </section>

        <section className="bio-act bio-act--four" aria-labelledby="bio-act-four">
          <ActRule numeral="IV" page={localizeDigits('04 / 04', language)} />
          <ActHead
            label={data.acts.four.label[language]}
            title={data.acts.four.title[language]}
            lead={data.acts.four.lead[language]}
            id="bio-act-four"
          />
          <div className="bio-bridge">
            {data.bridge.map((entry) => {
              const artwork = ARTWORK_BY_ID[entry.artworkId];
              if (!artwork) return null;
              return (
                <button
                  className="bio-bridge-card"
                  type="button"
                  key={entry.artworkId}
                  onClick={() => onBridgeToWork(entry.artworkId)}
                  aria-label={`${t.viewInExhibition}: ${artwork.title[language]}`}
                >
                  <span
                    className="bio-bridge-media"
                    style={{ aspectRatio: `${artwork.aspectRatio}` }}
                  >
                    <img
                      src={artwork.displaySrc}
                      alt={`${artwork.title[language]} — ${artwork.medium[language]}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="bio-bridge-body">
                    <span className="bio-bridge-meta">
                      <span className="bio-bridge-title">{artwork.title[language]}</span>
                      <span className="bio-bridge-year">
                        {localizeDigits(artwork.year, language)}
                      </span>
                    </span>
                    <span className="bio-bridge-note">{entry.note[language]}</span>
                    <span className="bio-bridge-cta">
                      {t.viewInExhibition}
                      <span aria-hidden="true">{language === 'fa' ? '↖' : '↗'}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <footer className="bio-footer">
        <div className="bio-footer-copy">
          <p>{t.biographyFooterNote}</p>
          <button className="bio-footer-back" type="button" onClick={onBack}>
            {t.returnToExhibition}
            <span aria-hidden="true">↑</span>
          </button>
        </div>
        <Signature className="bio-footer-signature" />
      </footer>
    </main>
  );
}
