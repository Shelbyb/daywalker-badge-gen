// Advance widths (1/1000 em) for ASCII 32..126, Verdana-like. Pure data, no font parsing at runtime.
const W = [
  352, 342, 459, 818, 636, 1076, 727, 269, 454, 454, 636, 818, 364, 454, 364, 454, // space..'/'
  636, 636, 636, 636, 636, 636, 636, 636, 636, 636, // 0-9
  454, 454, 818, 818, 818, 545, 1000, // : ; < = > ? @
  684, 686, 698, 770, 632, 575, 775, 752, 421, 455, 693, 557, 843, // A-M
  748, 787, 603, 787, 695, 683, 616, 732, 684, 989, 685, 614, 685, // N-Z
  454, 454, 454, 818, 636, 636, // [ \ ] ^ _ `
  600, 623, 521, 623, 596, 352, 623, 633, 274, 344, 592, 274, 973, // a-m
  633, 607, 623, 623, 427, 521, 394, 633, 592, 818, 592, 592, 525, // n-z
  636, 454, 636, 818, // { | } ~
];

const FALLBACK = 650;

export function textWidth(text: string, size: number, opts: { bold?: boolean; mono?: boolean; spacing?: number } = {}): number {
  const { bold = false, mono = false, spacing = 0 } = opts;
  let total = 0;
  let count = 0;
  for (const ch of text) {
    const c = ch.codePointAt(0)!;
    total += mono ? 600 : c >= 32 && c <= 126 ? W[c - 32] : FALLBACK;
    count++;
  }
  const w = (total / 1000) * size * (bold && !mono ? 1.08 : 1) + count * spacing;
  return Math.ceil(w);
}
