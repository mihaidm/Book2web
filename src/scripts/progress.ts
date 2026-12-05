// Progresul cititorului, salvat doar în browserul lui (fără conturi).
const key = (book: string, what: string) => `b2w:${book}:${what}`;

const get = (k: string) => {
  try { return localStorage.getItem(k); } catch { return null; }
};
const set = (k: string, v: string) => {
  try { localStorage.setItem(k, v); } catch { /* mod privat: ignorăm */ }
};

export const isRead = (book: string, chapter: string) => get(key(book, `read:${chapter}`)) === '1';
export const markRead = (book: string, chapter: string) => set(key(book, `read:${chapter}`), '1');

export const getScore = (book: string, id: string) => {
  const v = get(key(book, `score:${id}`));
  return v ? (JSON.parse(v) as { score: number; total: number }) : null;
};
export const saveScore = (book: string, id: string, score: number, total: number) =>
  set(key(book, `score:${id}`), JSON.stringify({ score, total }));
