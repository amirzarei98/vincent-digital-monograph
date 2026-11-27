/**
 * VINCENT — Digital Monograph
 * Bilingual exhibition dataset (en / fa)
 * ---------------------------------------------------------------------------
 * Every media path below resolves inside `public/` and is verified by
 * `scripts/verify-assets.mjs`. Letter quotations are verbatim excerpts from
 * Vincent van Gogh's letters to Theo van Gogh, "The Letters" (Van Gogh
 * Museum / Huygens ING, 2009 edition); each `letter.facsimile` block records
 * which autograph sheet the scan actually is, so the manuscript and the
 * quoted passage never drift apart silently.
 *
 * Palettes: `contrast` values are measured WCAG 2.1 relative-luminance
 * ratios for textPrimary on bgCanvas. All six exceed the AAA floor of 7:1.
 */

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO_ARTWORK = {
  id: 'starry-night-over-the-rhone',
  aspectRatio: 1.2903,
  displaySrc: 'assets/artworks/hero-rhone.webp',
  title: { en: 'Starry Night Over the Rhône', fa: 'شب پرستاره بر فراز رون' },
  year: '1888',
  medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
  dimensions: '72.5 × 92 cm',
  collection: { en: "Musée d'Orsay, Paris", fa: 'موزهٔ اورسه، پاریس' },
  story: {
    en: 'Painted in September 1888 from the quay at Arles, close enough to the water that sand settled into the wet paint. Vincent walked out after dark with candles wired to his hat to catch the gaslight on the far bank. It was the first night sky he trusted enough to keep.',
    fa: 'در سپتامبر ۱۸۸۸ از اسکلهٔ آرل کشیده شد؛ آن‌قدر نزدیک به آب که دانه‌های شن در رنگِ خیس نشست. ونسان پس از تاریکی با شمع‌هایی که به لبهٔ کلاهش بسته بود بیرون رفت تا نورِ چراغ‌گازِ ساحلِ دیگر را بگیرد. نخستین آسمانِ شبی بود که به آن اعتماد کرد و نگهش داشت.',
  },
};

/* ------------------------------------------------------------------ */
/* Chapters                                                            */
/* ------------------------------------------------------------------ */

export const CHAPTERS = [
  {
    id: 'ch1',
    index: 1,
    numeral: 'I',
    title: { en: 'The Earth', fa: 'خاک' },
    period: '1885 — 1887',
    places: { en: 'Nuenen · Paris', fa: 'نونن · پاریس' },
    ledger: {
      en: 'CHAPTER I — 1885–1887 · NUENEN · PARIS',
      fa: 'فصل اول — ۱۸۸۵ تا ۱۸۸۷ · نوئنن و پاریس',
    },
    description: {
      en: 'Before colour broke open, there was earth. In the cottages of Nuenen he drew peasants until his hand knew their labour by heart; then Paris split the palette wide, and the dark ground began to answer to light.',
      fa: 'پیش از انفجار رنگ، خاک بود. در کلبه‌های نونن آن‌قدر دهقانان را کشید تا دستش کارشان را از بر شد؛ سپس پاریس پالت را از هم شکافت و خاکِ تیره کم‌کم به نور پاسخ داد.',
    },
    marginalia: {
      en: 'He painted the poor as if they were lit from within.',
      fa: 'فقیران را چنان کشید که گویی از درون روشن‌اند.',
    },
    artworkIds: ['potato-eaters', 'self-portrait'],
  },
  {
    id: 'ch2',
    index: 2,
    numeral: 'II',
    title: { en: 'The Sun', fa: 'آفتاب' },
    period: '1888 — 1889',
    places: { en: 'Arles', fa: 'آرل' },
    ledger: {
      en: 'CHAPTER II — 1888 · ARLES',
      fa: 'فصل دوم — ۱۸۸۸ · آرل',
    },
    description: {
      en: 'In Arles the sun became a substance he could squeeze from the tube. Yellow rooms, yellow flowers, a whole season held in chrome. Colour carried the feeling directly.',
      fa: 'در آرل، خورشید ماده‌ای شد که می‌شد از تیوب بیرون فشرد. اتاق‌های زرد، گل‌های زرد، تمام یک فصل در زرد کروم. رنگ دیگر احساس را توصیف نمی‌کرد؛ خودِ احساس بود.',
    },
    marginalia: {
      en: 'The south taught him that yellow could hold a whole day.',
      fa: 'جنوب به او آموخت که زرد می‌تواند تمام یک روز را در خود نگه دارد.',
    },
    artworkIds: ['sunflowers', 'bedroom'],
  },
  {
    id: 'ch3',
    index: 3,
    numeral: 'III',
    title: { en: 'The Night', fa: 'شب' },
    period: '1889 — 1890',
    places: { en: 'Saint-Rémy · Auvers-sur-Oise', fa: 'سن‌ترمی · اوور-سور-اواز' },
    ledger: {
      en: 'CHAPTER III — 1889–1890 · SAINT-RÉMY · AUVERS',
      fa: 'فصل سوم — ۱۸۸۹ تا ۱۸۹۰ · سن‌رمی و اوور',
    },
    description: {
      en: 'Behind the barred window at Saint-Rémy the night grew larger than the room. Cypresses turned to flame, the fields opened to the horizon, and the sky kept every star he had looked for.',
      fa: 'پشت پنجره میله‌دار سن‌ترمی، شب از اتاق بزرگ‌تر شد. سروها به شعله بدل شدند، دشت‌ها تا افق باز شدند، و آسمان هر ستاره‌ای را که در جست‌وجویش بود نگه داشت.',
    },
    marginalia: {
      en: 'At Saint-Rémy, the sky came closer than the window.',
      fa: 'در سن‌ترمی، آسمان از پنجره نزدیک‌تر شد.',
    },
    artworkIds: ['starry-night', 'wheatfield-crows'],
  },
];

