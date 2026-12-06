// Checks on a machine translation that say whether the MODEL worked: the
// right number of lines, no empty line, a sane length, the right alphabet.
// Returns null when the output passes, otherwise a short reason.
//
// Checks on the content of a text (numbers, terms, lines left untranslated)
// belong to whoever sends the texts; they know what the lines are.

const LETTERS = /[A-Za-zÄÖÜäöüßА-Яа-яЁёІіЇїЄєҐґ]/g;
const CYR = /[А-Яа-яЁёІіЇїЄєҐґ]/g;
const ARAB = /(?=\p{L})\p{Script=Arabic}/gu;
const count = (s, rx) => (s.match(rx) || []).length;
const plain = (s) => s.replace(/\b(?:https?:\/\/|www\.)\S+|\S+@\S+\.\S+/gi, " ");

export function validate(src, out, lang, { mock = false } = {}) {
  if (!Array.isArray(out) || out.length !== src.length) return `lines: expected ${src.length}, got ${out?.length ?? 0}`;
  const empty = out.findIndex((o) => !o || !String(o).trim());
  if (empty >= 0) return `line ${empty + 1} empty`;
  if (mock) return null;
  const S = src.join(" "), O = out.join(" ");
  const ratio = O.length / Math.max(1, S.length);
  if (ratio < 0.4 || ratio > 3) return `length ratio ${ratio.toFixed(2)}`;
  if (lang === "ru" || lang === "uk") {
    const share = count(plain(O), CYR) / Math.max(1, count(plain(O), LETTERS));
    if (share < 0.6) return `cyrillic share ${share.toFixed(2)}`;
    if (lang === "ru" && /[іїєґІЇЄҐ]/.test(O)) return "Ukrainian letters in Russian";
    if (lang === "uk" && /[ыэъЫЭЪ]/.test(O)) return "Russian letters in Ukrainian";
  }
  if (lang === "ar" || lang === "fa") {
    const arab = count(plain(O), ARAB);
    const share = arab / Math.max(1, arab + count(plain(O), LETTERS));
    if (share < 0.6) return `arabic-script share ${share.toFixed(2)}`;
  }
  return null;
}
