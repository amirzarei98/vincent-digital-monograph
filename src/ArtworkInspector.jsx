import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { localizeDigits, useI18n } from './i18n.jsx';
import { ARTWORK_POSTMARKS, INTERACTIVE_ARTWORKS } from './data/exhibitionData.js';
import Postmark from './Postmark.jsx';
import { morphElementPalette, paletteVarsFromArtwork } from './paletteMorph.js';

const LENS_SIZE = 180;
const LENS_ZOOM = 2.6;
const TOUCH_OFFSET = 75;

function StepIcon({ to }) {
  return (
    <svg className="step-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d={to === 'left' ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ArtworkInspector({ open, artwork, onOpenChange, onNavigateWork }) {
  const { t, language, direction } = useI18n();
  const [tab, setTab] = useState('canvas');
  const [loupe, setLoupe] = useState(false);
  const [loupeLoaded, setLoupeLoaded] = useState(false);
  const [loupeError, setLoupeError] = useState(false);
  const [lensVisible, setLensVisible] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [coarse] = useState(() => window.matchMedia('(pointer: coarse)').matches);

  const uid = useId();
  const modalRef = useRef(null);
  const paletteApplied = useRef(false);
  const frameRef = useRef(null);
  const lensRef = useRef(null);
  const scanRef = useRef(null);
  const scanCloseRef = useRef(null);
  const scanTriggerRef = useRef(null);
  const scanWasOpen = useRef(false);
  const lensPos = useRef({ x: 0.5, y: 0.5 });
  const canvasTabRef = useRef(null);
  const letterTabRef = useRef(null);

  const index = artwork ? INTERACTIVE_ARTWORKS.findIndex((item) => item.id === artwork.id) : -1;
  const position = index >= 0 ? index + 1 : 1;
  const counter = `${String(position).padStart(2, '0')} / ${String(INTERACTIVE_ARTWORKS.length).padStart(2, '0')}`;
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (!open || !artwork || !modalRef.current) return;
    morphElementPalette(
      modalRef.current,
      paletteVarsFromArtwork(artwork.complementaryPalette),
      { duration: reduce || !paletteApplied.current ? 0 : 0.5 },
    );
    paletteApplied.current = true;
  }, [open, artwork, reduce]);

  useEffect(() => {
    if (!open) paletteApplied.current = false;
  }, [open]);

  useEffect(() => {
    setTab('canvas');
    setLoupe(false);
    setLoupeLoaded(false);
    setLoupeError(false);
    setLensVisible(false);
    setScanOpen(false);
    lensPos.current = { x: 0.5, y: 0.5 };
  }, [artwork?.id]);

  useEffect(() => {
    if (!open || !loupe || !artwork || loupeLoaded) return undefined;
    let cancelled = false;
    setLoupeError(false);
    const image = new Image();
    image.src = artwork.loupe4kSrc;
    image
      .decode()
      .then(() => {
        if (!cancelled) setLoupeLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setLoupeError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, loupe, artwork, loupeLoaded]);

  useEffect(() => {
    if (scanOpen) {
      scanWasOpen.current = true;
      scanCloseRef.current?.focus();
    } else if (scanWasOpen.current) {
      scanWasOpen.current = false;
      scanTriggerRef.current?.focus();
    }
  }, [scanOpen]);

  if (!artwork) return null;

  const title = artwork.title[language];
  const year = localizeDigits(artwork.year, language);
  const comma = language === 'fa' ? '،' : ',';
  const loupeLoading = loupe && !loupeLoaded && !loupeError;
  const loupeSrc = artwork.loupe4kSrc;

  const applyLens = (nx, ny) => {
    const frame = frameRef.current;
    const lens = lensRef.current;
    if (!frame || !lens) return;
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const ratioX = Math.min(1, Math.max(0, nx));
    const ratioY = Math.min(1, Math.max(0, ny));
    const x = ratioX * rect.width;
    const y = ratioY * rect.height;
    const radius = LENS_SIZE / 2;
    const offsetY = coarse ? TOUCH_OFFSET : 0;

    lensPos.current = { x: ratioX, y: ratioY };
    lens.style.transform = `translate3d(${x - radius}px, ${y - radius - offsetY}px, 0)`;
    lens.style.backgroundSize = `${rect.width * LENS_ZOOM}px ${rect.height * LENS_ZOOM}px`;
    lens.style.backgroundPosition = `${radius - x * LENS_ZOOM}px ${radius - y * LENS_ZOOM}px`;
  };

  const moveLens = (clientX, clientY) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    applyLens(
      (clientX - rect.left) / rect.width,
      (clientY - rect.top) / rect.height,
    );
  };

  const handleStageKeyDown = (event) => {
    if (!loupe || !loupeLoaded) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    const step = (event.shiftKey ? 12 : 5) / 100;
    const dx =
      event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
    const dy =
      event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0;
    setLensVisible(true);
    applyLens(lensPos.current.x + dx, lensPos.current.y + dy);
  };

  const handlePointerDown = (event) => {
    if (!loupeLoaded) return;
    if (coarse) event.currentTarget.setPointerCapture?.(event.pointerId);
    setLensVisible(true);
    moveLens(event.clientX, event.clientY);
  };

  const handlePointerMove = (event) => {
    if (!loupeLoaded) return;
    if (coarse && event.pointerType === 'touch' && !event.buttons) return;
    setLensVisible(true);
    moveLens(event.clientX, event.clientY);
  };

  const handlePointerLeave = () => {
    if (coarse) return;
    setLensVisible(false);
  };

  const handlePointerUp = () => {
    if (coarse) setLensVisible(false);
  };

  const handleContentKeyDown = (event) => {
    if (scanOpen) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (
      event.target.closest?.(
        'button, a, input, textarea, select, [role="tab"], [role="tablist"]',
      )
    ) {
      return;
    }
    event.preventDefault();
    const forward = event.key === (direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    onNavigateWork(forward ? 1 : -1);
  };

  const handleTabKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    const next = tab === 'canvas' ? 'letter' : 'canvas';
    setTab(next);
    if (next === 'canvas') canvasTabRef.current?.focus();
    else letterTabRef.current?.focus();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className="inspector-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.22 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              onKeyDown={handleContentKeyDown}
              onEscapeKeyDown={(event) => {
                if (scanOpen) {
                  event.preventDefault();
                  setScanOpen(false);
                }
              }}
            >
              <motion.div
                className="inspector"
                data-artwork-modal
                ref={modalRef}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <header
                  className="inspector-bar"
                  inert={scanOpen ? true : undefined}
                >
                  <span className="inspector-counter" aria-hidden="true">
                    {localizeDigits(counter, language)}
                  </span>
                  <Dialog.Title className="inspector-heading">
                    {title}{comma} {year}
                  </Dialog.Title>
                  <div className="inspector-actions">
                    <button
                      className="inspector-step"
                      type="button"
                      onClick={() => onNavigateWork(-1)}
                      aria-label={t.previousWork}
                      title={t.previousWork}
                    >
                      <StepIcon to={direction === 'rtl' ? 'right' : 'left'} />
                    </button>
                    <button
                      className="inspector-step"
                      type="button"
                      onClick={() => onNavigateWork(1)}
                      aria-label={t.nextWork}
                      title={t.nextWork}
                    >
                      <StepIcon to={direction === 'rtl' ? 'left' : 'right'} />
                    </button>
                    <Dialog.Close asChild>
                      <button
                        className="inspector-close"
                        type="button"
                        aria-label={t.closeInspection}
                        title={t.closeInspection}
                      >
                        ×
                      </button>
                    </Dialog.Close>
                  </div>
                </header>
                <Dialog.Description className="sr-only">
                  {t.inspectionTitle}: {title}{comma} {year}. {t.keyboardHint}
                </Dialog.Description>

                <div
                  className="inspector-body"
                  inert={scanOpen ? true : undefined}
                >
                  <section
                    className="inspector-stage"
                    aria-label={`${title}, ${year}`}
                    tabIndex={0}
                    onKeyDown={handleStageKeyDown}
                  >
                    <div className="inspector-canvas">
                      <div
                        className={`inspector-frame${loupe ? ' is-loupe' : ''}`}
                        ref={frameRef}
                        style={{ '--work-ratio': artwork.aspectRatio }}
                      >
                        <img
                          className="inspector-image"
                          src={artwork.displaySrc}
                          alt={`${title} — ${artwork.medium[language]}, ${year}`}
                          decoding="async"
                        />
                        <div
                          className="loupe-surface"
                          aria-hidden="true"
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerCancel={handlePointerUp}
                          onPointerLeave={handlePointerLeave}
                        />
                        {loupe && loupeLoaded && (
                          <div
                            className={`loupe-lens${lensVisible ? ' is-visible' : ''}`}
                            ref={lensRef}
                            style={{ backgroundImage: `url(${loupeSrc})` }}
                            aria-hidden="true"
                          />
                        )}
                        {loupeLoading && (
                          <div className="loupe-status" role="status">
                            <span className="loupe-spinner" aria-hidden="true" />
                            <span>{t.loupeLoading}</span>
                          </div>
                        )}
                        {loupe && loupeError && (
                          <div className="loupe-status is-error" role="status">
                            {t.loupeUnavailable}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="inspector-stage-foot">
                      <button
                        className="loupe-toggle"
                        type="button"
                        aria-pressed={loupe}
                        onClick={() => {
                          setLensVisible(false);
                          setLoupe((value) => !value);
                        }}
                      >
                        <span className="loupe-icon" aria-hidden="true" />
                        {t.loupeToggle}
                      </button>
                      <span className="loupe-hint">{coarse ? t.loupeHintTouch : t.loupeHint}</span>
                    </div>
                  </section>

                  <aside className="inspector-panel">
                    <div
                      className="inspector-tabs"
                      role="tablist"
                      aria-label={t.inspectionTitle}
                      onKeyDown={handleTabKeyDown}
                    >
                      <button
                        ref={canvasTabRef}
                        id={`${uid}-canvas-tab`}
                        className="inspector-tab"
                        type="button"
                        role="tab"
                        aria-selected={tab === 'canvas'}
                        aria-controls={`${uid}-canvas-panel`}
                        tabIndex={tab === 'canvas' ? 0 : -1}
                        onClick={() => setTab('canvas')}
                      >
                        {t.tabCanvas}
                      </button>
                      <button
                        ref={letterTabRef}
                        id={`${uid}-letter-tab`}
                        className="inspector-tab"
                        type="button"
                        role="tab"
                        aria-selected={tab === 'letter'}
                        aria-controls={`${uid}-letter-panel`}
                        tabIndex={tab === 'letter' ? 0 : -1}
                        onClick={() => setTab('letter')}
                      >
                        {t.tabLetter}
                      </button>
                    </div>

                    <div className="inspector-panel-scroll">
                      {tab === 'canvas' ? (
                        <div
                          id={`${uid}-canvas-panel`}
                          className="inspector-tabpanel"
                          role="tabpanel"
                          aria-labelledby={`${uid}-canvas-tab`}
                        >
                          <dl className="work-meta">
                            <div>
                              <dt>{t.workNumber}</dt>
                              <dd>{localizeDigits(counter, language)}</dd>
                            </div>
                            <div>
                              <dt>{t.yearLabel}</dt>
                              <dd>{year}</dd>
                            </div>
                            <div>
                              <dt>{t.mediumLabel}</dt>
                              <dd>{artwork.medium[language]}</dd>
                            </div>
                            <div>
                              <dt>{t.dimensionsLabel}</dt>
                              <dd>{localizeDigits(artwork.dimensions, language)}</dd>
                            </div>
                            <div>
                              <dt>{t.collectionLabel}</dt>
                              <dd>{artwork.collection[language]}</dd>
                            </div>
                          </dl>
                          <p className="work-story">{artwork.story[language]}</p>
                        </div>
                      ) : (
                        <div
                          id={`${uid}-letter-panel`}
                          className="inspector-tabpanel"
                          role="tabpanel"
                          aria-labelledby={`${uid}-letter-tab`}
                        >
                          <div className="letter-meta">
                            <span>{t.letterDate}</span>
                            <strong>{artwork.letter.date[language]}</strong>
                            <span>{t.letterRef}</span>
                            <strong>{artwork.letter.ref[language]}</strong>
                          </div>
                          <Postmark
                            mark={ARTWORK_POSTMARKS[artwork.id]}
                            language={language}
                            className="postmark--provenance"
                          />
                          <blockquote className="letter-quote">
                            <span className="letter-quote-label">{t.letterQuoteLabel}</span>
                            <p>{language === 'fa' ? artwork.letter.quoteFa : artwork.letter.quoteEn}</p>
                          </blockquote>
                          <div className="facsimile-note">
                            <span>
                              {t.facsimileLabel} · {artwork.letter.facsimile.institution[language]}
                              {artwork.letter.facsimile.inventory ? (
                                <>
                                  {' · '}
                                  <bdi lang="en" dir="ltr">
                                    {artwork.letter.facsimile.inventory}
                                  </bdi>
                                </>
                              ) : null}
                            </span>
                            <p>{artwork.letter.facsimile.note[language]}</p>
                          </div>
                          <button
                            className="letter-scan"
                            type="button"
                            ref={scanTriggerRef}
                            onClick={() => setScanOpen(true)}
                            aria-label={`${t.letterScanOpen}: ${artwork.letter.ref[language]}`}
                          >
                            <span className="letter-scan-media">
                              <img
                                src={artwork.letterScanSrc}
                                alt={`${t.facsimileLabel} — ${artwork.letter.ref[language]}`}
                                decoding="async"
                              />
                            </span>
                            <span className="letter-scan-cue">
                              {t.letterScanOpen} <i aria-hidden="true">↗</i>
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  </aside>
                </div>

                <AnimatePresence>
                  {scanOpen && (
                    <motion.div
                      className="scan-lightbox"
                      role="dialog"
                      aria-modal="true"
                      aria-label={t.facsimileLabel}
                      tabIndex={-1}
                      ref={scanRef}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.2 }}
                      onClick={() => setScanOpen(false)}
                      onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                          event.preventDefault();
                          event.stopPropagation();
                          setScanOpen(false);
                          return;
                        }
                        if (event.key === 'Tab') {
                          event.preventDefault();
                          scanCloseRef.current?.focus();
                        }
                      }}
                    >
                      <button
                        className="scan-close"
                        type="button"
                        ref={scanCloseRef}
                        aria-label={t.letterScanClose}
                        onClick={() => setScanOpen(false)}
                      >
                        ×
                      </button>
                      <img
                        src={artwork.letterScanSrc}
                        alt={`${t.facsimileLabel} — ${artwork.letter.ref[language]}`}
                        onClick={(event) => event.stopPropagation()}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
