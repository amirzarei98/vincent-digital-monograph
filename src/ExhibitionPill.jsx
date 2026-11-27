import { useCallback, useEffect, useId, useRef, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { localizeDigits, useI18n } from './i18n.jsx';
import { CHAPTERS } from './data/exhibitionData.js';

const SECTION_VALUE = {
  chronicles: 0,
  'chapter-1': 33,
  'chapter-2': 66,
  'chapter-3': 88,
  atelier: 100,
};

const SECTION_STAGE = {
  chronicles: { numeral: 'I', year: '1888' },
  'chapter-1': { numeral: 'I', year: '1885' },
  'chapter-2': { numeral: 'II', year: '1888' },
  'chapter-3': { numeral: 'III', year: '1889' },
  atelier: { numeral: 'IV', year: '1890' },
};

function LanguageSwitch({ compact = false }) {
  const { language, setLanguage, t } = useI18n();
  const reduceMotion = useReducedMotion();
  const layoutId = useId();

  return (
    <div
      className={`language-switch${compact ? ' is-compact' : ''}`}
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
          {language === locale && (
            <motion.span
              className="language-indicator"
              layoutId={`pill-language-${layoutId}`}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 420, damping: 32 }
              }
            />
          )}
        </button>
      ))}
    </div>
  );
}

function ChapterMenu({ activeSection, onNavigate }) {
  const { t, language } = useI18n();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const activeChapter = CHAPTERS.find((chapter) => `chapter-${chapter.index}` === activeSection);
  const stage = SECTION_STAGE[activeSection] ?? SECTION_STAGE.chronicles;
  const triggerLabel =
    activeSection === 'atelier'
      ? t.atelier
      : activeChapter
        ? `${activeChapter.numeral} · ${localizeDigits(activeChapter.period.slice(0, 4), language)}`
        : t.nav[0];

  const links = [
    ...CHAPTERS.map((chapter) => ({
      href: `#chapter-${chapter.index}`,
      meta: `${chapter.numeral} · ${localizeDigits(chapter.period.slice(0, 4), language)}`,
      label: chapter.title[language],
      active: `chapter-${chapter.index}` === activeSection,
    })),
    {
      href: '#atelier',
      meta: `IV · ${localizeDigits(stage.year, language)}`,
      label: t.atelier,
      active: activeSection === 'atelier',
    },
  ];

  const go = (event, href) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => onNavigate(href), 80);
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button className="pill-chapter" type="button" aria-label={`${t.chapterIndexAria}: ${triggerLabel}`}>
          <span className="pill-chapter-label">{triggerLabel}</span>
          <span className="pill-chevron" aria-hidden="true">
            ↑
          </span>
        </button>
      </Popover.Trigger>
      <AnimatePresence>
        {open && (
          <Popover.Portal forceMount>
            <Popover.Content
              asChild
              forceMount
              side="top"
              align="center"
              sideOffset={12}
              collisionPadding={16}
              aria-label={t.menu}
              dir={language === 'fa' ? 'rtl' : 'ltr'}
            >
              <motion.div
                className="menu-popover pill-popover"
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 380, damping: 30 }
                }
              >
                <p className="menu-popover-brand">
                  {t.brandName} <span aria-hidden="true">—</span> {t.brandYears}
                </p>
                <nav className="menu-popover-links" aria-label={t.navLabel}>
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={link.active ? 'location' : undefined}
                      onClick={(event) => go(event, link.href)}
                    >
                      <span className="menu-popover-meta">{link.meta}</span>
                      <span className="menu-popover-label">{link.label}</span>
                      <span className="menu-popover-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </nav>
                <Popover.Arrow className="menu-popover-caret" width={12} height={6} />
              </motion.div>
            </Popover.Content>
          </Popover.Portal>
        )}
      </AnimatePresence>
    </Popover.Root>
  );
}

