import { Fragment, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { useI18n } from './i18n.jsx';

const ENTER_THRESHOLD = 0.35;

export default function ChapterLedger({ text }) {
  const { language } = useI18n();
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const rule = root.querySelector('.chapter-ledger-rule');
    const words = root.querySelectorAll('.ledger-word');
    if (!rule || words.length === 0) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const rtl = document.documentElement.getAttribute('dir') === 'rtl' || language === 'fa';
    const origin = rtl ? 'right center' : 'left center';

    gsap.set(rule, { scaleX: 0, transformOrigin: origin });
    gsap.set(words, { opacity: 0, y: 2 });

    const timeline = gsap.timeline({ paused: true });
    timeline.to(
      rule,
      { scaleX: 1, duration: 0.85, ease: 'power3.out', transformOrigin: origin },
      0,
    );
    timeline.to(
      words,
      { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out', stagger: 0.065 },
      0.85,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          timeline.play();
        });
      },
      { threshold: ENTER_THRESHOLD },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      timeline.kill();
      gsap.set([rule, words], { clearProps: 'all' });
    };
  }, [language, text]);

  const words = text.split(' ');

  return (
    <div className="chapter-ledger" ref={rootRef}>
      <p className="chapter-ledger-line">
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            {index > 0 ? ' ' : null}
            <span className="ledger-word">{word}</span>
          </Fragment>
        ))}
      </p>
      <span className="chapter-ledger-rule" aria-hidden="true" />
    </div>
  );
}
