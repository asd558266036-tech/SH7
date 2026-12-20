import { sec } from "./theme";

export type Phrase = { text: string; at?: number; to?: number };

export type Timed = { text: string; from: number; to: number };

/**
 * يوزّع عبارات التعليق على مدة المشهد بحسب طول كل عبارة.
 * يمكن تثبيت توقيت أي عبارة يدويًا عبر at / to (بالثواني من بداية المشهد)
 * لمطابقة التعليق الصوتي المسجّل بدقة.
 */
export const timePhrases = (
  phrases: Phrase[],
  sceneSeconds: number,
  lead = 0.7,
  tail = 0.9,
): Timed[] => {
  const total = phrases.reduce((a, p) => a + p.text.length + 14, 0);
  const span = sceneSeconds - lead - tail;
  let t = lead;
  return phrases.map((p) => {
    const d = ((p.text.length + 14) / total) * span;
    const from = p.at ?? t;
    const to = p.to ?? from + d;
    t = to;
    return { text: p.text, from: sec(from), to: sec(to) };
  });
};
