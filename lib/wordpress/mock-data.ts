import type { WPPost, WPTag } from '@/types/wordpress'

export const mockTagsPl: WPTag[] = [
  { id: 1, name: 'Maraton', slug: 'maraton', count: 5 },
  { id: 2, name: 'Trening', slug: 'trening', count: 12 },
  { id: 3, name: 'Sprzęt', slug: 'sprzet', count: 4 },
  { id: 4, name: 'Żywienie', slug: 'zywienie', count: 3 },
  { id: 5, name: 'Kontuzja', slug: 'kontuzja', count: 6 },
  { id: 6, name: 'Motywacja', slug: 'motywacja', count: 8 },
]

export const mockTagsEn: WPTag[] = [
  { id: 11, name: 'Marathon', slug: 'marathon', count: 5 },
  { id: 12, name: 'Training', slug: 'training', count: 12 },
  { id: 13, name: 'Gear', slug: 'gear', count: 4 },
  { id: 14, name: 'Nutrition', slug: 'nutrition', count: 3 },
  { id: 15, name: 'Injury', slug: 'injury', count: 6 },
  { id: 16, name: 'Motivation', slug: 'motivation', count: 8 },
]

export const mockPostsPl: WPPost[] = [
  {
    id: 1,
    date: '2026-03-15T08:00:00',
    slug: 'maraton-warszawski-2026-jak-nie-umrzec-na-30-km',
    status: 'publish',
    sticky: true,
    title: { rendered: 'Maraton Warszawski 2026: jak nie umrzeć na 30 km' },
    excerpt: {
      rendered:
        'Każdy maratończyk zna tę ścianę. Tę konkretną, betonową ścianę na 30 km, która stoi sobie spokojnie i czeka, aż w nią wlecimy z pełną prędkością 6:30/km. Opowiem wam, jak ją pokonać... albo przynajmniej jak z godnością osunąć się po niej na ziemię.',
    },
    content: { rendered: '<p>Pełna treść posta...</p>' },
    featured_media: 1,
    tags: [1, 2],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/maraton/1200/675',
          alt_text: 'Maraton Warszawski — tłum biegaczy na starcie',
        },
      ],
      'wp:term': [[mockTagsPl[0], mockTagsPl[1]]],
    },
  },
  {
    id: 2,
    date: '2026-03-08T09:30:00',
    slug: 'but-do-biegania-test-po-500-km',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Test buta do biegania po 500 km: czy to już czas na emeryturę?' },
    excerpt: {
      rendered:
        'Producent obiecał mi 700 km. Moje kolana twierdzą, że to był marketing. Po 500 kilometrach stawiania jednej nogi przed drugą (głównie z bólem godności) sprawdzam, co zostało z mojego ulubionego buta.',
    },
    content: { rendered: '<p>Pełna treść posta...</p>' },
    featured_media: 2,
    tags: [3],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/buty/800/600',
          alt_text: 'Zużyte buty biegowe po 500 km',
        },
      ],
      'wp:term': [[mockTagsPl[2]]],
    },
  },
  {
    id: 3,
    date: '2026-02-28T07:15:00',
    slug: 'plan-treningowy-na-polmaraton-dla-leniwych',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Plan treningowy na półmaraton dla leniwych (i realistów)' },
    excerpt: {
      rendered:
        'Wszystkie plany treningowe w internecie zakładają, że wstajesz o 5:30, masz czas na regenerację i nie masz dzieci. Mój plan zakłada trzy treningi w tygodniu, jeden długi bieg w weekend i spokojne sumienie.',
    },
    content: { rendered: '<p>Pełna treść posta...</p>' },
    featured_media: 3,
    tags: [2, 6],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/trening/800/600',
          alt_text: 'Plan treningowy na kartce papieru',
        },
      ],
      'wp:term': [[mockTagsPl[1], mockTagsPl[5]]],
    },
  },
  {
    id: 4,
    date: '2026-02-14T10:00:00',
    slug: 'co-jesc-przed-biegiem-eksperymenty',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Co jeść przed biegiem? Eksperymenty, których żałuję' },
    excerpt: {
      rendered:
        'Banan, owsianka, tosty z masłem orzechowym. To teoria. Praktyka to: jeden eksperyment z burrito na godzinę przed piętnastką i lekcja, której nie zapomnę do końca życia. Raport z pola bitwy.',
    },
    content: { rendered: '<p>Pełna treść posta...</p>' },
    featured_media: 4,
    tags: [4],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/jedzenie/800/600',
          alt_text: 'Zdrowe jedzenie dla biegaczy',
        },
      ],
      'wp:term': [[mockTagsPl[3]]],
    },
  },
  {
    id: 5,
    date: '2026-01-30T08:45:00',
    slug: 'bieganie-w-zimie-poradnik-dla-nieodstraszonych',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Bieganie w zimie: poradnik dla nieodstraszonych (i trochę głupich)' },
    excerpt: {
      rendered:
        'Minus 8 stopni, śnieg po kostki, a ja w sportowej kurtce i z telefonem, który odmówił działania po 10 minutach. Zima jest piękna. Zima jest brutalna. Zima to też świetna wymówka, żeby nie wyjść z domu.',
    },
    content: { rendered: '<p>Pełna treść posta...</p>' },
    featured_media: 5,
    tags: [2, 3],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/zima/800/600',
          alt_text: 'Biegacz w zimowym stroju na śniegu',
        },
      ],
      'wp:term': [[mockTagsPl[1], mockTagsPl[2]]],
    },
  },
]