function HorizonScrubber({ activeSection, onNavigate, onScrub }) {
  const { t, language, direction } = useI18n();
  const trackRef = useRef(null);
  const [nodes, setNodes] = useState([0.22, 0.55, 0.82]);
  const [dragging, setDragging] = useState(false);
  const scrub = onScrub ?? onNavigate;

  const recalc = useCallback(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const positions = ['chapter-1', 'chapter-2', 'chapter-3'].map((id) => {
      const element = document.getElementById(id);
      if (!element) return 0.5;
      const top = element.getBoundingClientRect().top + window.scrollY;
      return Math.min(1, Math.max(0, top / max));
    });
    setNodes(positions);
  }, []);

  useEffect(() => {
    recalc();
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(recalc) : null;
    observer?.observe(document.body);
    const onRefresh = () => recalc();
    window.addEventListener('resize', recalc);
    window.addEventListener('vincent:refresh', onRefresh);
    document.fonts?.ready.then(recalc).catch(recalc);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', recalc);
      window.removeEventListener('vincent:refresh', onRefresh);
    };
  }, [recalc, language]);

  const jumpToRatio = (ratio) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrub(max * Math.min(1, Math.max(0, ratio)));
  };

  const ratioFromEvent = (event) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect?.width) return 0;
    const x =
      direction === 'rtl' ? rect.right - event.clientX : event.clientX - rect.left;
    return Math.min(1, Math.max(0, x / rect.width));
  };

  const handleKeyDown = (event) => {
    const order = ['#chronicles', '#chapter-1', '#chapter-2', '#chapter-3', '#atelier'];
    const sections = ['chronicles', 'chapter-1', 'chapter-2', 'chapter-3', 'atelier'];
    const currentIndex = Math.max(0, sections.indexOf(activeSection));
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const move = event.key === 'ArrowRight' ? 1 : -1;
      const step = direction === 'rtl' ? -move : move;
      const next = Math.min(order.length - 1, Math.max(0, currentIndex + step));
      onNavigate(order[next]);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      onNavigate('#chronicles');
    }
    if (event.key === 'End') {
      event.preventDefault();
      onNavigate('#atelier');
    }
  };

  const activeChapter = CHAPTERS.find(
    (chapter) => `chapter-${chapter.index}` === activeSection,
  );
  const activeTitle =
    activeSection === 'atelier'
      ? t.atelier
      : activeChapter
        ? activeChapter.title[language]
        : t.nav[0];
  const activeValue = SECTION_VALUE[activeSection] ?? 0;

  return (
    <div
      className={`pill-scrubber${dragging ? ' is-dragging' : ''}`}
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={t.scrubberLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={activeValue}
      aria-valuetext={`${activeTitle} · ${localizeDigits(activeValue, language)}%`}
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture?.(event.pointerId);
        setDragging(true);
        jumpToRatio(ratioFromEvent(event));
      }}
      onPointerMove={(event) => {
        if (!dragging) return;
        jumpToRatio(ratioFromEvent(event));
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
        setDragging(false);
      }}
      onPointerCancel={() => setDragging(false)}
    >
      <span className="pill-progress" aria-hidden="true">
        <span className="pill-progress-fill" />
      </span>
      {nodes.map((position, index) => (
        <span
          className={`pill-node${index + 1 <= activeValue / 33 ? ' is-past' : ''}`}
          key={position + index}
          style={{ insetInlineStart: `${position * 100}%` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function EqualizerButton({ sound }) {
  const { t } = useI18n();
  const label = !sound.available
    ? t.soundUnavailable
    : sound.enabled
      ? t.soundOn
      : t.soundOff;

  return (
    <button
      className={`pill-audio${sound.enabled ? ' is-on' : ''}`}
      type="button"
      aria-pressed={sound.enabled}
      aria-label={label}
      title={label}
      disabled={!sound.available}
      onClick={sound.toggle}
    >
      <span className="pill-eq" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}

export default function ExhibitionPill({ activeSection, onNavigate, onScrub, sound }) {
  const { t } = useI18n();

  return (
    <aside className="exhibition-pill" aria-label={t.dockLabel}>
      <ChapterMenu activeSection={activeSection} onNavigate={onNavigate} />
      <span className="pill-sep" aria-hidden="true" />
      <HorizonScrubber
        activeSection={activeSection}
        onNavigate={onNavigate}
        onScrub={onScrub}
      />
      <span className="pill-sep" aria-hidden="true" />
      <EqualizerButton sound={sound} />
      <span className="pill-sep" aria-hidden="true" />
      <LanguageSwitch compact />
    </aside>
  );
}
