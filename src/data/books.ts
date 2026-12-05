export type Chapter = {
  slug: string;
  label: string; // „Capitolul 3”, „Introducere”
  title: string;
  question?: string;
  available: boolean;
};

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  cover: string;
  coverHeight: number;
  illustration: { src: string; alt: string; height: number };
  recap: boolean;
  theme: { book: string; bookDark: string; ink: string };
  chapters: Chapter[];
};

export const books: Book[] = [
  {
    slug: 'diaconii',
    title: 'Diaconii',
    subtitle: 'Slujind și întărind biserica',
    author: 'Matt Smethurst',
    cover: 'img/diaconii-coperta.jpg',
    coverHeight: 871,
    illustration: { src: 'img/diaconii-ilustratie.jpg', alt: 'Schița de pe copertă: un om servește la masă doi oameni așezați', height: 435 },
    recap: true,
    theme: { book: '#6A79BA', bookDark: '#373C64', ink: '#1E2140' },
    chapters: [
      { slug: 'introducere', label: 'Introducere', title: '„În slujba ta”', available: true },
      { slug: '1', label: 'Capitolul 1', title: 'Preistoria și greșelile', question: 'Cum au fost diaconii în trecut?', available: true },
      { slug: '2', label: 'Capitolul 2', title: 'Modelul', question: 'Cum au apărut diaconii?', available: true },
      { slug: '3', label: 'Capitolul 3', title: 'Lucrurile elementare', question: 'Ce trebuie să fie diaconii?', available: true },
      { slug: '4', label: 'Capitolul 4', title: 'Detaliile', question: 'Ce trebuie să facă diaconii?', available: true },
      { slug: '5', label: 'Capitolul 5', title: 'Beneficiile', question: 'Ce aduc bun diaconii?', available: true },
      { slug: '6', label: 'Capitolul 6', title: 'Frumusețea', question: 'Pe cine reflectă diaconii?', available: true },
      { slug: 'incheiere', label: 'Încheiere', title: 'Diaconii fac diferența', available: true },
      { slug: 'anexa-2', label: 'Anexa 2', title: 'Întrebări-model pentru potențialii diaconi', available: true },
    ],
  },
  {
    slug: 'prezbiterii',
    title: 'Prezbiterii bisericii',
    subtitle: 'Cum să păstorim poporul lui Dumnezeu asemenea lui Isus',
    author: 'Jeramie Rinne',
    cover: 'img/prezbiterii-coperta.jpg',
    coverHeight: 900,
    illustration: { src: 'img/prezbiterii-ilustratie.jpg', alt: 'Schița de pe copertă: trei oameni stau de vorbă, unul dintre ei aplecat spre ceilalți', height: 428 },
    recap: false,
    theme: { book: '#7E5843', bookDark: '#45301F', ink: '#231917' },
    chapters: [
      { slug: 'introducere', label: 'Introducere', title: '„Sunt prezbiter. Ce urmează de acum?”', available: true },
      { slug: '1', label: 'Capitolul 1', title: 'Fără presupuneri', question: 'Cine poate fi prezbiter?', available: false },
      { slug: '2', label: 'Capitolul 2', title: 'Miros de oi', question: 'Ce este, de fapt, un prezbiter?', available: false },
      { slug: '3', label: 'Capitolul 3', title: 'Slujește-le oamenilor', question: 'Cum hrănesc prezbiterii turma?', available: false },
      { slug: '4', label: 'Capitolul 4', title: 'Caută-i pe rătăciți', question: 'Cum veghează prezbiterii asupra turmei?', available: false },
      { slug: '5', label: 'Capitolul 5', title: 'Cum să conduci fără să stăpânești', question: 'Cum conduc prezbiterii?', available: false },
      { slug: '6', label: 'Capitolul 6', title: 'Păstorind împreună', question: 'De ce mai mulți prezbiteri?', available: false },
      { slug: '7', label: 'Capitolul 7', title: 'Fii model în maturitate', question: 'Ce trebuie să fie prezbiterii?', available: false },
      { slug: '8', label: 'Capitolul 8', title: 'Pledează pentru turmă', question: 'Cum se roagă prezbiterii?', available: false },
      { slug: 'incheiere', label: 'Încheiere', title: 'Importanța veșnică a păstoririi', available: false },
    ],
  },
];

export const upcoming: { title: string; subtitle: string; author: string; cover: string }[] = [];

export const getBook = (slug: string) => books.find((b) => b.slug === slug)!;

/** Link intern care respectă `base` (/Book2web). */
export const url = (path = '') =>
  (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '')).replace(/\/+$/, '') || '/';