export const mockPostsEn: WPPost[] = [
  {
    id: 101,
    date: '2026-03-15T08:00:00',
    slug: 'warsaw-marathon-2026-how-not-to-die-at-km-30',
    status: 'publish',
    sticky: true,
    title: { rendered: 'Warsaw Marathon 2026: How Not to Die at km 30' },
    excerpt: {
      rendered:
        'Every marathoner knows The Wall. That specific, concrete wall at km 30 that just stands there, waiting patiently for you to crash into it at full speed of 6:30/km. I\'ll tell you how to beat it... or at least how to slide down it with some dignity.',
    },
    content: { rendered: '<p>Full post content...</p>' },
    featured_media: 101,
    tags: [11, 12],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/maraton/1200/675',
          alt_text: 'Warsaw Marathon — crowd of runners at the start',
        },
      ],
      'wp:term': [[mockTagsEn[0], mockTagsEn[1]]],
    },
  },
  {
    id: 102,
    date: '2026-03-08T09:30:00',
    slug: 'running-shoe-review-after-500-km',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Running Shoe Review After 500 km: Retirement Time?' },
    excerpt: {
      rendered:
        'The manufacturer promised 700 km. My knees say that was marketing. After 500 kilometres of putting one foot in front of the other (mostly in dignified pain), I check what\'s left of my favourite shoe.',
    },
    content: { rendered: '<p>Full post content...</p>' },
    featured_media: 102,
    tags: [13],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/buty/800/600',
          alt_text: 'Worn running shoes after 500 km',
        },
      ],
      'wp:term': [[mockTagsEn[2]]],
    },
  },
  {
    id: 103,
    date: '2026-02-28T07:15:00',
    slug: 'half-marathon-training-plan-for-the-lazy',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Half Marathon Training Plan for the Lazy (and Realistic)' },
    excerpt: {
      rendered:
        'Every training plan on the internet assumes you wake up at 5:30 am, have time to recover, and don\'t have kids. My plan assumes three runs a week, one long run on weekends, and a clear conscience.',
    },
    content: { rendered: '<p>Full post content...</p>' },
    featured_media: 103,
    tags: [12, 16],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/trening/800/600',
          alt_text: 'Training plan on a piece of paper',
        },
      ],
      'wp:term': [[mockTagsEn[1], mockTagsEn[5]]],
    },
  },
  {
    id: 104,
    date: '2026-02-14T10:00:00',
    slug: 'what-to-eat-before-a-run-experiments-i-regret',
    status: 'publish',
    sticky: false,
    title: { rendered: 'What to Eat Before a Run: Experiments I Regret' },
    excerpt: {
      rendered:
        'Banana, oatmeal, peanut butter toast. That\'s the theory. The practice: one experiment with a burrito an hour before a 15k, and a lesson I will never forget. Field report from the battlefield.',
    },
    content: { rendered: '<p>Full post content...</p>' },
    featured_media: 104,
    tags: [14],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/jedzenie/800/600',
          alt_text: 'Healthy food for runners',
        },
      ],
      'wp:term': [[mockTagsEn[3]]],
    },
  },
  {
    id: 105,
    date: '2026-01-30T08:45:00',
    slug: 'running-in-winter-a-guide-for-the-fearless',
    status: 'publish',
    sticky: false,
    title: { rendered: 'Running in Winter: A Guide for the Fearless (and Slightly Stupid)' },
    excerpt: {
      rendered:
        'Minus 8 degrees, snow up to the ankles, me in a sports jacket with a phone that gave up after 10 minutes. Winter is beautiful. Winter is brutal. Winter is also a great excuse not to leave the house.',
    },
    content: { rendered: '<p>Full post content...</p>' },
    featured_media: 105,
    tags: [12, 13],
    categories: [],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://picsum.photos/seed/zima/800/600',
          alt_text: 'Runner in winter gear in the snow',
        },
      ],
      'wp:term': [[mockTagsEn[1], mockTagsEn[2]]],
    },
  },
]
