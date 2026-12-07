import { OptionLetter, QuestionOption } from '../types/exam';

export const DISPLAY_LETTERS: readonly OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

export interface ShuffledQuestionOption {
  option: QuestionOption;
  displayLetter: OptionLetter;
}

function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 1;
}

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Mengacak urutan opsi jawaban (A-E) secara deterministik per sesi/siswa
 * namun tetap mempertahankan `option.letter` kanonik agar penilaian & rekap admin akurat.
 */
export function getShuffledOptions(
  options: QuestionOption[],
  seedKey: string
): ShuffledQuestionOption[] {
  if (options.length <= 1) {
    return options.map((option, idx) => ({
      option,
      displayLetter: DISPLAY_LETTERS[idx] ?? option.letter,
    }));
  }

  const copy = [...options];
  const rand = createMulberry32(hashSeed(seedKey));

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }

  return copy.map((option, idx) => ({
    option,
    displayLetter: DISPLAY_LETTERS[idx] ?? option.letter,
  }));
}
