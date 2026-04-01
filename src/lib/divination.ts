import {
  type LineValue,
  type Hexagram,
  TRIGRAM_BINARY,
  KING_WEN_SEQUENCE,
} from "../data/hexagrams";

export function tossCoin(): 2 | 3 {
  const arr = new Uint8Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % 2 === 0 ? 3 : 2;
}

export function coinTossToLineValue(coins: [number, number, number]): LineValue {
  const sum = coins[0] + coins[1] + coins[2];
  return sum as LineValue;
}

export function isMovingLine(value: LineValue): boolean {
  return value === 6 || value === 9;
}

export function getChangedLine(value: LineValue): LineValue {
  if (value === 6) return 7;
  if (value === 9) return 8;
  return value;
}

function lineToBit(value: LineValue): number {
  return value === 7 || value === 9 ? 1 : 0;
}

function bitsToTrigramIndex(bits: [number, number, number]): number {
  for (const [idx, trigBits] of Object.entries(TRIGRAM_BINARY)) {
    if (trigBits[0] === bits[0] && trigBits[1] === bits[1] && trigBits[2] === bits[2]) {
      return Number(idx);
    }
  }
  return 0;
}

function lookupKingWen(upper: number, lower: number): number {
  return KING_WEN_SEQUENCE[`${upper},${lower}`] ?? 1;
}

export function resolveHexagram(lines: LineValue[]): Hexagram {
  const lowerBits: [number, number, number] = [lineToBit(lines[0]), lineToBit(lines[1]), lineToBit(lines[2])];
  const upperBits: [number, number, number] = [lineToBit(lines[3]), lineToBit(lines[4]), lineToBit(lines[5])];

  const lowerIdx = bitsToTrigramIndex(lowerBits);
  const upperIdx = bitsToTrigramIndex(upperBits);
  const originalGua = lookupKingWen(upperIdx, lowerIdx);

  const hasMoving = lines.some(isMovingLine);
  let changedGua: number | undefined;

  if (hasMoving) {
    const changedLines = lines.map(getChangedLine);
    const changedLowerBits: [number, number, number] = [lineToBit(changedLines[0]), lineToBit(changedLines[1]), lineToBit(changedLines[2])];
    const changedUpperBits: [number, number, number] = [lineToBit(changedLines[3]), lineToBit(changedLines[4]), lineToBit(changedLines[5])];
    changedGua = lookupKingWen(bitsToTrigramIndex(changedUpperBits), bitsToTrigramIndex(changedLowerBits));
  }

  return { lines, originalGua, changedGua };
}

export function meihuaCalculate(num1: number, num2: number): Hexagram {
  const upperIdx = num1 % 8;
  const lowerIdx = num2 % 8;
  const movingLinePos = ((num1 + num2) % 6) + 1;

  const lowerBits = TRIGRAM_BINARY[lowerIdx];
  const upperBits = TRIGRAM_BINARY[upperIdx];

  const lines: LineValue[] = [
    lowerBits[0] ? 7 : 8,
    lowerBits[1] ? 7 : 8,
    lowerBits[2] ? 7 : 8,
    upperBits[0] ? 7 : 8,
    upperBits[1] ? 7 : 8,
    upperBits[2] ? 7 : 8,
  ];

  const moveIdx = movingLinePos - 1;
  lines[moveIdx] = lines[moveIdx] === 7 ? 9 : 6;

  return resolveHexagram(lines);
}

export function quickDivine(): Hexagram {
  const lines: LineValue[] = [];
  for (let i = 0; i < 6; i++) {
    const c1 = tossCoin();
    const c2 = tossCoin();
    const c3 = tossCoin();
    lines.push(coinTossToLineValue([c1, c2, c3]));
  }
  return resolveHexagram(lines);
}
