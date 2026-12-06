// Amestecare deterministă a variantelor (aceeași la fiecare build), ca răspunsul corect
// să nu stea mereu pe aceeași poziție. Sămânța e textul întrebării.
export function shuffleOptions(seed: string, options: string[], answer: number) {
  let h = 2166136261;
  for (const ch of seed) { h ^= ch.codePointAt(0)!; h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  const idx = options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { options: idx.map((i) => options[i]), answer: idx.indexOf(answer) };
}
