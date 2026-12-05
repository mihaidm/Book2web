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
    theme: { book: '#6A79BA', bookDark: '#373C64', ink: '#1E2140' },
    chapters: [
      { slug: 'introducere', label: 'Introducere', title: '„În slujba ta”', available: false },
      { slug: '1', label: 'Capitolul 1', title: 'Preistoria și greșelile', question: 'Cum au fost diaconii în trecut?', available: false },
      { slug: '2', label: 'Capitolul 2', title: 'Modelul', question: 'Cum au apărut diaconii?', available: false },
      { slug: '3', label: 'Capitolul 3', title: 'Lucrurile elementare', question: 'Ce trebuie să fie diaconii?', available: true },
      { slug: '4', label: 'Capitolul 4', title: 'Detaliile', question: 'Ce trebuie să facă diaconii?', available: false },
      { slug: '5', label: 'Capitolul 5', title: 'Beneficiile', question: 'Ce aduc bun diaconii?', available: false },
      { slug: '6', label: 'Capitolul 6', title: 'Frumusețea', question: 'Pe cine reflectă diaconii?', available: false },
      { slug: 'incheiere', label: 'Încheiere', title: 'Diaconii fac diferența', available: false },
      { slug: 'anexa-2', label: 'Anexa 2', title: 'Întrebări pentru potențialii diaconi', available: false },
    ],
  },
];

export const upcoming = [
  {
    title: 'Prezbiterii bisericii',
    subtitle: 'Cum să păstorim poporul lui Dumnezeu asemenea lui Isus',
    author: 'Jeramie Rinne',
    cover: 'img/prezbiterii-coperta.jpg',
  },
];

export const getBook = (slug: string) => books.find((b) => b.slug === slug)!;

/** Link intern care respectă `base` (/Book2web). */
export const url = (path = '') =>
  (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '')).replace(/\/+$/, '') || '/';
