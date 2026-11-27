import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { localizeDigits, useI18n } from './i18n.jsx';
import {
  ATELIER_ARTWORK,
  BIOGRAPHY_DATA,
  CHAPTERS,
  CURATORIAL_ROOMS,
  HERO_ARTWORK,
  INTERACTIVE_ARTWORKS,
  getChapterArtworks,
} from './data/exhibitionData.js';
import ArtistStatement from './ArtistStatement.jsx';
import ArtworkInspector from './ArtworkInspector.jsx';
import Biography from './Biography.jsx';
import ChapterLedger from './ChapterLedger.jsx';
import ExhibitionPill from './ExhibitionPill.jsx';
import InquiryDrawer from './InquiryDrawer.jsx';
import { useAmbientAudio } from './useAmbientAudio.js';
import { useExhibitionMotion } from './useExhibitionMotion.js';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

const PROLOGUE_ARTWORK_BY_TARGET = {
  '#chapter-1': 'potato-eaters',
  '#chapter-2': 'sunflowers',
  '#chapter-3': 'starry-night',
};

function parseRoute(hash) {
  const clean = String(hash || '').replace(/^#/, '');
  if (clean === 'statement') return { view: 'statement', target: null };
  if (clean === 'journal' || clean === 'biography') {
    return { view: 'biography', target: null };
  }
  if (clean === 'atelier') return { view: 'exhibition', target: '#atelier' };
  if (/^chapter-[1-3]$/.test(clean)) {
    return { view: 'exhibition', target: `#${clean}` };
  }
  if (/^work-/.test(clean)) return { view: 'exhibition', target: `#${clean}` };
  if (clean === 'chronicles' || clean === 'works' || clean === 'prologue') {
    return { view: 'exhibition', target: `#${clean}` };
  }
  return { view: 'exhibition', target: null };
}

function hashForRoute(view, target) {
  if (view === 'statement') return '#statement';
  if (view === 'biography') return '#journal';
  if (typeof target === 'string' && target.startsWith('#')) return target;
  return '';
}

const HERO_STARS = [
  [214, 268, 1.4, 0],
  [388, 196, 1, 1.2],
  [612, 304, 1.8, 2.1],
  [760, 188, 1.2, 0.6],
  [905, 250, 2.2, 1.7],
  [1084, 330, 1.1, 2.6],
  [1228, 214, 1.6, 0.9],
  [1330, 402, 1, 3.1],
  [486, 402, 1.2, 2.4],
  [1002, 428, 1.4, 0.4],
];

function MastheadLanguage() {
  const { language, setLanguage, t } = useI18n();

  return (
    <div
      className="language-switch masthead-language"
      role="group"
      aria-label={t.languageGroup}
    >
      {['en', 'fa'].map((locale) => (
        <button
          className="language-option"
          type="button"
          key={locale}
          lang={locale}
          aria-pressed={language === locale}
          onClick={() => setLanguage(locale)}
        >
          {locale === 'en' ? 'EN' : 'فا'}
        </button>
      ))}
    </div>
  );
}

function FolioMenu({ view, onNavigate, journalThumb, statementThumb }) {
  const { t, language } = useI18n();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const activeRef = useRef(null);
  const activePage =
    view === 'biography' ? 'journal' : view === 'statement' ? 'statement' : 'home';
  const arrow = language === 'fa' ? '↖' : '↗';

  const pages = [
    {
      id: 'home',
      index: '01',
      label: t.folioHome,
      view: 'exhibition',
      thumb: HERO_ARTWORK.displaySrc,
    },
    {
      id: 'journal',
      index: '02',
      label: t.folioJournal,
      view: 'biography',
      thumb: journalThumb,
    },
    {
      id: 'statement',
      index: '03',
      label: t.folioStatement,
      view: 'statement',
      thumb: statementThumb,
    },
  ];

  const quickLinks = [
    { label: t.folioAtelier, view: 'exhibition', target: '#atelier' },
    { label: t.folioCatalog, view: 'exhibition', target: '#works' },
    { label: t.folioLetters, view: 'biography', target: 'letters-archive' },
  ];

  const choose = (nextView, target = null) => {
    setOpen(false);
    onNavigate(nextView, target);
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button className="folio-trigger" type="button">
          <span className="folio-trigger-label">{t.menu}</span>
          <span className="folio-trigger-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </Popover.Trigger>
      <AnimatePresence>
        {open && (
          <Popover.Portal forceMount>
            <Popover.Content
              asChild
              forceMount
              side="bottom"
              align={language === 'fa' ? 'start' : 'end'}
              sideOffset={10}
              collisionPadding={16}
              aria-label={t.folioMenuLabel}
              dir={language === 'fa' ? 'rtl' : 'ltr'}
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                activeRef.current?.focus();
              }}
            >
              <motion.div
                className="folio-menu"
                initial={{ opacity: 0, y: -6, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.99 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="folio-menu-primary">
                  {pages.map((page) => {
                    const active = activePage === page.id;
                    return (
                      <button
                        key={page.id}
                        ref={active ? activeRef : undefined}
                        className={`folio-page${active ? ' is-active' : ''}`}
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => choose(page.view)}
                      >
                        <span className="folio-page-index">
                          {localizeDigits(page.index, language)}
                        </span>
                        <span className="folio-page-thumb">
                          {page.thumb ? (
                            <img src={page.thumb} alt="" loading="lazy" decoding="async" />
                          ) : null}
                        </span>
                        <span className="folio-page-title">{page.label}</span>
                        <span className="folio-page-arrow" aria-hidden="true">
                          {arrow}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="folio-menu-divider" aria-hidden="true" />
                <div className="folio-menu-quick">
                  {quickLinks.map((link) => (
                    <button
                      className="folio-quick-link"
                      type="button"
                      key={link.target}
                      onClick={() => choose(link.view, link.target)}
                    >
                      <span className="folio-quick-label">{link.label}</span>
                      <span className="folio-quick-arrow" aria-hidden="true">
                        {arrow}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </Popover.Content>
          </Popover.Portal>
        )}
      </AnimatePresence>
    </Popover.Root>
  );
}

function Header({ view, onNavigate }) {
  const { t } = useI18n();
  const statementThumb = INTERACTIVE_ARTWORKS.find(
    (artwork) => artwork.id === 'self-portrait',
  )?.displaySrc;

  return (
    <header className="site-masthead masthead--nav">
      <span className="masthead-signature">
        {t.brandName} · {t.brandYears}
      </span>
      <div className="masthead-end">
        {view === 'exhibition' ? null : <MastheadLanguage />}
        <FolioMenu
          view={view}
          onNavigate={onNavigate}
          journalThumb={BIOGRAPHY_DATA.portrait.src}
          statementThumb={statementThumb}
        />
      </div>
    </header>
  );
}

function Hero({ onNavigate, onOpenBiography }) {
  const { t, language } = useI18n();
  const title = HERO_ARTWORK.title[language];

  return (
    <section className="hero" id="chronicles" aria-labelledby="hero-title">
      <div className="hero-media">
        <div className="hero-canvas-float">
          <img
            src={HERO_ARTWORK.displaySrc}
            alt={`${title}, ${localizeDigits(HERO_ARTWORK.year, language)} — ${HERO_ARTWORK.medium[language]}`}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
      <div className="hero-vignette" aria-hidden="true" />
      <svg
        className="hero-stars"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        data-depth="1"
      >
        {HERO_STARS.map(([cx, cy, r, delay]) => (
          <circle
            key={`${cx}-${cy}`}
            className="hero-star"
            cx={cx}
            cy={cy}
            r={r}
            style={{ '--twinkle-delay': `${delay}s` }}
          />
        ))}
      </svg>
      <div className="hero-light-shimmer" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-masthead">
          <p className="hero-kicker">
            <span className="hero-rule" aria-hidden="true" />
            {t.heroKicker}
          </p>
          <h1 id="hero-title">
            <span className="hero-line">{t.heroLineOne}</span>
            <span className="hero-line">
              {t.heroLineTwo} <em>{t.heroEmphasis}</em>
              <span className="period">.</span>
            </span>
          </h1>
        </div>
        <div className="hero-window" aria-hidden="true" />
        <div className="hero-curatorial">
          <p className="hero-marginalia">{t.heroMarginalia}</p>
          <p className="hero-intro">{t.heroIntro}</p>
          <div className="hero-actions">
            <a
              className="hero-cta"
              href="#chapter-1"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('#chapter-1');
              }}
            >
              {t.heroCta}
              <span aria-hidden="true">↓</span>
            </a>
            <button
              className="hero-bio-cta"
              type="button"
              onClick={onOpenBiography}
              aria-label={t.heroBioAria}
            >
              {t.heroBioCta}
              <span className="hero-bio-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
      <div className="hero-meta">
        <span className="hero-meta-title">
          <em>{title}</em>{language === 'fa' ? '،' : ','} {localizeDigits(HERO_ARTWORK.year, language)}
        </span>
        <span>
          {HERO_ARTWORK.medium[language]} · {localizeDigits(HERO_ARTWORK.dimensions, language)}
        </span>
        <span>{HERO_ARTWORK.collection[language]}</span>
      </div>
      <span className="hero-plate-mark" aria-hidden="true">
        {t.heroPlate}
      </span>
    </section>
  );
}

function ArtworkPlate({ artwork, plateIndex, onSelect }) {
  const { t, language } = useI18n();
  const title = `${artwork.title[language]}, ${localizeDigits(artwork.year, language)}`;
  const isCenterpiece = artwork.id === 'starry-night';
  const ratio = isCenterpiece ? '921 / 737' : `${artwork.aspectRatio}`;

  return (
    <button
      className={`plate plate--${plateIndex === 0 ? 'primary' : 'secondary'} plate--${artwork.id}`}
      id={`work-${artwork.id}`}
      type="button"
      onClick={() => onSelect(artwork)}
      aria-haspopup="dialog"
      aria-label={`${t.inspect}: ${title}`}
    >
      <span
        className={`plate-media${isCenterpiece ? ' plate-media--centerpiece' : ''}`}
        style={{ aspectRatio: ratio }}
      >
        <img
          src={artwork.displaySrc}
          alt={`${artwork.title[language]} — ${artwork.medium[language]}, ${localizeDigits(artwork.year, language)}`}
          loading="lazy"
          decoding="async"
        />
        <span className="plate-sheen" aria-hidden="true" />
        <span className="plate-cue" aria-hidden="true">
          <span className="plate-cue-default">{t.inspectCue}</span>
          <span className="plate-cue-deep">{t.inspectDeep}</span>
          <i>↗</i>
        </span>
      </span>
      <span className="plate-caption">
        <span className="plate-index">
          {t.plateLabel} {ROMAN[artwork.workNumber - 1]}
        </span>
        <span className="plate-title">
          <em>{artwork.title[language]}</em>
          {language === 'fa' ? '،' : ','} {localizeDigits(artwork.year, language)}
        </span>
        <span className="plate-medium">
          {artwork.medium[language]} · {localizeDigits(artwork.dimensions, language)}
        </span>
      </span>
    </button>
  );
}

function CuratorialWall({ onNavigate }) {
  const { t, language } = useI18n();
  const reduceMotion = useReducedMotion();
  const [activeRoomId, setActiveRoomId] = useState(null);
  const suppressClickRef = useRef(false);

  return (
    <section className="curatorial-wall" id="prologue" aria-labelledby="curatorial-title">
      <header className="curatorial-header">
        <p className="curatorial-kicker">{t.curatorialKicker}</p>
        <h2 id="curatorial-title">{t.curatorialTitle}</h2>
      </header>

      <div className="curatorial-grid">
        <div className="curatorial-foreword">
          <p className="curatorial-body">{t.curatorialBody}</p>
        </div>

        <nav className="curatorial-rooms" aria-label={t.curatorialRoomsAria}>
          {CURATORIAL_ROOMS.map((room) => {
            const active = activeRoomId === room.id;
            const thumb = INTERACTIVE_ARTWORKS.find(
              (artwork) => artwork.id === PROLOGUE_ARTWORK_BY_TARGET[room.target],
            )?.displaySrc;

            return (
              <div
                className={`curatorial-room${active ? ' is-active' : ''}`}
                key={room.id}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setActiveRoomId(room.id);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== 'mouse') return;
                  setActiveRoomId((current) => (current === room.id ? null : current));
                }}
              >
                <button
                  className="curatorial-room-trigger"
                  type="button"
                  aria-expanded={active}
                  aria-controls={`curatorial-room-${room.id}`}
                  onFocus={() => setActiveRoomId(room.id)}
                  onBlur={() =>
                    setActiveRoomId((current) => (current === room.id ? null : current))
                  }
                  onPointerDown={(event) => {
                    if (event.pointerType === 'mouse') return;
                    if (activeRoomId !== room.id) {
                      suppressClickRef.current = true;
                      setActiveRoomId(room.id);
                    }
                  }}
                  onClick={() => {
                    if (suppressClickRef.current) {
                      suppressClickRef.current = false;
                      return;
                    }
                    onNavigate(room.target);
                  }}
                >
                  <span className="curatorial-room-title">{room.title[language]}</span>
                  <span className="curatorial-room-indicator" aria-hidden="true">
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {active ? (
                    <motion.div
                      id={`curatorial-room-${room.id}`}
                      className="curatorial-room-drawer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.36,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div className="curatorial-room-drawer-inner">
                        <span className="curatorial-room-thumb">
                          {thumb ? (
                            <img src={thumb} alt="" loading="lazy" decoding="async" />
                          ) : null}
                        </span>
                        <p className="curatorial-room-desc">{room.description[language]}</p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

function Chapter({ chapter, onSelect }) {
  const { language } = useI18n();
  const works = getChapterArtworks(chapter.id);

  return (
    <section
      className={`chapter chapter--${chapter.id}`}
      id={`chapter-${chapter.index}`}
      aria-labelledby={`chapter-${chapter.index}-title`}
    >
      <div className="chapter-layout">
        <div className="chapter-margin">
          <ChapterLedger key={language} text={chapter.ledger[language]} />
          <h2 id={`chapter-${chapter.index}-title`}>
            {chapter.title[language]}
            <span className="period">.</span>
          </h2>
          <p className="chapter-desc">{chapter.description[language]}</p>
          <blockquote className="chapter-pullquote">
            <p>{chapter.marginalia[language]}</p>
          </blockquote>
        </div>
        <div className="chapter-gallery">
          {works.map((artwork, plateIndex) => (
            <ArtworkPlate
              key={artwork.id}
              artwork={artwork}
              plateIndex={plateIndex}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Atelier({ onCommission }) {
  const { t, language } = useI18n();

  return (
    <section className="atelier" id="atelier" aria-labelledby="atelier-title">
      <div className="atelier-study">
        <p className="atelier-kicker">
          <span className="hero-rule" aria-hidden="true" />
          {t.atelierStudyLabel}
        </p>
        <figure className="atelier-plate">
          <span className="atelier-media" style={{ aspectRatio: `${ATELIER_ARTWORK.aspectRatio}` }}>
            <img
              src={ATELIER_ARTWORK.displaySrc}
              alt={`${ATELIER_ARTWORK.title[language]} — ${ATELIER_ARTWORK.medium[language]}, ${localizeDigits(ATELIER_ARTWORK.year, language)}`}
              loading="lazy"
              decoding="async"
            />
          </span>
          <figcaption className="atelier-provenance">
            <span className="atelier-fig-title">
              <em>{ATELIER_ARTWORK.title[language]}</em>
              {language === 'fa' ? '،' : ','} {localizeDigits(ATELIER_ARTWORK.year, language)}
            </span>
            <span>{ATELIER_ARTWORK.medium[language]}</span>
            <span>{ATELIER_ARTWORK.collection[language]}</span>
          </figcaption>
        </figure>
        <div className="atelier-study-copy">
          <h2 id="atelier-title">
            {t.atelierTitle}
            <span className="period">.</span>
          </h2>
          <p className="atelier-body">{ATELIER_ARTWORK.story[language]}</p>
        </div>
      </div>

      <aside className="atelier-commission" aria-labelledby="commission-title">
        <p className="atelier-kicker">{t.commissionKicker}</p>
        <h3 id="commission-title">{t.atelierInviteTitle}</h3>
        <p>{t.atelierInviteBody}</p>
        <button className="atelier-cta" type="button" onClick={onCommission}>
          {t.atelierCta}
          <span aria-hidden="true">↗</span>
        </button>
      </aside>

      <span className="atelier-signoff" aria-hidden="true">
        V.
      </span>
    </section>
  );
}

function Exhibition({ onOpenBiography, onHashChange, navIntent, onNavHandled }) {
  const { t, language } = useI18n();
  const sound = useAmbientAudio();
  const { activeSection, scrollTo, jumpTo, refresh, setScrollLocked } =
    useExhibitionMotion();
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectedId, setInspectedId] = useState(INTERACTIVE_ARTWORKS[0].id);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const inspectedArtwork =
    INTERACTIVE_ARTWORKS.find((artwork) => artwork.id === inspectedId) ?? INTERACTIVE_ARTWORKS[0];

  const onNavigate = useCallback(
    (target) => {
      if (typeof target === 'string' && target.startsWith('#')) {
        onHashChange(target);
      }
      scrollTo(target);
    },
    [scrollTo, onHashChange],
  );

  const openArtwork = useCallback(
    (artwork) => {
      setInspectedId(artwork.id);
      setInspectorOpen(true);
      onHashChange(`#work-${artwork.id}`);
    },
    [onHashChange],
  );

  const navigateWork = useCallback((delta) => {
    setInspectedId((current) => {
      const index = INTERACTIVE_ARTWORKS.findIndex((artwork) => artwork.id === current);
      const next =
        (index + delta + INTERACTIVE_ARTWORKS.length) % INTERACTIVE_ARTWORKS.length;
      return INTERACTIVE_ARTWORKS[next].id;
    });
  }, []);

  useEffect(() => {
    refresh();
  }, [language, refresh]);

  useLayoutEffect(() => {
    setScrollLocked(inspectorOpen || inquiryOpen);
    return () => setScrollLocked(false);
  }, [inspectorOpen, inquiryOpen, setScrollLocked]);

  useEffect(() => {
    if (inspectorOpen) {
      onHashChange(`#work-${inspectedArtwork.id}`);
    }
  }, [inspectorOpen, inspectedArtwork.id, onHashChange]);

  useEffect(() => {
    if (!navIntent || navIntent.view !== 'exhibition') return undefined;
    const workMatch =
      typeof navIntent.target === 'string'
        ? navIntent.target.match(/^#work-(.+)$/)
        : null;
    if (workMatch) {
      const artwork = INTERACTIVE_ARTWORKS.find(
        (item) => item.id === workMatch[1],
      );
      if (artwork) {
        setInspectedId(artwork.id);
        setInspectorOpen(true);
      }
    } else {
      setInspectorOpen(false);
    }
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        if (navIntent.target) {
          if (navIntent.instant) jumpTo(navIntent.target);
          else scrollTo(navIntent.target);
        } else {
          scrollTo(0);
        }
        onNavHandled(navIntent.id);
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [navIntent, scrollTo, jumpTo, onNavHandled]);

  return (
    <>
      <main id="main">
        <Hero onNavigate={onNavigate} onOpenBiography={onOpenBiography} />
        <CuratorialWall onNavigate={onNavigate} />
        <div className="works" id="works">
          {CHAPTERS.map((chapter) => (
            <Chapter key={chapter.id} chapter={chapter} onSelect={openArtwork} />
          ))}
        </div>
        <Atelier onCommission={() => setInquiryOpen(true)} />
      </main>

      <ExhibitionPill
        activeSection={activeSection}
        onNavigate={onNavigate}
        onScrub={jumpTo}
        sound={sound}
      />

      <ArtworkInspector
        open={inspectorOpen}
        artwork={inspectedArtwork}
        onOpenChange={(next) => {
          if (!next) {
            setInspectorOpen(false);
            const chapter = CHAPTERS.find(
              (item) => item.id === inspectedArtwork.chapterId,
            );
            const sectionHash = chapter
              ? `#chapter-${chapter.index}`
              : activeSection === 'atelier'
                ? '#atelier'
                : '';
            onHashChange(sectionHash);
          }
        }}
        onNavigateWork={navigateWork}
      />

      <InquiryDrawer open={inquiryOpen} onOpenChange={setInquiryOpen} />

      <p className="sr-only" role="status" aria-live="polite">
        {inspectorOpen
          ? `${t.selected}: ${inspectedArtwork.title[language]}`
          : language === 'fa'
            ? 'زبان فارسی، راست‌چین'
            : 'English language, left to right'}
      </p>
    </>
  );
}

export default function App() {
  const { t } = useI18n();
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRoute(window.location.hash)
      : { view: 'exhibition', target: null };
  const [view, setView] = useState(initialRoute.view);
  const [navIntent, setNavIntent] = useState(() =>
    initialRoute.target
      ? {
          id: 0,
          view: initialRoute.view,
          target: initialRoute.target,
          instant: true,
        }
      : null,
  );
  const lastExhibitionScroll = useRef(0);
  const lastExhibitionHash = useRef('');
  const navCounter = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const meta = {
      exhibition: {
        title: t.metaHomeTitle,
        description: t.metaHomeDescription,
      },
      biography: {
        title: t.metaJournalTitle,
        description: t.metaJournalDescription,
      },
      statement: {
        title: t.metaStatementTitle,
        description: t.metaStatementDescription,
      },
    }[view];
    if (!meta) return;
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
  }, [view, t]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const syncFromHash = () => {
      const route = parseRoute(window.location.hash);
      setView(route.view);
      setNavIntent({
        id: ++navCounter.current,
        view: route.view,
        target: route.target,
        instant: true,
      });
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const finishNav = useCallback((id) => {
    setNavIntent((current) => (current && current.id === id ? null : current));
  }, []);

  const pushHash = useCallback((hash) => {
    if (typeof window === 'undefined') return;
    const base = `${window.location.pathname}${window.location.search}`;
    const nextUrl = `${base}${hash}`;
    const currentUrl = `${base}${window.location.hash}`;
    if (nextUrl === currentUrl) return;
    try {
      window.history.pushState(null, '', nextUrl);
    } catch {
      window.location.hash = hash;
    }
  }, []);

  const navigate = useCallback(
    (nextView, target = null, options = {}) => {
      if (view === 'exhibition' && nextView !== 'exhibition') {
        lastExhibitionScroll.current = window.scrollY;
        lastExhibitionHash.current = window.location.hash || '';
      }
      const id = ++navCounter.current;
      setNavIntent({
        id,
        view: nextView,
        target,
        instant: !!options.instant,
      });
      if (nextView !== view) setView(nextView);
      pushHash(options.hash ?? hashForRoute(nextView, target));
    },
    [pushHash, view],
  );

  const openBiography = useCallback(() => navigate('biography'), [navigate]);
  const backToExhibition = useCallback(
    () =>
      navigate('exhibition', lastExhibitionScroll.current, {
        instant: true,
        hash: lastExhibitionHash.current || '',
      }),
    [navigate],
  );
  const bridgeToWork = useCallback(
    (artworkId) => navigate('exhibition', `#work-${artworkId}`),
    [navigate],
  );

  return (
    <div className="app-shell">
      <Header view={view} onNavigate={navigate} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="view-fade"
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {view === 'exhibition' ? (
            <Exhibition
              onOpenBiography={openBiography}
              onHashChange={pushHash}
              navIntent={navIntent}
              onNavHandled={finishNav}
            />
          ) : null}
          {view === 'biography' ? (
            <Biography
              onBack={backToExhibition}
              onBridgeToWork={bridgeToWork}
              navIntent={navIntent}
              onNavHandled={finishNav}
            />
          ) : null}
          {view === 'statement' ? (
            <ArtistStatement
              onNavigate={navigate}
              navIntent={navIntent}
              onNavHandled={finishNav}
            />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}