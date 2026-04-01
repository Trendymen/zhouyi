// --- Types ---

export type LineValue = 6 | 7 | 8 | 9;
// 6 = 老阴 (old yin, moving → yang)
// 7 = 少阳 (young yang, stable)
// 8 = 少阴 (young yin, stable)
// 9 = 老阳 (old yang, moving → yin)

export interface Hexagram {
  lines: LineValue[]; // [0]=初爻(bottom) ... [5]=上爻(top)
  originalGua: number; // King Wen number 1-64
  changedGua?: number; // present only if moving lines exist
}

export interface HexagramLine {
  text: string;
  translation: string;
}

export interface HexagramData {
  number: number;
  name: string;
  fullName: string;
  symbol: string;
  upperTrigram: string;
  lowerTrigram: string;
  judgment: string;
  judgmentTranslation: string;
  image: string;
  imageTranslation: string;
  tuan: string;
  tuanTranslation: string;
  lines: HexagramLine[];
  modernInterpretation: {
    overview: string;
    career: string;
    relationship: string;
    decision: string;
  };
}

// --- Constants ---

export const TRIGRAM_NAMES = ["乾","兑","离","震","巽","坎","艮","坤"] as const;

// Trigram binary values (yang=1, yin=0), ordered [bottom, middle, top] within trigram
export const TRIGRAM_BINARY: Record<number, [number, number, number]> = {
  0: [1, 1, 1], // 乾
  1: [1, 1, 0], // 兑
  2: [1, 0, 1], // 离
  3: [1, 0, 0], // 震
  4: [0, 1, 1], // 巽
  5: [0, 1, 0], // 坎
  6: [0, 0, 1], // 艮
  7: [0, 0, 0], // 坤
};

// King Wen sequence: maps "upper,lower" trigram indices to 卦序 1-64
export const KING_WEN_SEQUENCE: Record<string, number> = {
  "0,0": 1,  "0,1": 10, "0,2": 13, "0,3": 25, "0,4": 44, "0,5": 6,  "0,6": 33, "0,7": 12,
  "1,0": 43, "1,1": 58, "1,2": 49, "1,3": 17, "1,4": 28, "1,5": 47, "1,6": 31, "1,7": 45,
  "2,0": 14, "2,1": 38, "2,2": 30, "2,3": 21, "2,4": 50, "2,5": 64, "2,6": 56, "2,7": 35,
  "3,0": 34, "3,1": 54, "3,2": 55, "3,3": 51, "3,4": 32, "3,5": 40, "3,6": 62, "3,7": 16,
  "4,0": 9,  "4,1": 61, "4,2": 37, "4,3": 42, "4,4": 57, "4,5": 59, "4,6": 53, "4,7": 20,
  "5,0": 5,  "5,1": 60, "5,2": 63, "5,3": 3,  "5,4": 48, "5,5": 29, "5,6": 39, "5,7": 8,
  "6,0": 26, "6,1": 41, "6,2": 22, "6,3": 27, "6,4": 18, "6,5": 4,  "6,6": 52, "6,7": 23,
  "7,0": 11, "7,1": 19, "7,2": 36, "7,3": 24, "7,4": 46, "7,5": 7,  "7,6": 15, "7,7": 2,
};

// --- 64 Hexagram Data (split across 4 files) ---

import { HEXAGRAMS_01_16 } from "./hexagrams-01-16";
import { HEXAGRAMS_17_32 } from "./hexagrams-17-32";
import { HEXAGRAMS_33_48 } from "./hexagrams-33-48";
import { HEXAGRAMS_49_64 } from "./hexagrams-49-64";

export const HEXAGRAM_DATA: HexagramData[] = [
  ...HEXAGRAMS_01_16,
  ...HEXAGRAMS_17_32,
  ...HEXAGRAMS_33_48,
  ...HEXAGRAMS_49_64,
];

export function getHexagramData(kingWenNumber: number): HexagramData | undefined {
  return HEXAGRAM_DATA.find((h) => h.number === kingWenNumber);
}