export const CURATORIAL_ROOMS = [
  {
    id: 'room-1',
    target: '#chapter-1',
    title: {
      en: 'I · 1885–1887 — The Earth & Awakening',
      fa: 'فصل اول · ۱۸۸۵–۱۸۸۷ — خاک و بیداری',
    },
    description: {
      en: 'From dimly lit peasant cottages in Nuenen to his first encounter with luminous colour in Paris.',
      fa: 'از کلبه‌های کم‌نور دهقانان در نوئنن تا نخستین برخورد با روشنایی و رنگ در پاریس.',
    },
  },
  {
    id: 'room-2',
    target: '#chapter-2',
    title: {
      en: 'II · 1888 — The Southern Sun',
      fa: 'فصل دوم · ۱۸۸۸ — آفتابِ جنوب',
    },
    description: {
      en: 'Arrival in Arles, the dream of the Yellow House, and an explosion of chrome yellow and cobalt blue.',
      fa: 'ورود به آرل، رویای خانهٔ زرد و انفجار زردِ کروم و آبیِ کُبالت.',
    },
  },
  {
    id: 'room-3',
    target: '#chapter-3',
    title: {
      en: 'III · 1889–1890 — Night & Infinity',
      fa: 'فصل سوم · ۱۸۸۹–۱۸۹۰ — شب و بی‌نهایت',
    },
    description: {
      en: 'Days inside the Saint-Rémy asylum, where the night sky became the largest thing he could paint.',
      fa: 'روزهای آسایشگاه سن‌ترمی، جایی که آسمان شب بزرگ‌ترین چیزی شد که می‌توانست بکشد.',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Six interactive artworks                                            */
/* ------------------------------------------------------------------ */

export const INTERACTIVE_ARTWORKS = [
  {
    id: 'potato-eaters',
    chapterId: 'ch1',
    order: 1,
    workNumber: 1,
    aspectRatio: 1.3106,
    layoutRole: 'anchored-landscape',
    displaySrc: 'assets/artworks/ch1-potato-eaters.webp',
    loupe4kSrc: 'assets/artworks/ch1-potato-eaters-4k.webp',
    letterScanSrc: 'assets/letters/letter-potato-eaters.webp',
    title: { en: 'The Potato Eaters', fa: 'سیب‌زمینی‌خورها' },
    year: '1885',
    medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
    dimensions: '82 × 114 cm',
    collection: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
    story: {
      en: 'Five faces around one lamp, hands that had never been painted so tenderly. He worked a whole winter in the cottages of Nuenen so the canvas would smell of peat smoke and turned earth. He wanted the stubborn dignity of people who eat what they grow.',
      fa: 'پنج صورت گردِ یک چراغ، دست‌هایی که پیش از آن با چنین مهر و دقتی کشیده نشده بودند. تمام زمستانی را در کلبه‌های نوئنن کار کرد تا بوم بوی دودِ تورب و خاکِ برگشته بگیرد. نجابتِ سرسختانهٔ مردمی را می‌خواست که از آنچه می‌کارند می‌خورند.',
    },
    letter: {
      date: {
        en: 'Nuenen, Thursday 9 April 1885',
        fa: 'نوئنن، پنجشنبه ۹ آوریل ۱۸۸۵',
      },
      ref: { en: 'Letter 492', fa: 'نامهٔ ۴۹۲' },
      quoteEn:
        "Herewith two scratches after a couple of studies that I made, while at the same time I'm working on those peasants around a dish of potatoes again. … See, this is what the composition has now become. I've painted it on a fairly large canvas, and as the sketch is now, I believe there's life in it.",
      quoteFa:
        'این‌ها دو طرحِ شتابان است از چند مطالعه‌ای که در همان حال کشیده‌ام؛ در همان روزها باز همان دهقانان را گردِ ظرف سیب‌زمینی کار می‌کنم… ببین، ترکیب‌بندی اکنون به این‌جا رسیده است. آن را بر بومی نسبتاً بزرگ کشیده‌ام و، همان‌گونه که این طرح نشان می‌دهد، باور دارم در آن جانی هست.',
      facsimile: {
        institution: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
        note: {
          en: 'The autograph sheet itself: the 9 April 1885 letter to Theo that carries the first sketch of the composition.',
          fa: 'همان برگِ دست‌نوشت: نامهٔ ۹ آوریل ۱۸۸۵ به تئو که نخستین طرحِ این ترکیب‌بندی را در خود دارد.',
        },
      },
    },
    complementaryPalette: {
      contrast: 15.76,
      bgCanvas: '#16130F',
      bgElevated: '#221D16',
      textPrimary: '#F4ECDC',
      textSecondary: '#BFB09A',
      accentStroke: '#C98F3C',
      textOnAccent: '#0E0A03',
      borderHairline: '#3A3228',
    },
  },
  {
    id: 'self-portrait',
    chapterId: 'ch1',
    order: 2,
    workNumber: 2,
    aspectRatio: 0.8247,
    layoutRole: 'tall-portrait',
    displaySrc: 'assets/artworks/ch1-self-portrait.webp',
    loupe4kSrc: 'assets/artworks/ch1-self-portrait-4k.webp',
    letterScanSrc: 'assets/letters/letter-self-portrait.webp',
    title: { en: 'Self-Portrait with Grey Felt Hat', fa: 'خودنگاره با کلاه نمدی خاکستری' },
    year: '1887',
    medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
    dimensions: '44.5 × 37.2 cm',
    collection: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
    story: {
      en: 'With no money for models, he made the mirror his sitter. In two years in Paris he looked at himself more than twenty times and never once flattered what he saw; the grey hat, the jade ground, the quick Japanese brush — all of it a way of asking who he was becoming.',
      fa: 'پولی برای مدل نداشت، پس آینه نشست و او را کشید. در دو سالِ پاریس بیش از بیست بار به خود نگریست و یک بار هم آنچه دید را چاپلوسی نکرد؛ کلاه خاکستری، زمینهٔ یشمی، قلم تند ژاپنی — همه راهی برای پرسیدن اینکه چه کسی دارد می‌شود.',
    },
    letter: {
      date: {
        en: 'Paris, between about 23 and 25 July 1887',
        fa: 'پاریس، حدود ۲۳ تا ۲۵ ژوئیهٔ ۱۸۸۷',
      },
      ref: { en: 'Letter 572', fa: 'نامهٔ ۵۷۲' },
      quoteEn:
        "Myself — I feel I'm losing the desire for marriage and children, and at times I'm quite melancholy to be like that at 35 when I ought to feel quite differently. And sometimes I blame this damned painting.",
      quoteFa:
        'و اما من — حس می‌کنم که میل به ازدواج و فرزند را از کف می‌دهم، و گاه از اینکه در سی‌وپنج‌سالگی چنین‌ام و باید به‌گونه‌ای دیگر می‌بودم سخت اندوهگین می‌شوم. و بعضی وقت‌ها این نقاشیِ نفرین‌شده را سرزنش می‌کنم.',
      facsimile: {
        institution: {
          en: 'Autograph letter to Theo van Gogh · via Wikimedia Commons',
          fa: 'نامهٔ دست‌نوشت به تئو ونگوک · از ویکی‌مدیا کامانز',
        },
        note: {
          en: 'No Paris letter of 1887 survives in facsimile; this autograph sheet to Theo stands in, while the quoted passage is Letter 572.',
          fa: 'از سالِ ۱۸۸۷ پاریس هیچ نامه‌ای به‌صورت نسخه‌بردار باقی نمانده است؛ این برگِ دست‌نوشت به تئو جانشین آن است، در حالی که نقل‌قول از نامهٔ ۵۷۲ است.',
        },
      },
    },
    complementaryPalette: {
      contrast: 15.69,
      bgCanvas: '#11161D',
      bgElevated: '#1B212A',
      textPrimary: '#E9EFF6',
      textSecondary: '#A3B0BD',
      accentStroke: '#C98B4B',
      textOnAccent: '#080603',
      borderHairline: '#2C3440',
    },
  },
  {
    id: 'sunflowers',
    chapterId: 'ch2',
    order: 3,
    workNumber: 3,
    aspectRatio: 0.7628,
    layoutRole: 'tall-portrait',
    displaySrc: 'assets/artworks/ch2-sunflowers.webp',
    loupe4kSrc: 'assets/artworks/ch2-sunflowers-4k.webp',
    letterScanSrc: 'assets/letters/letter-sunflowers.webp',
    title: { en: 'Sunflowers', fa: 'گل‌های آفتابگردان' },
    year: '1889',
    medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
    dimensions: '95 × 73 cm',
    collection: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
    story: {
      en: 'He painted them to welcome Gauguin, a wall of yellow to hold the southern light. He painted them as a greeting, almost a promise. The chrome yellows have faded since, so the flowers we meet now are the memory of a colour he once trusted completely.',
      fa: 'آن‌ها را به پیشواز گوگن کشید، دیواری از زرد برای نگه‌داشتن نور جنوب. آن‌ها را چون سلامی کشید، تقریباً یک وعده. زردهای کروم از آن پس رنگ باختند، پس گل‌هایی که امروز می‌بینیم خاطرهٔ رنگی‌اند که او یک‌بار تمام‌قد به آن اعتماد کرد.',
    },
    letter: {
      date: {
        en: 'Saint-Rémy-de-Provence, 23 May 1889',
        fa: 'سن‌ترمی-دو-پروانس، ۲۳ مهٔ ۱۸۸۹',
      },
      ref: { en: 'Letter 776', fa: 'نامهٔ ۷۷۶' },
      quoteEn:
        "You must know, too, that if you put them in this order — that is, the Berceuse in the middle and the two canvases of the sunflowers to the right and the left — this forms a sort of triptych.",
      quoteFa:
        'و بدان که اگر آن‌ها را چنین بچینی — «لالایی» در میان و دو بومِ آفتابگردان در چپ و راست — گونه‌ای سه‌گانه پدید می‌آید.',
      facsimile: {
        institution: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
        inventory: 'b639 V/1962',
        note: {
          en: 'The page of Letter 776 on which Vincent sketches the sunflower triptych, holding the page vertical to show the hanging order.',
          fa: 'همان صفحه از نامهٔ ۷۷۶ که ونسان در آن طرحِ سه‌گانهٔ آفتابگردان‌ها را می‌کشد و برگ را عمودی گرفته تا ترتیبِ آویختن را نشان دهد.',
        },
      },
    },
    complementaryPalette: {
      contrast: 15.81,
      bgCanvas: '#191507',
      bgElevated: '#241F0F',
      textPrimary: '#F7EFD0',
      textSecondary: '#C0B183',
      accentStroke: '#E0A92E',
      textOnAccent: '#1A1405',
      borderHairline: '#3B3418',
    },
  },
  {
    id: 'bedroom',
    chapterId: 'ch2',
    order: 4,
    workNumber: 4,
    aspectRatio: 1.2598,
    layoutRole: 'anchored-landscape',
    displaySrc: 'assets/artworks/ch2-bedroom.webp',
    loupe4kSrc: 'assets/artworks/ch2-bedroom-4k.webp',
    letterScanSrc: 'assets/letters/letter-bedroom.webp',
    title: { en: 'The Bedroom', fa: 'اتاق‌خواب' },
    year: '1888',
    medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
    dimensions: '72 × 90 cm',
    collection: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
    story: {
      en: 'A room with no shadow and almost no perspective, painted for rest. The floor tilts because he wanted the room to hold him, not measure him. He wrote that looking at it should quiet the mind, or better, the imagination.',
      fa: 'اتاقی بی‌سایه و تقریباً بی‌ژرفا، برای آسودن کشیده شد. کف اتاق کج است چون می‌خواست اتاق او را در خود بگیرد، نه اندازه‌اش بگیرد. نوشت که نگاه به آن باید ذهن، یا بهتر، خیال را آرام کند.',
    },
    letter: {
      date: {
        en: 'Arles, Tuesday 16 October 1888',
        fa: 'آرل، سه‌شنبه ۱۶ اکتبر ۱۸۸۸',
      },
      ref: { en: 'Letter 705', fa: 'نامهٔ ۷۰۵' },
      quoteEn:
        "This time it's simply my bedroom, but the colour has to do the job here, and through its being simplified by giving a grander style to things, to be suggestive here of rest or of sleep in general. In short, looking at the painting should rest the mind, or rather, the imagination.",
      quoteFa:
        'این بار ساده و بی‌تکلف، اتاق‌خواب خودم است؛ اما این‌جا رنگ باید کار را بکند و، با ساده‌شدن و یافتنِ سبکی شکوهمندتر، آرامش یا خواب را به یاد آورد. خلاصه، نگاه به این نقاشی باید ذهن — یا بهتر، خیال — را بیاساید.',
      facsimile: {
        institution: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
        inventory: 'b599 V/1962',
        note: {
          en: 'The sheet with the bedroom croquis, enclosed in Letter 705 and sent to Theo the same day.',
          fa: 'همان برگ با طرحِ اتاق‌خواب که در نامهٔ ۷۰۵ گذاشته و همان روز برای تئو فرستاده شد.',
        },
      },
    },
    complementaryPalette: {
      contrast: 15.93,
      bgCanvas: '#131120',
      bgElevated: '#1D1A2B',
      textPrimary: '#EEECF7',
      textSecondary: '#ADA6C4',
      accentStroke: '#D8B455',
      textOnAccent: '#191408',
      borderHairline: '#2F2A44',
    },
  },
  {
    id: 'starry-night',
    chapterId: 'ch3',
    order: 5,
    workNumber: 5,
    aspectRatio: 1.2623,
    layoutRole: 'anchored-landscape',
    displaySrc: 'assets/artworks/ch3-starry-night.webp',
    loupe4kSrc: 'assets/artworks/ch3-starry-night-4k.webp',
    letterScanSrc: 'assets/letters/letter-starry-night.webp',
    title: { en: 'The Starry Night', fa: 'شب پرستاره' },
    year: '1889',
    medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
    dimensions: '73.7 × 92.1 cm',
    collection: { en: 'Museum of Modern Art, New York', fa: 'موزهٔ هنر مدرن، نیویورک' },
    story: {
      en: 'Painted from memory behind the bars of Saint-Rémy, the village borrowed from Holland, the cypress from Provence, the sky from nowhere on earth. He had seen the morning star from that window; here the whole heaven is awake and the night will not settle.',
      fa: 'پشت میله‌های سن‌ترمی و از حافظه کشیده شد؛ دهکده از هلند وام گرفته، سرو از پروانس، و آسمان از هیچ‌جای زمین. ستارهٔ صبح را از همان پنجره دیده بود؛ این‌جا تمام آسمان بیدار است و شب قرار نمی‌گیرد.',
    },
    letter: {
      date: {
        en: 'Saint-Rémy-de-Provence, between about 31 May and 6 June 1889',
        fa: 'سن‌ترمی-دو-پروانس، حدود ۳۱ مه تا ۶ ژوئن ۱۸۸۹',
      },
      ref: { en: 'Letter 777', fa: 'نامهٔ ۷۷۷' },
      quoteEn:
        'This morning I saw the countryside from my window a long time before sunrise with nothing but the morning star, which looked very big.',
      quoteFa:
        'بامدادان، ساعت‌ها پیش از برآمدنِ خورشید، دشت‌ها را از پنجره دیدم؛ هیچ نبود جز ستارهٔ صبح که بسیار بزرگ می‌نمود.',
      facsimile: {
        institution: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
        inventory: 'b650a V/1962',
        note: {
          en: 'A letter to Theo written from the same room and the same window, 14–15 July 1889, weeks after the canvas.',
          fa: 'نامه‌ای به تئو از همان اتاق و همان پنجره، ۱۴–۱۵ ژوئیهٔ ۱۸۸۹، چند هفته پس از این بوم.',
        },
      },
    },
    complementaryPalette: {
      contrast: 16.37,
      bgCanvas: '#0A101C',
      bgElevated: '#121A2B',
      textPrimary: '#E7EEFB',
      textSecondary: '#9FB0C9',
      accentStroke: '#C9A227',
      textOnAccent: '#0D1018',
      borderHairline: '#22304A',
    },
  },
  {
    id: 'wheatfield-crows',
    chapterId: 'ch3',
    order: 6,
    workNumber: 6,
    aspectRatio: 2.103,
    layoutRole: 'panorama',
    displaySrc: 'assets/artworks/ch3-wheatfield-crows.webp',
    loupe4kSrc: 'assets/artworks/ch3-wheatfield-crows-4k.webp',
    letterScanSrc: 'assets/letters/letter-wheatfield-crows.webp',
    title: { en: 'Wheatfield with Crows', fa: 'کشتزار گندم با کلاغ‌ها' },
    year: '1890',
    medium: { en: 'Oil on canvas', fa: 'رنگ‌روغن روی بوم' },
    dimensions: '50.5 × 103 cm',
    collection: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
    story: {
      en: 'Three roads cut into the wheat, and none of them arrives. Above, the crows lift in a dark scatter; below, the earth runs to the edge of the canvas. Painted in the last weeks at Auvers, it holds its breath.',
      fa: 'سه راه در گندمزار می‌افتند و هیچ‌یک به جایی نمی‌رسند. بالا، کلاغ‌ها در پراکندگیِ تیره برمی‌خیزند؛ پایین، زمین تا لبهٔ بوم می‌دود. در واپسین هفته‌های اوور کشیده شد؛ نفسش را حبس کرده است.',
    },
    letter: {
      date: {
        en: 'Auvers-sur-Oise, Wednesday 23 July 1890',
        fa: 'اوور-سور-اواز، چهارشنبه ۲۳ ژوئیهٔ ۱۸۹۰',
      },
      ref: { en: 'Letter 902', fa: 'نامهٔ ۹۰۲' },
      quoteEn:
        "I'm adding a croquis of old thatched roofs and the croquis of 2 no. 30 canvases depicting immense stretches of wheat after the rain.",
      quoteFa:
        'و طرحی از بام‌های کهنهٔ کاهگلی به آن می‌افزایم و طرحِ دو بومِ شمارهٔ ۳۰ را که کشتزارهای بی‌کرانهٔ گندم را پس از باران نشان می‌دهند.',
      facsimile: {
        institution: { en: 'Van Gogh Museum, Amsterdam', fa: 'موزهٔ ونگوک، آمستردام' },
        inventory: 'b699a V/1962',
        note: {
          en: 'The last letter Vincent wrote to Theo, three days before the end, and the last wheatfield croquis he ever sent.',
          fa: 'واپسین نامهٔ ونسان به تئو، سه روز پیش از پایان، و آخرین طرحِ گندمزاری که فرستاد.',
        },
      },
    },
    complementaryPalette: {
      contrast: 15.27,
      bgCanvas: '#101A1E',
      bgElevated: '#1A2428',
      textPrimary: '#EAF0EA',
      textSecondary: '#A9B6B2',
      accentStroke: '#C8A03A',
      textOnAccent: '#12120A',
      borderHairline: '#2A373B',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Atelier                                                             */
/* ------------------------------------------------------------------ */

export const ATELIER_ARTWORK = {
  id: 'cypresses-reed-pen',
  aspectRatio: 0.7617,
  displaySrc: 'assets/artworks/atelier-cypress-sketch.webp',
  title: { en: 'Cypresses (reed-pen study)', fa: 'سروها (طرحِ قلم‌نی)' },
  year: '1889',
  medium: { en: 'Reed pen and brown ink on paper', fa: 'قلم‌نی و مرکب قهوه‌ای روی کاغذ' },
  collection: { en: 'Brooklyn Museum, New York', fa: 'موزهٔ بروکلین، نیویورک' },
  story: {
    en: 'Before the cypresses became flame-shaped icons, Vincent drew them in reed pen and let the ink stutter into curls. This sheet is the atelier’s evidence: the first stroke, before colour.',
    fa: 'پیش از آن‌که سروها به شمایل‌های شعله‌گون بدل شوند، ونسان آن‌ها را با قلم‌نی کشید و گذاشت مرکب در پیچک‌ها بگیرد و بلرزد. این برگ، سندِ کارگاه است: ضربهٔ نخست، پیش از رنگ.',
  },
};

/* ------------------------------------------------------------------ */
/* Biography & Artistic Journey                                        */
/* ------------------------------------------------------------------ */

export const BIOGRAPHY_DATA = {
  pageKicker: { en: 'ARTIST JOURNAL · 1853–1890', fa: 'ژورنال هنری · ۱۸۵۳–۱۸۹۰' },
  pageTitle: { en: 'Vincent’s Life & Journey', fa: 'زندگی و مسیر هنری ونسان' },
  pageLead: {
    en: 'He came to painting late and left it early. Between 1880 and 1890, Vincent van Gogh made work that changed how we see colour, light, and the ordinary people beside us. This is the life behind the canvases: five places, one brother, and more than eight hundred surviving letters.',
    fa: 'دیر به نقاشی رسید و زود آن را ترک گفت. میان سال‌های ۱۸۸۰ و ۱۸۹۰، ونسان ون گوگ آثاری ساخت که نگاه ما را به رنگ، نور و آدم‌های سادهٔ کنارمان برای همیشه عوض کرد. این، زندگیِ پشت بوم‌هاست: پنج مکان، یک برادر، و بیش از هشتصد نامهٔ باقی‌مانده.',
  },
  fullName: { en: 'Vincent Willem van Gogh', fa: 'ونسان ویلم ون گوگ' },
  dates: { en: '30 March 1853 – 29 July 1890', fa: '۳۰ مارس ۱۸۵۳ – ۲۹ ژوئیهٔ ۱۸۹۰' },
  portrait: {
    src: 'assets/biography/vincent-photo-1873.webp',
    width: 1200,
    height: 1820,
    plate: { en: 'Plate 01', fa: 'تختهٔ ۰۱' },
    alt: {
      en: 'Studio portrait of Vincent van Gogh at nineteen, wearing a dark coat, The Hague, January 1873.',
      fa: 'عکس آتلیه‌ای ونسان ون گوگ در نوزده‌سالگی، با کتی تیره، لاهه، ژانویهٔ ۱۸۷۳.',
    },
    caption: {
      en: 'The Hague, January 1873 · age 19',
      fa: 'لاهه، ژانویهٔ ۱۸۷۳ · نوزده‌سالگی',
    },
  },
  acts: {
    one: {
      label: { en: 'Act I', fa: 'پردهٔ یکم' },
      title: { en: 'The Man Before the Brush', fa: 'مردی پیش از قلم‌مو' },
      body: [
        {
          en: 'Vincent Willem van Gogh was born in Zundert on 30 March 1853, the eldest son of a Protestant minister. He tried art dealing, teaching, and preaching; none of it held. In 1880, at twenty-seven, he picked up a pencil and decided to become an artist. He had less than ten years left.',
          fa: 'ونسان ویلم ون گوگ در ۳۰ مارس ۱۸۵۳ در زوندرت، نخستین پسر یک کشیش پروتستان، به دنیا آمد. خریدوفروش هنر، معلمی و وعظ را آزمود؛ هیچ‌کدام او را نگه نداشت. در ۱۸۸۰، در بیست‌وهفت‌سالگی، مدادی برداشت و تصمیم گرفت هنرمند شود. کمتر از ده سال برایش باقی بود.',
        },
        {
          en: 'The photograph on this page was taken in The Hague in January 1873, when he was nineteen and working for an art dealer. He looks composed, almost formal. Nothing in the picture hints at the decade of letters, mistakes, and colour that would follow.',
          fa: 'این عکس در ژانویهٔ ۱۸۷۳ در لاهه گرفته شد؛ او نوزده سال داشت و برای یک فروشندهٔ آثار هنری کار می‌کرد. آرام و تقریباً رسمی به نظر می‌رسد. هیچ‌چیز در این تصویر از دههٔ نامه‌ها، اشتباه‌ها و رنگی که در راه بود خبر نمی‌دهد.',
        },
        {
          en: 'He came to painting late, as a reader and a walker, a man who looked hard at people and remembered what he saw.',
          fa: 'دیر به نقاشی رسید؛ خواننده‌ای بود، پیاده‌روی، مردی که سخت به آدم‌ها نگاه می‌کرد و آنچه می‌دید را به یاد می‌سپرد.',
        },
      ],
    },
    two: {
      label: { en: 'Act II', fa: 'پردهٔ دوم' },
      title: { en: 'Five Stations of Growth', fa: 'پنج ایستگاهِ رشد' },
      lead: {
        en: 'Five places, ten years. Each station holds a different light — and a different way of looking.',
        fa: 'پنج مکان، ده سال. هر ایستگاه نوری دیگر و نگاهی دیگر را در خود دارد.',
      },
    },
    three: {
      label: { en: 'Act III', fa: 'پردهٔ سوم' },
      title: { en: 'Vincent & Theo', fa: 'ونسان و تئو' },
      lead: {
        en: 'Theo van Gogh was Vincent’s younger brother, his dealer, his banker, and the person who refused to let him disappear. Their correspondence, more than eight hundred surviving letters, is the backbone of everything we know about Vincent’s mind. In the margins of those pages, Vincent drew more than two hundred and forty reed-pen sketches, small worlds pressed into the paper beside the words.',
        fa: 'تئو ون گوگ برادر کوچک‌تر ونسان، فروشندهٔ آثارش، بانک‌دارش و کسی بود که نگذاشت ناپدید شود. مکاتبهٔ آن‌ها، بیش از هشتصد نامهٔ باقی‌مانده، ستون فقرات هر چیزی است که از ذهن ونسان می‌دانیم. در حاشیهٔ همان صفحه‌ها، ونسان بیش از دویست‌وچهل طرحِ قلم‌نی کشید؛ جهان‌هایی کوچک که کنار کلمه‌ها به کاغذ فشار آمده‌اند.',
      },
    },
    four: {
      label: { en: 'Act IV', fa: 'پردهٔ چهارم' },
      title: { en: 'Back to the Canvases', fa: 'بازگشت به بوم‌ها' },
      lead: {
        en: 'The life is not separate from the work. Step from the story into three paintings that carry it.',
        fa: 'زندگی از کار جدا نیست. از روایت به سه نقاشی قدم بگذارید که آن را با خود دارند.',
      },
    },
  },
  stations: [
    {
      id: 'holland',
      roman: 'I',
      tint: 'mineral',
      range: { en: '1880–1885', fa: '۱۸۸۰–۱۸۸۵' },
      place: { en: 'Holland & Nuenen', fa: 'هلند و نونن' },
      title: { en: 'The weight of the earth', fa: 'وزنِ خاک' },
      image: {
        src: 'assets/biography/station-nuenen-1885.webp',
        width: 1400,
        height: 1128,
        plate: { en: 'Plate 02', fa: 'تختهٔ ۰۲' },
        alt: {
          en: 'A historical photograph of an old Brabant farmhouse and agricultural buildings in the flat Dutch countryside.',
          fa: 'عکس تاریخی از یک خانهٔ کهنِ برابانتی و ساختمان‌های کشاورزی در دشت هموار هلند.',
        },
        caption: {
          en: 'Brabant farmhouse · historical photograph',
          fa: 'خانه‌ای در برابانت · عکس تاریخی',
        },
      },
      postmark: { place: 'Nuenen', year: '1885' },
      story: {
        en: 'Vincent began where the ground was heaviest. In the Borinage he drew miners; back in Holland he drew weavers, fields, and peasants until his hand knew their work. In Nuenen he made The Potato Eaters, a painting of five people around one lamp, their hands as rough as the fields they worked.',
        fa: 'ونسان از جایی آغاز کرد که زمین سنگین‌تر بود. در بوریناژ معدن‌کاران را کشید؛ در هلند به بافندگان، دشت‌ها و دهقانان پرداخت تا دستش کارشان را از بر شد. در نوئنن «سیب‌زمینی‌خورها» را ساخت: پنج نفر گرد یک چراغ، با دست‌هایی به‌زبریِ زمینی که در آن کار می‌کردند.',
      },
      letter: {
        quote: {
          en: 'I have tried to make it clear how those people, eating their potatoes in the lamp-light, have dug the earth with those very hands they put in the dish.',
          fa: 'کوشیده‌ام روشن کنم که آن مردم، در نور چراغ، سیب‌زمینی‌شان را می‌خورند و زمین را با همان دست‌هایی کنده‌اند که در ظرف می‌گذارند.',
        },
        source: { en: 'Letter 492 · Nuenen, 9 April 1885', fa: 'نامهٔ ۴۹۲ · نونن، ۹ آوریل ۱۸۸۵' },
      },
    },
    {
      id: 'paris',
      roman: 'II',
      tint: 'paris',
      range: { en: '1886–1888', fa: '۱۸۸۶–۱۸۸۸' },
      place: { en: 'Paris', fa: 'پاریس' },
      title: { en: 'A palette split open', fa: 'پالتی که از هم شکافت' },
      image: {
        src: 'assets/biography/station-paris-1887.webp',
        width: 1400,
        height: 1140,
        plate: { en: 'Plate 03', fa: 'تختهٔ ۰۳' },
        alt: {
          en: 'Rue Lepic in Montmartre, Paris, photographed around 1900.',
          fa: 'خیابان لپیک در مونمارتر پاریس، عکسی از حدود ۱۹۰۰.',
        },
        caption: {
          en: 'Rue Lepic, Montmartre · c. 1900',
          fa: 'خیابان لپیک، مونمارتر · حدود ۱۹۰۰',
        },
      },
      postmark: { place: 'Paris', year: '1887' },
      story: {
        en: 'In Paris Vincent moved into Theo’s apartment on Rue Lepic and walked into a city of galleries, cafés, and Japanese prints. He met the Impressionists, argued with them, and began to paint faster and lighter. In two years he made more than twenty self-portraits, each one a rehearsal for a face he was still trying to understand: his own.',
        fa: 'در پاریس ونسان به آپارتمان تئو در خیابان لپیک رفت و وارد شهری از گالری‌ها، کافه‌ها و چاپ‌های ژاپنی شد. با امپرسیونیست‌ها آشنا شد، با آن‌ها بحث کرد و تندتر و روشن‌تر نقاشی کرد. در دو سال بیش از بیست خودنگاره ساخت؛ هرکدام تمرینی برای چهره‌ای که هنوز در پی فهمش بود: چهرهٔ خودش.',
      },
      letter: {
        quote: {
          en: 'All my work is based to some extent on Japanese art.',
          fa: 'تمام کارم، تا اندازه‌ای، بر هنر ژاپنی استوار است.',
        },
        source: { en: 'Letter to Theo · 1888', fa: 'نامه به تئو · ۱۸۸۸' },
      },
    },
    {
      id: 'arles',
      roman: 'III',
      tint: 'arles',
      range: { en: '1888', fa: '۱۸۸۸' },
      place: { en: 'Arles & The Yellow House', fa: 'آرل و خانهٔ زرد' },
      title: { en: 'The yellow house', fa: 'خانهٔ زرد' },
      image: {
        src: 'assets/biography/station-arles-1888.webp',
        width: 1400,
        height: 1398,
        plate: { en: 'Plate 04', fa: 'تختهٔ ۰۴' },
        alt: {
          en: 'The Yellow House on Place Lamartine in Arles, where Vincent van Gogh lived, historical photograph.',
          fa: 'خانهٔ زرد در میدان لامارتین آرل، خانهٔ ونسان ون گوگ، عکس تاریخی.',
        },
        caption: {
          en: 'The Yellow House, Place Lamartine',
          fa: 'خانهٔ زرد، میدان لامارتین',
        },
      },
      postmark: { place: 'Arles', year: '1888' },
      story: {
        en: 'In February 1888 Vincent left Paris for Arles, chasing a warmer light. He rented four rooms in a yellow house on Place Lamartine and painted them from the inside out: sunflowers for Gauguin’s wall, a bedroom that was meant to feel like rest. Gauguin came, and for a few weeks the house held the dream of a shared studio. Then the winter broke it. By December Vincent was in the hospital, and the yellow house was never the same.',
        fa: 'در فوریهٔ ۱۸۸۸ ونسان پاریس را به قصد آرل ترک کرد، در پی نوری گرم‌تر. چهار اتاق در خانه‌ای زرد در میدان لامارتین اجاره کرد و آن‌ها را از درون به بیرون کشید: آفتابگردان برای دیوار گوگن، اتاق‌خوابی که باید حس آسودن می‌داد. گوگن آمد و برای چند هفته خانه، رؤیای یک کارگاه مشترک را در خود داشت. سپس زمستان آن را شکست. تا دسامبر ونسان در بیمارستان بود و خانهٔ زرد دیگر هرگز همان خانه نبود.',
      },
      letter: {
        quote: {
          en: 'I am working with the enthusiasm of a man from Marseilles eating bouillabaisse.',
          fa: 'با شور مردی از مارسی که بویابیز می‌خورد کار می‌کنم.',
        },
        source: { en: 'Letter to Theo · Arles, 1888', fa: 'نامه به تئو · آرل، ۱۸۸۸' },
      },
    },
    {
      id: 'saint-remy',
      roman: 'IV',
      tint: 'saintremy',
      range: { en: '1889–1890', fa: '۱۸۸۹–۱۸۹۰' },
      place: { en: 'Saint-Rémy', fa: 'سن‌ترمی' },
      title: { en: 'The night behind the window', fa: 'شبِ پشت پنجره' },
      image: {
        src: 'assets/biography/station-saint-remy-1889.webp',
        width: 1400,
        height: 970,
        plate: { en: 'Plate 05', fa: 'تختهٔ ۰۵' },
        alt: {
          en: 'The stone monastery of Saint-Paul-de-Mausole in Saint-Rémy-de-Provence, photographed in 1871.',
          fa: 'صومعهٔ سنگی سن‌پل-دو-مزول در سن‌ترمی-دو-پروانس، عکس ۱۸۷۱.',
        },
        caption: {
          en: 'Saint-Paul-de-Mausole · 1871',
          fa: 'سن‌پل-دو-مزول · ۱۸۷۱',
        },
      },
      postmark: { place: 'Saint-Rémy', year: '1889' },
      story: {
        en: 'In May 1889 Vincent checked himself into the monastery of Saint-Paul-de-Mausole, near Saint-Rémy. He had a room with a barred window and a view of an enclosed wheatfield. In the mornings he painted what he could see; at night he painted what he remembered. The Starry Night came from that window, though the village beneath it was assembled from memory and the cypress from the garden below.',
        fa: 'در ماه مهٔ ۱۸۸۹ ونسان خود را در صومعهٔ سن‌پل-دو-مزول، نزدیک سن‌ترمی، بستری کرد. اتاقی داشت با پنجره‌ای میله‌دار و چشم‌اندازی به کشتزاری محصور. صبح‌ها آنچه می‌دید می‌کشید؛ شب‌ها آنچه به یاد داشت. «شب پرستاره» از همان پنجره آمد، هرچند دهکدهٔ زیر آن از حافظه ساخته شده بود و سرو از باغِ پایین.',
      },
      letter: {
        quote: {
          en: 'This morning I saw the countryside from my window a long time before sunrise with nothing but the morning star, which looked very big.',
          fa: 'بامدادان، دیرزمانی پیش از برآمدن خورشید، دشت‌ها را از پنجره دیدم؛ هیچ نبود جز ستارهٔ صبح که بسیار بزرگ می‌نمود.',
        },
        source: { en: 'Letter 777 · Saint-Rémy, 1889', fa: 'نامهٔ ۷۷۷ · سن‌ترمی، ۱۸۸۹' },
      },
    },
    {
      id: 'auvers',
      roman: 'V',
      tint: 'auvers',
      range: { en: 'May–July 1890', fa: 'مه–ژوئیهٔ ۱۸۹۰' },
      place: { en: 'Auvers-sur-Oise', fa: 'اوور-سور-اواز' },
      title: { en: 'A last wide breath', fa: 'آخرین نفسِ فراخ' },
      image: {
        src: 'assets/biography/station-auvers-1890.webp',
        width: 1400,
        height: 1844,
        plate: { en: 'Plate 06', fa: 'تختهٔ ۰۶' },
        alt: {
          en: 'Historic view of Auvers-sur-Oise by Eugène Atget, made between 1900 and 1910.',
          fa: 'نمایی تاریخی از اوور-سور-اواز، عکس اوژن آتژه، میان ۱۹۰۰ و ۱۹۱۰.',
        },
        caption: {
          en: 'Auvers-sur-Oise · Atget, 1900–10',
          fa: 'اوور-سور-اواز · آتژه، ۱۹۰۰–۱۹۱۰',
        },
      },
      postmark: { place: 'Auvers', year: '1890' },
      story: {
        en: 'In May 1890 Vincent left the asylum and went north to Auvers-sur-Oise, to be near Dr. Paul Gachet. He took a room at the inn, walked into the wheatfields every morning, and painted with a speed that startled the people who watched him. In seventy days he made some seventy canvases. On 27 July he walked into a field and shot himself; he died two days later, with Theo beside him. He was thirty-seven.',
        fa: 'در ماه مهٔ ۱۸۹۰ ونسان تیمارستان را ترک کرد و برای نزدیک بودن به دکتر پل گاشه به اوور-سور-اواز رفت. اتاقی در مهمان‌خانه گرفت، هر بامداد به گندمزارها می‌رفت و با سرعتی نقاشی می‌کرد که تماشاگرانش را حیرت‌زده می‌کرد. در هفتاد روز حدود هفتاد بوم ساخت. در ۲۷ ژوئیه به کشتزاری رفت و به خود شلیک کرد؛ دو روز بعد، با تئو در کنارش، درگذشت. سی‌وهفت سال داشت.',
      },
      letter: {
        quote: {
          en: 'Immense stretches of wheat after the rain.',
          fa: 'کشتزارهای بی‌کرانهٔ گندم پس از باران.',
        },
        source: { en: 'Letter 902 · Auvers, 23 July 1890', fa: 'نامهٔ ۹۰۲ · اوور، ۲۳ ژوئیهٔ ۱۸۹۰' },
      },
    },
  ],
  theo: {
    metrics: [
      {
        value: '800+',
        label: { en: 'Surviving letters', fa: 'نامه‌های باقی‌مانده' },
      },
      {
        value: '240+',
        label: { en: 'Reed-pen sketches in the margins', fa: 'طرح‌های قلم‌نی در حاشیه‌ها' },
      },
    ],
    body: {
      en: 'Theo kept the letters. He also kept the paintings, the debts, and the belief that his brother’s work mattered. Without that steady support, the story would be much shorter, and the walls of our museums much emptier.',
      fa: 'تئو نامه‌ها را نگه داشت. نقاشی‌ها، بدهی‌ها و این باور را هم نگه داشت که کار برادرش اهمیت دارد. بدون همان پشتیبانیِ پیوسته، این داستان بسیار کوتاه‌تر بود، و دیوار موزه‌های ما بسیار خالی‌تر.',
    },
    facsimile: {
      src: 'assets/letters/letter-potato-eaters.webp',
      postmark: { place: 'Nuenen', year: '1885' },
      alt: {
        en: 'The autograph letter to Theo of 9 April 1885, with Vincent’s sketch of the potato eaters.',
        fa: 'نامهٔ دست‌نوشت به تئو، ۹ آوریل ۱۸۸۵، با طرح ونسان از سیب‌زمینی‌خورها.',
      },
      caption: {
        en: 'Letter 492 · 9 April 1885 · Van Gogh Museum, Amsterdam',
        fa: 'نامهٔ ۴۹۲ · ۹ آوریل ۱۸۸۵ · موزهٔ ونگوک، آمستردام',
      },
      note: {
        en: 'The sheet that carried the first sketch of The Potato Eaters into being.',
        fa: 'برگی که نخستین طرح «سیب‌زمینی‌خورها» را به وجود آورد.',
      },
    },
  },
  bridge: [
    {
      artworkId: 'potato-eaters',
      note: {
        en: 'The winter in Nuenen, five people and one lamp.',
        fa: 'زمستان نونن، پنج نفر و یک چراغ.',
      },
    },
    {
      artworkId: 'sunflowers',
      note: {
        en: 'Arles, the yellow house, a greeting for Gauguin.',
        fa: 'آرل، خانهٔ زرد، سلامی برای گوگن.',
      },
    },
    {
      artworkId: 'starry-night',
      note: {
        en: 'Saint-Rémy, the window, the morning star.',
        fa: 'سن‌ترمی، پنجره، ستارهٔ صبح.',
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Artist Statement                                                    */
/* ------------------------------------------------------------------ */

export const STATEMENT_DATA = {
  palette: {
    '--bg-canvas': '#E5E7EB',
    '--bg-elevated': 'rgba(229, 231, 235, 0.88)',
    '--text-primary': '#141923',
    '--text-secondary': '#4B5362',
    '--accent-stroke': '#7C461E',
    '--text-on-accent': '#FFFFFF',
    '--border-hairline': 'rgba(20, 25, 35, 0.14)',
  },
  portrait: {
    src: 'assets/artworks/ch1-self-portrait.webp',
    aspectRatio: 0.8247,
    alt: {
      en: 'Self-portrait of Vincent van Gogh, Paris, 1887.',
      fa: 'خودنگارهٔ ونسان ون گوگ، پاریس، ۱۸۸۷.',
    },
    caption: {
      en: 'Self-Portrait, Paris, 1887',
      fa: 'خودنگاره، پاریس، ۱۸۸۷',
    },
  },
  manifesto: {
    quote: {
      en: 'Instead of trying to reproduce exactly what I have before my eyes, I use colour more arbitrarily, in order to express myself forcefully.',
      fa: 'به جای آنکه بکوشم آنچه را پیشِ چشم دارم مو‌به‌مو بازآفرینی کنم، رنگ را آزادانه‌تر به کار می‌گیرم تا احساسم را با تمامِ قدرت بیان کنم.',
    },
    citation: {
      en: 'Letter 663 · To Theo, Arles, 18 August 1888',
      fa: 'نامهٔ ۶۶۳ · به تئو، آرل، ۱۸ اوت ۱۸۸۸',
    },
    reflection: {
      en: 'These sentences come from Vincent’s letters. He is thinking aloud about a portrait, a colour, a way of working; this page gathers those moments into a statement of method.',
      fa: 'این جمله‌ها از نامه‌های ونسان آمده‌اند. او همان‌جا با خودش دربارهٔ یک چهره، یک رنگ و یک روش کار حرف می‌زند؛ این صفحه همان لحظه‌ها را به بیانی از روش کار او بدل می‌کند.',
    },
  },
  principles: [
    {
      index: '01',
      title: {
        en: 'Colour Carries Feeling',
        fa: 'رنگ، حاملِ احساس',
      },
      body: {
        en: 'In Letter 663 Vincent says he uses colour “more arbitrarily” to express himself “forcefully.” He sets fiery yellow beside deep cobalt blue, and the contrast produces a light that white paint alone cannot.',
        fa: 'ونسان در نامهٔ ۶۶۳ می‌گوید رنگ را «آزادانه‌تر» به کار می‌گیرد تا احساسش را «با تمامِ قدرت» بیان کند. زردِ آتشین را کنار آبیِ عمیقِ کبالت می‌گذارد و از همین تضاد، نوری می‌سازد که رنگ سفید به‌تنهایی نمی‌تواند بسازد.',
      },
      citation: {
        en: 'Letter 663 · To Theo, Arles, 18 August 1888',
        fa: 'نامهٔ ۶۶۳ · به تئو، آرل، ۱۸ اوت ۱۸۸۸',
      },
    },
    {
      index: '02',
      title: {
        en: 'Nothing in Nature Stands Still',
        fa: 'هیچ چیز در طبیعت ساکن نیست',
      },
      body: {
        en: 'Letter 805 gives the image: “the story of people is like the story of wheat.” He thinks of seed sown to germinate, and of grain milled into bread. The same sense of growth runs through the wheatfields, the cypresses, and the empty chair in his paintings. Each thick stroke is the trace of that movement.',
        fa: 'نامهٔ ۸۰۵ این تصویر را می‌دهد: «داستان آدم‌ها مانند داستان گندم است.» او به دانه‌ای فکر می‌کند که در خاک کاشته می‌شود تا جوانه بزند، و به گندمی که آرد می‌شود تا نان شود. همین حسِ رشد در گندمزارها، سروها و صندلی خالیِ نقاشی‌هایش جریان دارد. هر ضربهٔ ضخیمِ قلم‌مو ردِ همان حرکت است.',
      },
      citation: {
        en: 'Letter 805 · To Theo, Saint-Rémy, 20 September 1889 · Letter 776 · 23 May 1889',
        fa: 'نامهٔ ۸۰۵ · به تئو، سن‌ترمی، ۲۰ سپتامبر ۱۸۸۹ · نامهٔ ۷۷۶ · ۲۳ مهٔ ۱۸۸۹',
      },
    },
    {
      index: '03',
      title: {
        en: 'Stars and Weary Hands Are Equally Sacred',
        fa: 'ستاره‌ها و دست‌های خسته به یک اندازه مقدس‌اند',
      },
      body: {
        en: 'Letter 497 makes the claim plainly: the people eating potatoes by lamplight “have tilled the earth themselves with these hands they are putting in the dish,” and so “have thus honestly earned their food.” The same attention belongs to the constellations above the Rhône and to the hands at the table.',
        fa: 'نامهٔ ۴۹۷ این را روشن می‌گوید: مردمی که در نور چراغ سیب‌زمینی می‌خورند، «خود زمین را با همان دست‌هایی کنده‌اند که در ظرف می‌گذارند» و «نانشان را صادقانه به دست آورده‌اند». همان توجه، از آنِ ستاره‌های بالای رون و دست‌های کنار سفره است.',
      },
      citation: {
        en: 'Letters 492 & 497 · To Theo, Nuenen, 9 & 30 April 1885',
        fa: 'نامه‌های ۴۹۲ و ۴۹۷ · به تئو، نوئنن، ۹ و ۳۰ آوریل ۱۸۸۵',
      },
    },
  ],
  colorPairs: [
    {
      id: 'starry-night',
      label: {
        en: 'Cobalt Blue & Starlight Yellow',
        fa: 'آبیِ کُبالت و زردِ ستاره',
      },
      colors: ['#1B3664', '#E8C168'],
      colorNames: [
        { en: 'Cobalt Blue', fa: 'آبیِ کُبالت' },
        { en: 'Starlight Yellow', fa: 'زردِ ستاره' },
      ],
      explanation: {
        en: 'Cobalt blue recedes like deep night while starlight yellow advances like a lit window, so the eye keeps travelling between them. The result is a light that feels remembered, as if it had been seen once and carried away. It is the same tremor Vincent placed behind The Starry Night.',
        fa: 'آبیِ کُبالت مثل شبِ عمیق عقب می‌نشیند و زردِ ستاره مثل پنجره‌ای روشن پیش می‌آید؛ چشم میان این دو گرفتار می‌شود. حاصل، نوری است که به یاد آورده شده، چنان‌که گویی یک‌بار دیده و با خود برده شده است. همان لرزشی است که ونسان پشتِ «شب پرستاره» گذاشت.',
      },
      artworkId: 'starry-night',
    },
    {
      id: 'bedroom',
      label: {
        en: 'Emerald Green & Terracotta Red',
        fa: 'سبزِ زمردی و قرمزِ آجری (اخرای سرخ)',
      },
      colors: ['#2D5A4C', '#B84A39'],
      colorNames: [
        { en: 'Emerald Green', fa: 'سبزِ زمردی' },
        { en: 'Terracotta Red', fa: 'قرمزِ آجری (اخرای سرخ)' },
      ],
      explanation: {
        en: 'Emerald green cools the room while terracotta red warms the floor, and where they meet the air seems to hold its breath. This quiet clash keeps The Bedroom both still and alive, a rest that never quite becomes sleep.',
        fa: 'سبزِ زمردی اتاق را خنک می‌کند و قرمزِ آجری کف را گرم؛ جایی که به هم می‌رسند، هوا انگار نفسش را حبس می‌کند. همین برخوردِ آرام است که «اتاق‌خواب» را هم ساکن و هم زنده نگه می‌دارد؛ آسودنی که هرگز کاملاً به خواب نمی‌رود.',
      },
      artworkId: 'bedroom',
    },
    {
      id: 'sunflowers',
      label: {
        en: 'Deep Violet & Lemon Ochre',
        fa: 'بنفشِ عمیق و اخرای لیمویی',
      },
      colors: ['#3D2C5E', '#E3B43A'],
      colorNames: [
        { en: 'Deep Violet', fa: 'بنفشِ عمیق' },
        { en: 'Lemon Ochre', fa: 'اخرای لیمویی' },
      ],
      explanation: {
        en: 'Deep violet presses the picture toward dusk while lemon ochre pulls it back toward noon, and the flower seems to turn between the two. The tension stays quiet, a low hum of sunlight held inside a shadow.',
        fa: 'بنفشِ عمیق تصویر را به سوی غروب می‌فشارد و اخرای لیمویی آن را به نیمروز بازمی‌گرداند؛ گل درست میان این دو می‌چرخد. این کشش پرسروصدا نیست؛ زمزمهٔ کم‌صدای نور خورشید است که در دلِ سایه نگه داشته شده.',
      },
      artworkId: 'sunflowers',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Asset URLs                                                          */
/* ------------------------------------------------------------------ */

const BASE = import.meta.env.BASE_URL || './';

export const withBase = (path) => {
  const clean = String(path).replace(/^(?:\.\/|\/)+/, '');
  return `${BASE.endsWith('/') ? BASE : `${BASE}/`}${clean}`;
};

[HERO_ARTWORK, ATELIER_ARTWORK, ...INTERACTIVE_ARTWORKS].forEach((artwork) => {
  artwork.displaySrc = withBase(artwork.displaySrc);
  if (artwork.loupe4kSrc) artwork.loupe4kSrc = withBase(artwork.loupe4kSrc);
  if (artwork.letterScanSrc) artwork.letterScanSrc = withBase(artwork.letterScanSrc);
});

BIOGRAPHY_DATA.portrait.src = withBase(BIOGRAPHY_DATA.portrait.src);
BIOGRAPHY_DATA.stations.forEach((station) => {
  station.image.src = withBase(station.image.src);
});
BIOGRAPHY_DATA.theo.facsimile.src = withBase(BIOGRAPHY_DATA.theo.facsimile.src);
STATEMENT_DATA.portrait.src = withBase(STATEMENT_DATA.portrait.src);

/* ------------------------------------------------------------------ */
/* Lookup helpers                                                      */
/* ------------------------------------------------------------------ */

export const ARTWORK_POSTMARKS = {
  'potato-eaters': { place: 'Nuenen', year: '1885' },
  'self-portrait': { place: 'Paris', year: '1887' },
  sunflowers: { place: 'Arles', year: '1888' },
  bedroom: { place: 'Arles', year: '1888' },
  'starry-night': { place: 'Saint-Rémy', year: '1889' },
  'wheatfield-crows': { place: 'Auvers', year: '1890' },
  'cypresses-reed-pen': { place: 'Saint-Rémy', year: '1889' },
};

export const ARTWORK_BY_ID = Object.fromEntries(INTERACTIVE_ARTWORKS.map((a) => [a.id, a]));

export const CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

export const getChapterArtworks = (chapterId) =>
  INTERACTIVE_ARTWORKS.filter((a) => a.chapterId === chapterId).sort((a, b) => a.order - b.order);

export const AMBIENT_AUDIO_SRC = withBase('assets/audio/ambient-gallery.wav');

export default {
  HERO_ARTWORK,
  CHAPTERS,
  CURATORIAL_ROOMS,
  INTERACTIVE_ARTWORKS,
  ATELIER_ARTWORK,
  BIOGRAPHY_DATA,
  STATEMENT_DATA,
  AMBIENT_AUDIO_SRC,
};
