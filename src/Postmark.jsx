import { localizeDigits } from './i18n.jsx';

const PLACE_NAMES = {
  Nuenen: { en: 'Nuenen', fa: 'نوئنن' },
  Paris: { en: 'Paris', fa: 'پاریس' },
  Arles: { en: 'Arles', fa: 'آرل' },
  'Saint-Rémy': { en: 'Saint-Rémy', fa: 'سن‌ترمی' },
  Auvers: { en: 'Auvers', fa: 'اوور' },
  'Saint-Rémy-de-Provence': {
    en: 'Saint-Rémy-de-Provence',
    fa: 'سن‌ترمی-دو-پروانس',
  },
  'Auvers-sur-Oise': { en: 'Auvers-sur-Oise', fa: 'اوور-سور-اواز' },
};

export default function Postmark({ mark, language, className = '' }) {
  if (!mark) return null;
  const year = localizeDigits(mark.year, language);
  const localizedPlace = PLACE_NAMES[mark.place]?.[language];
  const place = localizedPlace ?? mark.place;
  const placeLang = localizedPlace ? language : 'en';

  return (
    <svg
      className={`postmark ${className}`.trim()}
      viewBox="0 0 144 44"
      role="img"
      aria-label={`${place} · ${year}`}
    >
      <rect x="0.5" y="0.5" width="143" height="43" rx="7" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect
        x="4.5"
        y="4.5"
        width="135"
        height="35"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="2 3"
        opacity="0.55"
      />
      <text
        className="postmark-place"
        x="72"
        y="19"
        textAnchor="middle"
        lang={placeLang}
        direction={placeLang === 'fa' ? 'rtl' : 'ltr'}
      >
        {place}
      </text>
      <text
        className="postmark-year"
        x="72"
        y="33"
        textAnchor="middle"
        lang={language === 'fa' ? 'fa' : 'en'}
        direction="ltr"
      >
        {year}
      </text>
    </svg>
  );
}
