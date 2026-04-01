# 周易易经互动占卜网页 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive I Ching divination web app with three divination methods, full hexagram interpretation, cyberpunk-meets-Eastern-philosophy visuals, and single-HTML-file output.

**Architecture:** Next.js App Router with `output: 'export'` for pure SSG. All divination logic runs client-side. 64 hexagram dataset embedded as TypeScript. Post-build Node script inlines all assets into a single HTML file with hash-based routing.

**Tech Stack:** Next.js 15 + TypeScript + Tailwind CSS v4 + CSS animations (no animation libraries)

**Spec:** `docs/superpowers/specs/2026-04-01-yijing-divination-design.md`

---

## File Map

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, dark background, metadata
│   ├── page.tsx                # Home: hero + particle bg + CTA
│   ├── divine/
│   │   └── page.tsx            # Divine: method selector + divination components
│   └── result/
│       └── page.tsx            # Result: parse query params, render interpretation
├── components/
│   ├── HexagramDisplay.tsx     # SVG hexagram renderer (original + changed)
│   ├── CoinDivination.tsx      # 3-coin shake divination with 3D flip animation
│   ├── MeihuaDivination.tsx    # Meihua numerology input + calculation
│   ├── QuickDivination.tsx     # One-click random divination
│   ├── ResultDetail.tsx        # Accordion: judgment, lines, tuan, xiang, modern
│   └── ParticleBackground.tsx  # Canvas-based floating particles
├── data/
│   └── hexagrams.ts            # Complete 64 hexagram dataset + types
├── lib/
│   └── divination.ts           # Pure functions: coin toss, meihua calc, line→gua resolution
└── styles/
    └── globals.css             # Tailwind directives + custom animations + color tokens

scripts/
└── build-single-html.js        # Post-build: inline all assets into one HTML

__tests__/
└── divination.test.ts           # Tests for all divination logic
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json` (via create-next-app)
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`, `src/styles/globals.css`, `next.config.ts`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /Users/liuzhuo/Desktop/nextjs
npx create-next-app@latest . --typescript --tailwind --app --src-dir --eslint --no-import-alias
```

Select defaults when prompted. If the directory is not empty (docs/ exists), the tool may warn — proceed anyway or move docs temporarily.

- [ ] **Step 2: Configure SSG output**

Modify `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
```

- [ ] **Step 3: Set up global styles and color tokens**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

@theme {
  --color-bg-primary: #0a0a0a;
  --color-bg-secondary: #111111;
  --color-accent: #6366f1;
  --color-accent-purple: #8b5cf6;
  --color-accent-cyan: #06b6d4;
  --color-text-primary: #e2e8f0;
  --color-text-secondary: #94a3b8;
  --color-text-gold: #c9a96e;
}

body {
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  font-family: system-ui, -apple-system, sans-serif;
}

/* Glow effect for hexagram lines */
@keyframes glow-pulse {
  0%, 100% { filter: drop-shadow(0 0 4px var(--color-accent)) drop-shadow(0 0 8px var(--color-accent)); opacity: 1; }
  50% { filter: drop-shadow(0 0 8px var(--color-accent)) drop-shadow(0 0 16px var(--color-accent-purple)); opacity: 0.85; }
}

/* Coin flip animation */
@keyframes coin-flip {
  0% { transform: rotateY(0deg) rotateX(0deg); }
  25% { transform: rotateY(180deg) rotateX(90deg); }
  50% { transform: rotateY(360deg) rotateX(180deg); }
  75% { transform: rotateY(540deg) rotateX(90deg); }
  100% { transform: rotateY(720deg) rotateX(0deg); }
}

/* Bounce landing */
@keyframes bounce-land {
  0% { transform: translateY(-20px); opacity: 0; }
  60% { transform: translateY(4px); opacity: 1; }
  80% { transform: translateY(-2px); }
  100% { transform: translateY(0); }
}

/* Fade in up */
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Number scroll for meihua */
@keyframes number-scroll {
  0% { transform: translateY(0); }
  100% { transform: translateY(-100%); }
}

/* Taiji rotation */
@keyframes taiji-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Line appear */
@keyframes line-appear {
  from { opacity: 0; transform: scaleX(0); }
  to { opacity: 1; transform: scaleX(1); }
}
```

- [ ] **Step 4: Set up root layout with font loading**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "周易占卜",
  description: "周易易经互动占卜 - 铜钱摇卦 · 梅花易数 · 一键起卦",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Minimal home page placeholder**

Replace `src/app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1
        className="text-4xl font-bold text-text-gold"
        style={{ fontFamily: "'Noto Serif SC', serif" }}
      >
        周易占卜
      </h1>
    </div>
  );
}
```

- [ ] **Step 6: Verify dev server runs**

```bash
cd /Users/liuzhuo/Desktop/nextjs
npm run dev
```

Open http://localhost:3000 — should see "周易占卜" in gold on dark background.

- [ ] **Step 7: Verify SSG build works**

```bash
npm run build
```

Expected: `out/` directory created with `index.html`.

- [ ] **Step 8: Commit**

```bash
git init
echo "node_modules/\n.next/\nout/\n.superpowers/" > .gitignore
git add .
git commit -m "feat: scaffold Next.js project with SSG + Tailwind + dark theme"
```

---

## Task 2: Types and Divination Logic

**Files:**
- Create: `src/data/hexagrams.ts` (types + constants only, data in Task 3)
- Create: `src/lib/divination.ts`
- Create: `__tests__/divination.test.ts`

- [ ] **Step 1: Define types and constants**

Create `src/data/hexagrams.ts`:

```typescript
// --- Types ---

export type LineValue = 6 | 7 | 8 | 9;
// 6 = 老阴 (old yin, moving → yang)
// 7 = 少阳 (young yang, stable)
// 8 = 少阴 (young yin, stable)
// 9 = 老阳 (old yang, moving → yin)

export interface Hexagram {
  lines: LineValue[]; // [0]=初爻(bottom) ... [5]=上爻(top)
  originalGua: number; // 0-63 index into HEXAGRAM_SEQUENCE
  changedGua?: number; // present only if moving lines exist
}

export interface HexagramLine {
  text: string; // 爻辞原文
  translation: string; // 白话翻译
}

export interface HexagramData {
  number: number; // 卦序 1-64
  name: string; // 卦名 e.g. "乾"
  fullName: string; // e.g. "乾为天"
  symbol: string; // Unicode e.g. "䷀"
  upperTrigram: string; // 上卦
  lowerTrigram: string; // 下卦
  judgment: string; // 卦辞原文
  judgmentTranslation: string;
  image: string; // 象传原文
  imageTranslation: string;
  tuan: string; // 彖传原文
  tuanTranslation: string;
  lines: HexagramLine[]; // 6 lines, [0]=初爻
  modernInterpretation: {
    overview: string;
    career: string;
    relationship: string;
    decision: string;
  };
}

// --- Constants ---

// 八卦 (trigrams) in 先天八卦序: 乾=0, 兑=1, 离=2, 震=3, 巽=4, 坎=5, 艮=6, 坤=7
export const TRIGRAM_NAMES = ["乾", "兑", "离", "震", "巽", "坎", "艮", "坤"] as const;

// Trigram binary values (yang=1, yin=0): 乾=111, 兑=110, 离=101, 震=100, 巽=011, 坎=010, 艮=001, 坤=000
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

// King Wen sequence: maps (upperTrigram * 8 + lowerTrigram) to 卦序 1-64
// Index = upper * 8 + lower, value = King Wen number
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

// Placeholder: will be populated in Task 3
export const HEXAGRAM_DATA: HexagramData[] = [];
```

- [ ] **Step 2: Write failing tests for divination logic**

Create `__tests__/divination.test.ts`:

```typescript
import {
  tossCoin,
  resolveHexagram,
  coinTossToLineValue,
  meihuaCalculate,
  quickDivine,
  isMovingLine,
  getChangedLine,
} from "../src/lib/divination";

describe("coinTossToLineValue", () => {
  test("three heads (3+3+3=9) returns 9 (老阳)", () => {
    expect(coinTossToLineValue([3, 3, 3])).toBe(9);
  });

  test("two heads one tail (3+3+2=8) returns 8 (少阴)", () => {
    expect(coinTossToLineValue([3, 3, 2])).toBe(8);
  });

  test("one head two tails (3+2+2=7) returns 7 (少阳)", () => {
    expect(coinTossToLineValue([3, 2, 2])).toBe(7);
  });

  test("three tails (2+2+2=6) returns 6 (老阴)", () => {
    expect(coinTossToLineValue([2, 2, 2])).toBe(6);
  });
});

describe("isMovingLine / getChangedLine", () => {
  test("6 is a moving line", () => {
    expect(isMovingLine(6)).toBe(true);
  });

  test("9 is a moving line", () => {
    expect(isMovingLine(9)).toBe(true);
  });

  test("7 is not a moving line", () => {
    expect(isMovingLine(7)).toBe(false);
  });

  test("8 is not a moving line", () => {
    expect(isMovingLine(8)).toBe(false);
  });

  test("6 (old yin) changes to yang (7)", () => {
    expect(getChangedLine(6)).toBe(7);
  });

  test("9 (old yang) changes to yin (8)", () => {
    expect(getChangedLine(9)).toBe(8);
  });

  test("7 stays 7", () => {
    expect(getChangedLine(7)).toBe(7);
  });

  test("8 stays 8", () => {
    expect(getChangedLine(8)).toBe(8);
  });
});

describe("resolveHexagram", () => {
  test("all yang (7,7,7,7,7,7) resolves to 乾为天 (#1)", () => {
    const result = resolveHexagram([7, 7, 7, 7, 7, 7]);
    expect(result.originalGua).toBe(1);
    expect(result.changedGua).toBeUndefined();
  });

  test("all yin (8,8,8,8,8,8) resolves to 坤为地 (#2)", () => {
    const result = resolveHexagram([8, 8, 8, 8, 8, 8]);
    expect(result.originalGua).toBe(2);
    expect(result.changedGua).toBeUndefined();
  });

  test("with moving lines, changedGua is computed", () => {
    // 乾卦 all 老阳: lines=[9,9,9,9,9,9] → original=乾(1), changed=坤(2)
    const result = resolveHexagram([9, 9, 9, 9, 9, 9]);
    expect(result.originalGua).toBe(1);
    expect(result.changedGua).toBe(2);
  });

  test("mixed lines with one moving line", () => {
    // lower=坎(010), upper=乾(111) → 讼(#6)
    // lines: 8,7,8, 7,7,7 (bottom to top) → lower trigram bits: 0,1,0=坎, upper: 1,1,1=乾
    // but line[0]=9 (moving): changed lower becomes 1,1,0 → trigram index needs recalc
    const result = resolveHexagram([8, 7, 8, 7, 7, 7]);
    expect(result.originalGua).toBe(6); // 天水讼
    expect(result.changedGua).toBeUndefined(); // no moving lines
  });
});

describe("meihuaCalculate", () => {
  test("calculates upper/lower trigram and moving line from two numbers", () => {
    const result = meihuaCalculate(5, 10);
    // upper = 5 % 8 = 5 (坎)
    // lower = 10 % 8 = 2 (离)
    // movingLine = (5 + 10) % 6 + 1 = 15 % 6 + 1 = 3 + 1 = 4
    expect(result.lines).toHaveLength(6);
    // Check that exactly one line is moving (line index 3, i.e. the 4th line)
    const movingLines = result.lines.filter(
      (l) => l === 6 || l === 9
    );
    expect(movingLines).toHaveLength(1);
  });

  test("upper trigram maps correctly", () => {
    // num1=0 → 0%8=0 → 乾, num2=0 → 0%8=0 → 乾
    const result = meihuaCalculate(8, 8);
    // upper = 8%8=0 → 乾(111), lower = 8%8=0 → 乾(111)
    // movingLine = (8+8)%6+1 = 4+1 = 5
    expect(result.originalGua).toBe(1); // 乾为天
  });
});

describe("quickDivine", () => {
  test("returns 6 lines", () => {
    const result = quickDivine();
    expect(result.lines).toHaveLength(6);
  });

  test("all lines are valid values (6, 7, 8, or 9)", () => {
    const result = quickDivine();
    result.lines.forEach((line) => {
      expect([6, 7, 8, 9]).toContain(line);
    });
  });

  test("originalGua is between 1 and 64", () => {
    const result = quickDivine();
    expect(result.originalGua).toBeGreaterThanOrEqual(1);
    expect(result.originalGua).toBeLessThanOrEqual(64);
  });
});

describe("tossCoin", () => {
  test("returns 2 or 3", () => {
    for (let i = 0; i < 100; i++) {
      const result = tossCoin();
      expect([2, 3]).toContain(result);
    }
  });
});
```

- [ ] **Step 3: Install Jest and run tests to verify they fail**

```bash
npm install -D jest ts-jest @types/jest
npx ts-jest config:init
```

Then edit `jest.config.js` to set `moduleNameMapper` for path resolution:

```javascript
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};
```

```bash
npx jest
```

Expected: All tests FAIL (module not found).

- [ ] **Step 4: Implement divination logic**

Create `src/lib/divination.ts`:

```typescript
import {
  type LineValue,
  type Hexagram,
  TRIGRAM_BINARY,
  KING_WEN_SEQUENCE,
} from "../data/hexagrams";

/** Single coin toss: 3 = heads (字), 2 = tails (背) */
export function tossCoin(): 2 | 3 {
  const arr = new Uint8Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % 2 === 0 ? 3 : 2;
}

/** Convert three coin values to a line value */
export function coinTossToLineValue(coins: [number, number, number]): LineValue {
  const sum = coins[0] + coins[1] + coins[2];
  return sum as LineValue; // 6, 7, 8, or 9
}

/** Whether a line value represents a moving (changing) line */
export function isMovingLine(value: LineValue): boolean {
  return value === 6 || value === 9;
}

/** Get the changed line value (moving lines transform, stable lines stay) */
export function getChangedLine(value: LineValue): LineValue {
  if (value === 6) return 7; // old yin → young yang
  if (value === 9) return 8; // old yang → young yin
  return value;
}

/** Convert a line value to its yin/yang bit: yang=1, yin=0 */
function lineToBit(value: LineValue): number {
  return value === 7 || value === 9 ? 1 : 0;
}

/** Look up three line bits to find the trigram index (0-7) */
function bitsToTrigramIndex(bits: [number, number, number]): number {
  for (const [idx, trigBits] of Object.entries(TRIGRAM_BINARY)) {
    if (
      trigBits[0] === bits[0] &&
      trigBits[1] === bits[1] &&
      trigBits[2] === bits[2]
    ) {
      return Number(idx);
    }
  }
  return 0;
}

/** Look up King Wen number from upper and lower trigram indices */
function lookupKingWen(upper: number, lower: number): number {
  return KING_WEN_SEQUENCE[`${upper},${lower}`] ?? 1;
}

/** Resolve 6 line values into a complete Hexagram with gua numbers */
export function resolveHexagram(lines: LineValue[]): Hexagram {
  // Lower trigram = lines[0..2], upper = lines[3..5]
  // Trigram bits are ordered bottom-to-top within each trigram
  const lowerBits: [number, number, number] = [
    lineToBit(lines[0]),
    lineToBit(lines[1]),
    lineToBit(lines[2]),
  ];
  const upperBits: [number, number, number] = [
    lineToBit(lines[3]),
    lineToBit(lines[4]),
    lineToBit(lines[5]),
  ];

  const lowerIdx = bitsToTrigramIndex(lowerBits);
  const upperIdx = bitsToTrigramIndex(upperBits);
  const originalGua = lookupKingWen(upperIdx, lowerIdx);

  // Check for moving lines
  const hasMoving = lines.some(isMovingLine);
  let changedGua: number | undefined;

  if (hasMoving) {
    const changedLines = lines.map(getChangedLine);
    const changedLowerBits: [number, number, number] = [
      lineToBit(changedLines[0]),
      lineToBit(changedLines[1]),
      lineToBit(changedLines[2]),
    ];
    const changedUpperBits: [number, number, number] = [
      lineToBit(changedLines[3]),
      lineToBit(changedLines[4]),
      lineToBit(changedLines[5]),
    ];
    const changedLowerIdx = bitsToTrigramIndex(changedLowerBits);
    const changedUpperIdx = bitsToTrigramIndex(changedUpperBits);
    changedGua = lookupKingWen(changedUpperIdx, changedLowerIdx);
  }

  return { lines, originalGua, changedGua };
}

/** Meihua (plum blossom) numerology: derive hexagram from two numbers */
export function meihuaCalculate(num1: number, num2: number): Hexagram {
  const upperIdx = num1 % 8; // 0-7 maps to trigram
  const lowerIdx = num2 % 8;
  const movingLinePos = ((num1 + num2) % 6) + 1; // 1-6, which line is moving

  // Build lines from trigram bits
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

  // Mark the moving line: yang→9 (old yang), yin→6 (old yin)
  const moveIdx = movingLinePos - 1;
  lines[moveIdx] = lines[moveIdx] === 7 ? 9 : 6;

  return resolveHexagram(lines);
}

/** Quick divination: random lines with authentic coin probability distribution */
export function quickDivine(): Hexagram {
  const lines: LineValue[] = [];
  for (let i = 0; i < 6; i++) {
    // Simulate three coin tosses for authentic probability:
    // P(6)=1/8, P(7)=3/8, P(8)=3/8, P(9)=1/8
    const c1 = tossCoin();
    const c2 = tossCoin();
    const c3 = tossCoin();
    lines.push(coinTossToLineValue([c1, c2, c3]));
  }
  return resolveHexagram(lines);
}
```

- [ ] **Step 5: Run tests and verify they pass**

```bash
npx jest
```

Expected: All tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/data/hexagrams.ts src/lib/divination.ts __tests__/divination.test.ts jest.config.js
git commit -m "feat: add hexagram types, constants, and divination logic with tests"
```

---

## Task 3: 64 Hexagram Dataset

**Files:**
- Modify: `src/data/hexagrams.ts`

This is a large data-entry task. The dataset contains all 64 hexagrams with original Chinese text, translations, and modern interpretations.

- [ ] **Step 1: Create complete hexagram dataset**

Add the full dataset to `src/data/hexagrams.ts`. Each hexagram entry follows this structure (showing first two as reference):

```typescript
export const HEXAGRAM_DATA: HexagramData[] = [
  {
    number: 1,
    name: "乾",
    fullName: "乾为天",
    symbol: "䷀",
    upperTrigram: "乾",
    lowerTrigram: "乾",
    judgment: "乾。元亨利贞。",
    judgmentTranslation: "乾卦。至为亨通，利于坚守正道。",
    image: "天行健，君子以自强不息。",
    imageTranslation: "天道运行刚健有力，君子应效法天道，自强不息。",
    tuan: "大哉乾元，万物资始，乃统天。云行雨施，品物流形。大明终始，六位时成，时乘六龙以御天。乾道变化，各正性命，保合太和，乃利贞。首出庶物，万国咸宁。",
    tuanTranslation: "伟大啊乾元之气，万物依靠它而创始，它统领着天道。云气流行，雨水布施，各类事物流布成形。太阳的运行贯穿始终，六个爻位按时序而成，如同驾驭六条龙驰骋天际。乾道的变化，使万物各得其性命之正，保持太和之气，这就是利贞的含义。万物由此而生，天下安宁。",
    lines: [
      { text: "初九：潜龙勿用。", translation: "阳气潜藏，龙在深渊，暂时不宜有所作为。" },
      { text: "九二：见龙在田，利见大人。", translation: "龙出现在田野之上，利于拜见德高望重之人。" },
      { text: "九三：君子终日乾乾，夕惕若厉，无咎。", translation: "君子整天勤勉努力，到了晚上还保持警惕，虽有危险但无灾咎。" },
      { text: "九四：或跃在渊，无咎。", translation: "龙或跃上天空，或退回深渊，审时度势则无灾咎。" },
      { text: "九五：飞龙在天，利见大人。", translation: "龙飞翔在天空，利于拜见德高望重之人。" },
      { text: "上九：亢龙有悔。", translation: "龙飞得太高，物极必反，将会有悔恨。" },
    ],
    modernInterpretation: {
      overview: "乾卦象征天道刚健，充满创造力与生命力。当前形势积极向上，宜把握机遇，奋发进取。但需注意循序渐进，不可急躁冒进。",
      career: "事业运势旺盛，适合开拓新领域、推进重要项目。保持勤勉与谦逊，循序渐进必有所成。",
      relationship: "感情方面阳刚之气过盛，宜以柔克刚。主动但不强求，真诚而有分寸。",
      decision: "时机成熟，宜果断行动。但需量力而行，避免过度扩张。谨记'亢龙有悔'，盛极则衰。",
    },
  },
  {
    number: 2,
    name: "坤",
    fullName: "坤为地",
    symbol: "䷁",
    upperTrigram: "坤",
    lowerTrigram: "坤",
    judgment: "坤。元亨，利牝马之贞。君子有攸往，先迷后得主，利。西南得朋，东北丧朋。安贞吉。",
    judgmentTranslation: "坤卦。至为亨通，利于像母马一样柔顺坚守正道。君子有所前往，先会迷失方向，后能找到主人（引导者），有利。向西南方可得到朋友，向东北方会失去朋友。安于正道则吉祥。",
    image: "地势坤，君子以厚德载物。",
    imageTranslation: "大地的气势厚实和顺，君子应效法大地，以深厚的品德承载万物。",
    tuan: "至哉坤元，万物资生，乃顺承天。坤厚载物，德合无疆。含弘光大，品物咸亨。牝马地类，行地无疆，柔顺利贞。",
    tuanTranslation: "至大啊坤元之气，万物依靠它而生长，它顺承天道。大地深厚能承载万物，品德与天一样无边无际。包容弘广，光明远大，万物皆得亨通。母马属于地类，行走大地没有边际，柔顺而利于守正。",
    lines: [
      { text: "初六：履霜，坚冰至。", translation: "脚踩到了秋霜，预示着严冬坚冰即将到来。凡事都有先兆，应防微杜渐。" },
      { text: "六二：直方大，不习无不利。", translation: "正直、方正、宏大，不用特别学习也无所不利。品德自然彰显。" },
      { text: "六三：含章可贞，或从王事，无成有终。", translation: "蕴含美好的文采而守持正道，若从事辅佐君王之事，虽不居功但能善终。" },
      { text: "六四：括囊，无咎无誉。", translation: "扎紧口袋，小心谨慎，虽无赞誉但也没有灾咎。" },
      { text: "六五：黄裳，元吉。", translation: "穿着黄色的下裳，大吉大利。黄为中色，裳为下衣，寓意居中守谦。" },
      { text: "上六：龙战于野，其血玄黄。", translation: "阴阳两龙在旷野交战，流出青黄混杂的血。阴气过盛，必有争斗。" },
    ],
    modernInterpretation: {
      overview: "坤卦象征大地的包容与承载。当前宜以柔顺谦和的态度处世，顺应大势而非强行突破。厚积薄发，默默耕耘终将收获。",
      career: "适合辅助角色，配合他人共同成事。不宜独断独行，团队合作是关键。踏实做事，成果终会显现。",
      relationship: "以包容和理解为主，不争不抢。默默付出会得到回报，过于强势反而不利。",
      decision: "宜守不宜攻，跟随而非引领。耐心等待时机，不要急于表现。谦虚低调是此时的智慧。",
    },
  },
  // ... 继续填充第 3-64 卦，每卦结构完全相同
  // 参考来源：《周易》原文、《周易译注》（黄寿祺）、《白话易经》
];
```

Generate all 64 hexagrams following the exact same structure. Key references:
- 卦序按 King Wen (文王) sequence: 1乾 2坤 3屯 4蒙 5需 6讼 7师 8比 9小畜 10履 11泰 12否 13同人 14大有 15谦 16豫 17随 18蛊 19临 20观 21噬嗑 22贲 23剥 24复 25无妄 26大畜 27颐 28大过 29坎 30离 31咸 32恒 33遁 34大壮 35晋 36明夷 37家人 38睽 39蹇 40解 41损 42益 43夬 44姤 45萃 46升 47困 48井 49革 50鼎 51震 52艮 53渐 54归妹 55丰 56旅 57巽 58兑 59涣 60节 61中孚 62小过 63既济 64未济
- Unicode symbols: ䷀ (U+4DC0) through ䷿ (U+4DFF), in King Wen order
- Upper/lower trigrams per hexagram must match the KING_WEN_SEQUENCE mapping

- [ ] **Step 2: Add lookup helper function**

Append to `src/data/hexagrams.ts`:

```typescript
/** Look up hexagram data by King Wen number (1-64) */
export function getHexagramData(kingWenNumber: number): HexagramData | undefined {
  return HEXAGRAM_DATA.find((h) => h.number === kingWenNumber);
}
```

- [ ] **Step 3: Verify data integrity**

Add a quick sanity test to `__tests__/divination.test.ts`:

```typescript
import { HEXAGRAM_DATA, getHexagramData } from "../src/data/hexagrams";

describe("hexagram data", () => {
  test("contains exactly 64 hexagrams", () => {
    expect(HEXAGRAM_DATA).toHaveLength(64);
  });

  test("all numbers 1-64 are present", () => {
    const numbers = HEXAGRAM_DATA.map((h) => h.number).sort((a, b) => a - b);
    expect(numbers).toEqual(Array.from({ length: 64 }, (_, i) => i + 1));
  });

  test("each hexagram has 6 lines", () => {
    HEXAGRAM_DATA.forEach((h) => {
      expect(h.lines).toHaveLength(6);
    });
  });

  test("getHexagramData returns correct hexagram", () => {
    const qian = getHexagramData(1);
    expect(qian?.name).toBe("乾");
    const kun = getHexagramData(2);
    expect(kun?.name).toBe("坤");
  });
});
```

```bash
npx jest
```

Expected: All tests PASS.

- [ ] **Step 4: Commit**

```bash
git add src/data/hexagrams.ts __tests__/divination.test.ts
git commit -m "feat: add complete 64 hexagram dataset with lookup"
```

---

## Task 4: HexagramDisplay Component

**Files:**
- Create: `src/components/HexagramDisplay.tsx`

- [ ] **Step 1: Build SVG hexagram renderer**

Create `src/components/HexagramDisplay.tsx`:

```tsx
"use client";

import { type LineValue, isMovingLine } from "@/lib/divination";

interface HexagramDisplayProps {
  lines: LineValue[];
  showAnimation?: boolean;
  animationDelay?: number; // ms delay between each line appearing
}

function isYang(value: LineValue): boolean {
  return value === 7 || value === 9;
}

function HexagramLine({
  value,
  index,
  animate,
  delay,
}: {
  value: LineValue;
  index: number;
  animate: boolean;
  delay: number;
}) {
  const moving = isMovingLine(value);
  const yang = isYang(value);
  const y = (5 - index) * 24; // top-down: index 5 at top, 0 at bottom

  return (
    <g
      className={animate ? "animate-line-appear" : ""}
      style={{
        animation: animate
          ? `line-appear 0.4s ease-out ${delay}ms both`
          : undefined,
      }}
    >
      {yang ? (
        // Yang line: solid bar
        <rect
          x={10}
          y={y}
          width={100}
          height={8}
          rx={2}
          className={
            moving
              ? "fill-accent-cyan"
              : "fill-accent"
          }
          style={
            moving
              ? { animation: "glow-pulse 2s ease-in-out infinite" }
              : { filter: "drop-shadow(0 0 3px var(--color-accent))" }
          }
        />
      ) : (
        // Yin line: broken bar (two segments with gap)
        <>
          <rect
            x={10}
            y={y}
            width={44}
            height={8}
            rx={2}
            className={
              moving
                ? "fill-accent-cyan"
                : "fill-accent"
            }
            style={
              moving
                ? { animation: "glow-pulse 2s ease-in-out infinite" }
                : { filter: "drop-shadow(0 0 3px var(--color-accent))" }
            }
          />
          <rect
            x={66}
            y={y}
            width={44}
            height={8}
            rx={2}
            className={
              moving
                ? "fill-accent-cyan"
                : "fill-accent"
            }
            style={
              moving
                ? { animation: "glow-pulse 2s ease-in-out infinite" }
                : { filter: "drop-shadow(0 0 3px var(--color-accent))" }
            }
          />
        </>
      )}

      {/* Moving line indicator dot */}
      {moving && (
        <circle
          cx={118}
          cy={y + 4}
          r={3}
          className="fill-accent-cyan"
          style={{ animation: "glow-pulse 2s ease-in-out infinite" }}
        />
      )}
    </g>
  );
}

export default function HexagramDisplay({
  lines,
  showAnimation = false,
  animationDelay = 200,
}: HexagramDisplayProps) {
  return (
    <svg viewBox="0 0 130 140" className="w-32 h-36">
      {lines.map((line, index) => (
        <HexagramLine
          key={index}
          value={line}
          index={index}
          animate={showAnimation}
          delay={index * animationDelay}
        />
      ))}
    </svg>
  );
}
```

- [ ] **Step 2: Verify it renders in dev**

Temporarily import in `src/app/page.tsx`:

```tsx
import HexagramDisplay from "@/components/HexagramDisplay";
import type { LineValue } from "@/data/hexagrams";

export default function HomePage() {
  const testLines: LineValue[] = [9, 7, 8, 7, 9, 8];
  return (
    <div className="flex items-center justify-center min-h-screen">
      <HexagramDisplay lines={testLines} showAnimation />
    </div>
  );
}
```

Run `npm run dev`, verify hexagram renders with glow effects.

- [ ] **Step 3: Commit**

```bash
git add src/components/HexagramDisplay.tsx
git commit -m "feat: add HexagramDisplay SVG component with glow animations"
```

---

## Task 5: ParticleBackground Component

**Files:**
- Create: `src/components/ParticleBackground.tsx`

- [ ] **Step 1: Build canvas particle background**

Create `src/components/ParticleBackground.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export default function ParticleBackground({ count = 60 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }

    function initParticles() {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      }));
    }

    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas!.width;
        if (p.x > canvas!.width) p.x = 0;
        if (p.y < 0) p.y = canvas!.height;
        if (p.y > canvas!.height) p.y = 0;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
        ctx!.fill();
      });

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 120)})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();
    initParticles();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ParticleBackground.tsx
git commit -m "feat: add canvas particle background component"
```

---

## Task 6: Home Page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build home page with taiji and CTA**

Replace `src/app/page.tsx`:

```tsx
"use client";

import Link from "next/link";
import ParticleBackground from "@/components/ParticleBackground";

function TaijiSymbol() {
  return (
    <div
      className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-8"
      style={{ animation: "taiji-spin 20s linear infinite" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Outer circle */}
        <circle cx="50" cy="50" r="49" fill="none" stroke="#6366f1" strokeWidth="1" opacity="0.6" />
        {/* Yin-yang symbol */}
        <path d="M50,1 A49,49 0 0,1 50,99 A24.5,24.5 0 0,1 50,50 A24.5,24.5 0 0,0 50,1"
          fill="#e2e8f0" opacity="0.9" />
        <path d="M50,1 A49,49 0 0,0 50,99 A24.5,24.5 0 0,0 50,50 A24.5,24.5 0 0,1 50,1"
          fill="#1a1a2e" opacity="0.9" />
        {/* Dots */}
        <circle cx="50" cy="25.5" r="5" fill="#1a1a2e" />
        <circle cx="50" cy="74.5" r="5" fill="#e2e8f0" />
        {/* Glow filter */}
        <circle cx="50" cy="50" r="49" fill="none" stroke="#6366f1" strokeWidth="0.5"
          style={{ filter: "drop-shadow(0 0 8px #6366f1)" }} />
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      <ParticleBackground count={80} />

      <div className="relative z-10 text-center">
        <TaijiSymbol />

        <h1
          className="text-5xl md:text-7xl font-bold mb-4 text-text-gold"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          周易占卜
        </h1>

        <p className="text-text-secondary text-lg md:text-xl mb-2" style={{ fontFamily: "'Noto Serif SC', serif" }}>
          观天之道，执天之行
        </p>
        <p className="text-text-secondary/60 text-sm mb-12">
          铜钱摇卦 · 梅花易数 · 一键起卦
        </p>

        <Link
          href="/divine"
          className="inline-block px-10 py-4 rounded-full text-lg font-medium
            bg-gradient-to-r from-accent to-accent-purple
            text-white shadow-lg shadow-accent/25
            hover:shadow-accent/40 hover:scale-105
            transition-all duration-300"
        >
          开始占卜
        </Link>

        <div className="mt-16 flex gap-8 justify-center text-text-secondary/40 text-xs">
          <span>☰ 乾</span>
          <span>☷ 坤</span>
          <span>☵ 坎</span>
          <span>☲ 离</span>
          <span>☳ 震</span>
          <span>☴ 巽</span>
          <span>☶ 艮</span>
          <span>☱ 兑</span>
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Verify in dev**

```bash
npm run dev
```

Open http://localhost:3000 — should see rotating taiji, particles, gold title, CTA button.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: build home page with taiji animation, particles, and CTA"
```

---

## Task 7: CoinDivination Component

**Files:**
- Create: `src/components/CoinDivination.tsx`

- [ ] **Step 1: Build coin divination with 3D flip animation**

Create `src/components/CoinDivination.tsx`:

```tsx
"use client";

import { useState, useCallback } from "react";
import { tossCoin, coinTossToLineValue, resolveHexagram } from "@/lib/divination";
import type { LineValue, Hexagram } from "@/data/hexagrams";
import HexagramDisplay from "./HexagramDisplay";

interface CoinDivinationProps {
  onComplete: (hexagram: Hexagram) => void;
}

interface CoinState {
  value: 2 | 3; // 2=tails 3=heads
  flipping: boolean;
}

export default function CoinDivination({ onComplete }: CoinDivinationProps) {
  const [lines, setLines] = useState<LineValue[]>([]);
  const [coins, setCoins] = useState<CoinState[]>([
    { value: 3, flipping: false },
    { value: 3, flipping: false },
    { value: 3, flipping: false },
  ]);
  const [shaking, setShaking] = useState(false);
  const currentLine = lines.length; // 0-5, which line we're on

  const shake = useCallback(() => {
    if (shaking || currentLine >= 6) return;
    setShaking(true);

    // Start flip animation
    setCoins((prev) => prev.map((c) => ({ ...c, flipping: true })));

    // After animation, set results
    setTimeout(() => {
      const c1 = tossCoin();
      const c2 = tossCoin();
      const c3 = tossCoin();
      const lineValue = coinTossToLineValue([c1, c2, c3]);

      setCoins([
        { value: c1, flipping: false },
        { value: c2, flipping: false },
        { value: c3, flipping: false },
      ]);

      const newLines = [...lines, lineValue];
      setLines(newLines);
      setShaking(false);

      // If all 6 lines done, resolve and callback
      if (newLines.length === 6) {
        setTimeout(() => {
          onComplete(resolveHexagram(newLines));
        }, 500);
      }
    }, 1200);
  }, [shaking, currentLine, lines, onComplete]);

  const reset = () => {
    setLines([]);
    setCoins([
      { value: 3, flipping: false },
      { value: 3, flipping: false },
      { value: 3, flipping: false },
    ]);
    setShaking(false);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Coins */}
      <div className="flex gap-6">
        {coins.map((coin, i) => (
          <div
            key={i}
            className="w-20 h-20 rounded-full border-2 flex items-center justify-center text-2xl font-bold"
            style={{
              borderColor: "var(--color-text-gold)",
              backgroundColor: coin.value === 3 ? "rgba(201,169,110,0.15)" : "rgba(99,102,241,0.15)",
              color: coin.value === 3 ? "var(--color-text-gold)" : "var(--color-accent)",
              fontFamily: "'Noto Serif SC', serif",
              perspective: "200px",
              animation: coin.flipping ? "coin-flip 1.2s ease-in-out" : "bounce-land 0.4s ease-out",
            }}
          >
            {coin.value === 3 ? "字" : "背"}
          </div>
        ))}
      </div>

      {/* Sum display */}
      {lines.length > 0 && (
        <div className="text-text-secondary text-sm">
          第 {lines.length} 爻：
          {(() => {
            const last = lines[lines.length - 1];
            const labels: Record<number, string> = { 6: "老阴 ⚋", 7: "少阳 ⚊", 8: "少阴 ⚋", 9: "老阳 ⚊" };
            return labels[last];
          })()}
          {(lines[lines.length - 1] === 6 || lines[lines.length - 1] === 9) && (
            <span className="text-accent-cyan ml-2">（动爻）</span>
          )}
        </div>
      )}

      {/* Progress: hexagram being built */}
      {lines.length > 0 && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-text-secondary text-xs">
            已摇 {lines.length}/6 爻
          </p>
          <HexagramDisplay
            lines={[...lines, ...Array(6 - lines.length).fill(0)].slice(0, 6) as LineValue[]}
            showAnimation
          />
        </div>
      )}

      {/* Action button */}
      {currentLine < 6 ? (
        <button
          onClick={shake}
          disabled={shaking}
          className="px-8 py-3 rounded-full text-lg font-medium
            bg-gradient-to-r from-accent to-accent-purple text-white
            hover:shadow-lg hover:shadow-accent/25 hover:scale-105
            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
            transition-all duration-300"
        >
          {shaking ? "摇卦中..." : currentLine === 0 ? "开始摇卦" : `摇第 ${currentLine + 1} 爻`}
        </button>
      ) : (
        <button
          onClick={reset}
          className="px-8 py-3 rounded-full text-sm text-text-secondary
            border border-text-secondary/30 hover:border-accent/50
            transition-all duration-300"
        >
          重新摇卦
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/CoinDivination.tsx
git commit -m "feat: add CoinDivination component with 3D coin flip animation"
```

---

## Task 8: MeihuaDivination Component

**Files:**
- Create: `src/components/MeihuaDivination.tsx`

- [ ] **Step 1: Build meihua numerology component**

Create `src/components/MeihuaDivination.tsx`:

```tsx
"use client";

import { useState } from "react";
import { meihuaCalculate } from "@/lib/divination";
import { TRIGRAM_NAMES, type Hexagram } from "@/data/hexagrams";

interface MeihuaDivinationProps {
  onComplete: (hexagram: Hexagram) => void;
}

export default function MeihuaDivination({ onComplete }: MeihuaDivinationProps) {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [calculating, setCalculating] = useState(false);
  const [showProcess, setShowProcess] = useState(false);
  const [processStep, setProcessStep] = useState(0);

  const fillWithTime = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    // Map to traditional 时辰 system (approximate)
    const shichen = Math.floor(((hours + 1) % 24) / 2) + 1; // 1-12
    setNum1(String(shichen));
    setNum2(String(minutes));
  };

  const calculate = () => {
    const n1 = parseInt(num1);
    const n2 = parseInt(num2);
    if (isNaN(n1) || isNaN(n2) || n1 <= 0 || n2 <= 0) return;

    setCalculating(true);
    setShowProcess(true);
    setProcessStep(0);

    // Animate the calculation process step by step
    const steps = [1, 2, 3];
    steps.forEach((step, i) => {
      setTimeout(() => {
        setProcessStep(step);
        if (step === 3) {
          setTimeout(() => {
            setCalculating(false);
            onComplete(meihuaCalculate(n1, n2));
          }, 800);
        }
      }, (i + 1) * 600);
    });
  };

  const upperIdx = num1 ? parseInt(num1) % 8 : null;
  const lowerIdx = num2 ? parseInt(num2) % 8 : null;
  const movingLine = num1 && num2 ? ((parseInt(num1) + parseInt(num2)) % 6) + 1 : null;

  return (
    <div className="flex flex-col items-center gap-6 max-w-md mx-auto">
      {/* Number inputs */}
      <div className="flex gap-4 items-end">
        <div className="flex flex-col gap-1">
          <label className="text-text-secondary text-xs">上卦数</label>
          <input
            type="number"
            min="1"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="输入正整数"
            className="w-36 px-4 py-3 bg-bg-secondary border border-text-secondary/20
              rounded-lg text-text-primary text-center text-lg
              focus:border-accent focus:outline-none transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-text-secondary text-xs">下卦数</label>
          <input
            type="number"
            min="1"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="输入正整数"
            className="w-36 px-4 py-3 bg-bg-secondary border border-text-secondary/20
              rounded-lg text-text-primary text-center text-lg
              focus:border-accent focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Auto-fill with time */}
      <button
        onClick={fillWithTime}
        className="text-sm text-accent/70 hover:text-accent transition-colors"
      >
        取当前时辰自动填入
      </button>

      {/* Calculation process display */}
      {showProcess && (
        <div className="w-full p-4 bg-bg-secondary/50 rounded-lg border border-accent/10 space-y-2 text-sm">
          {processStep >= 1 && (
            <p style={{ animation: "fade-in-up 0.3s ease-out" }}>
              <span className="text-text-secondary">上卦：</span>
              <span className="text-text-gold">
                {num1} ÷ 8 余 {upperIdx} →{" "}
                {upperIdx !== null ? TRIGRAM_NAMES[upperIdx] : ""}
              </span>
            </p>
          )}
          {processStep >= 2 && (
            <p style={{ animation: "fade-in-up 0.3s ease-out" }}>
              <span className="text-text-secondary">下卦：</span>
              <span className="text-text-gold">
                {num2} ÷ 8 余 {lowerIdx} →{" "}
                {lowerIdx !== null ? TRIGRAM_NAMES[lowerIdx] : ""}
              </span>
            </p>
          )}
          {processStep >= 3 && (
            <p style={{ animation: "fade-in-up 0.3s ease-out" }}>
              <span className="text-text-secondary">动爻：</span>
              <span className="text-accent-cyan">
                ({num1} + {num2}) ÷ 6 余 {movingLine !== null ? movingLine - 1 : ""} + 1 = 第{" "}
                {movingLine} 爻
              </span>
            </p>
          )}
        </div>
      )}

      {/* Calculate button */}
      <button
        onClick={calculate}
        disabled={calculating || !num1 || !num2}
        className="px-8 py-3 rounded-full text-lg font-medium
          bg-gradient-to-r from-accent to-accent-purple text-white
          hover:shadow-lg hover:shadow-accent/25 hover:scale-105
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
          transition-all duration-300"
      >
        {calculating ? "推算中..." : "起卦"}
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/MeihuaDivination.tsx
git commit -m "feat: add MeihuaDivination component with calculation process animation"
```

---

## Task 9: QuickDivination Component

**Files:**
- Create: `src/components/QuickDivination.tsx`

- [ ] **Step 1: Build one-click divination component**

Create `src/components/QuickDivination.tsx`:

```tsx
"use client";

import { useState } from "react";
import { quickDivine } from "@/lib/divination";
import type { Hexagram } from "@/data/hexagrams";

interface QuickDivinationProps {
  onComplete: (hexagram: Hexagram) => void;
}

export default function QuickDivination({ onComplete }: QuickDivinationProps) {
  const [generating, setGenerating] = useState(false);

  const handleDivine = () => {
    setGenerating(true);

    // Short delay for visual effect
    setTimeout(() => {
      const result = quickDivine();
      setGenerating(false);
      onComplete(result);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <p className="text-text-secondary text-center max-w-sm">
        心中默念所问之事，<br />
        气定神闲，然后点击下方按钮。
      </p>

      {/* Energy gathering animation container */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {generating && (
          <>
            {/* Concentric pulsing rings */}
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-accent/30"
                style={{
                  animation: `glow-pulse ${1.5 + i * 0.3}s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                  transform: `scale(${0.6 + i * 0.2})`,
                }}
              />
            ))}
            {/* Center glow */}
            <div
              className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-purple"
              style={{
                animation: "glow-pulse 1s ease-in-out infinite",
                boxShadow: "0 0 40px var(--color-accent), 0 0 80px var(--color-accent-purple)",
              }}
            />
          </>
        )}

        {!generating && (
          <div
            className="text-6xl text-text-gold/30"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            卦
          </div>
        )}
      </div>

      <button
        onClick={handleDivine}
        disabled={generating}
        className="px-10 py-4 rounded-full text-lg font-medium
          bg-gradient-to-r from-accent to-accent-purple text-white
          hover:shadow-lg hover:shadow-accent/25 hover:scale-105
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
          transition-all duration-300"
      >
        {generating ? "凝神聚气..." : "一键起卦"}
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/QuickDivination.tsx
git commit -m "feat: add QuickDivination component with energy gathering animation"
```

---

## Task 10: Divine Page (Method Selection)

**Files:**
- Create: `src/app/divine/page.tsx`

- [ ] **Step 1: Build divine page with method tabs**

Create `src/app/divine/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Hexagram } from "@/data/hexagrams";
import CoinDivination from "@/components/CoinDivination";
import MeihuaDivination from "@/components/MeihuaDivination";
import QuickDivination from "@/components/QuickDivination";
import ParticleBackground from "@/components/ParticleBackground";

type Method = "coin" | "meihua" | "quick";

const METHODS: { key: Method; label: string; desc: string }[] = [
  { key: "coin", label: "铜钱摇卦", desc: "三枚铜钱，六次成卦" },
  { key: "meihua", label: "梅花易数", desc: "数理推演，以数起卦" },
  { key: "quick", label: "一键起卦", desc: "心诚则灵，随机成卦" },
];

export default function DivinePage() {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("coin");

  const handleComplete = (hexagram: Hexagram) => {
    const linesParam = hexagram.lines.join(",");
    router.push(`/result?lines=${linesParam}`);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center px-4 py-12">
      <ParticleBackground count={40} />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <h1
          className="text-3xl md:text-4xl font-bold text-center mb-2 text-text-gold"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          选择起卦方式
        </h1>
        <p className="text-text-secondary text-center mb-10 text-sm">
          心中默念所问之事，选择一种方式起卦
        </p>

        {/* Method selector tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {METHODS.map((m) => (
            <button
              key={m.key}
              onClick={() => setMethod(m.key)}
              className={`px-5 py-3 rounded-xl text-sm transition-all duration-300 ${
                method === m.key
                  ? "bg-accent/20 border border-accent/50 text-accent shadow-lg shadow-accent/10"
                  : "bg-bg-secondary/50 border border-text-secondary/10 text-text-secondary hover:border-accent/30"
              }`}
            >
              <div className="font-medium">{m.label}</div>
              <div className="text-xs mt-0.5 opacity-60">{m.desc}</div>
            </button>
          ))}
        </div>

        {/* Divination component */}
        <div
          className="min-h-[400px] flex items-start justify-center"
          style={{ animation: "fade-in-up 0.4s ease-out" }}
          key={method}
        >
          {method === "coin" && <CoinDivination onComplete={handleComplete} />}
          {method === "meihua" && <MeihuaDivination onComplete={handleComplete} />}
          {method === "quick" && <QuickDivination onComplete={handleComplete} />}
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Verify navigation flow**

Run `npm run dev`. Click "开始占卜" on home → divine page. Try each method. Verify it navigates to `/result?lines=...` on completion.

- [ ] **Step 3: Commit**

```bash
git add src/app/divine/page.tsx
git commit -m "feat: build divine page with three method tabs"
```

---

## Task 11: ResultDetail Component

**Files:**
- Create: `src/components/ResultDetail.tsx`

- [ ] **Step 1: Build accordion-based result detail component**

Create `src/components/ResultDetail.tsx`:

```tsx
"use client";

import { useState } from "react";
import type { HexagramData, LineValue } from "@/data/hexagrams";
import { isMovingLine } from "@/lib/divination";

interface ResultDetailProps {
  data: HexagramData;
  lines: LineValue[];
  changedData?: HexagramData;
}

function Section({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-text-secondary/10 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-5 py-4 flex items-center justify-between
          bg-bg-secondary/30 hover:bg-bg-secondary/50 transition-colors"
      >
        <span
          className="text-text-gold font-medium"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          {title}
        </span>
        <span
          className="text-text-secondary text-sm transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          ▼
        </span>
      </button>
      {open && (
        <div className="px-5 py-4 space-y-3" style={{ animation: "fade-in-up 0.2s ease-out" }}>
          {children}
        </div>
      )}
    </div>
  );
}

function OriginalText({ text }: { text: string }) {
  return (
    <p
      className="text-text-gold/90 leading-relaxed"
      style={{ fontFamily: "'Noto Serif SC', serif" }}
    >
      {text}
    </p>
  );
}

function TranslationText({ text }: { text: string }) {
  return <p className="text-text-secondary text-sm leading-relaxed">{text}</p>;
}

export default function ResultDetail({ data, lines, changedData }: ResultDetailProps) {
  const LINE_NAMES = ["初", "二", "三", "四", "五", "上"];

  return (
    <div className="space-y-4 w-full max-w-2xl">
      {/* Judgment 卦辞 */}
      <Section title="卦辞" defaultOpen>
        <OriginalText text={data.judgment} />
        <TranslationText text={data.judgmentTranslation} />
      </Section>

      {/* Lines 爻辞 */}
      <Section title="六爻详解" defaultOpen>
        <div className="space-y-3">
          {data.lines.map((line, i) => {
            const moving = isMovingLine(lines[i]);
            return (
              <div
                key={i}
                className={`p-3 rounded-lg ${
                  moving
                    ? "bg-accent-cyan/5 border border-accent-cyan/20"
                    : "bg-bg-secondary/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-text-secondary text-xs">
                    {LINE_NAMES[i]}爻
                  </span>
                  {moving && (
                    <span className="text-accent-cyan text-xs px-2 py-0.5 rounded-full bg-accent-cyan/10">
                      动爻
                    </span>
                  )}
                </div>
                <OriginalText text={line.text} />
                <TranslationText text={line.translation} />
              </div>
            );
          })}
        </div>
      </Section>

      {/* Tuan 彖传 */}
      <Section title="彖传">
        <OriginalText text={data.tuan} />
        <TranslationText text={data.tuanTranslation} />
      </Section>

      {/* Xiang 象传 */}
      <Section title="象传">
        <OriginalText text={data.image} />
        <TranslationText text={data.imageTranslation} />
      </Section>

      {/* Changed hexagram */}
      {changedData && (
        <Section title={`变卦：${changedData.fullName}`}>
          <OriginalText text={changedData.judgment} />
          <TranslationText text={changedData.judgmentTranslation} />
        </Section>
      )}

      {/* Modern interpretation */}
      <Section title="现代解读" defaultOpen>
        <p className="text-text-primary leading-relaxed mb-4">
          {data.modernInterpretation.overview}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { label: "事业", text: data.modernInterpretation.career, icon: "💼" },
            { label: "感情", text: data.modernInterpretation.relationship, icon: "💕" },
            { label: "决策", text: data.modernInterpretation.decision, icon: "🎯" },
          ].map((item) => (
            <div
              key={item.label}
              className="p-3 bg-bg-secondary/30 rounded-lg border border-text-secondary/10"
            >
              <div className="text-sm font-medium text-accent mb-1">
                {item.icon} {item.label}
              </div>
              <p className="text-text-secondary text-xs leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ResultDetail.tsx
git commit -m "feat: add ResultDetail accordion component with all interpretation sections"
```

---

## Task 12: Result Page

**Files:**
- Create: `src/app/result/page.tsx`

- [ ] **Step 1: Build result page with query param parsing**

Create `src/app/result/page.tsx`:

```tsx
"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { resolveHexagram } from "@/lib/divination";
import { getHexagramData, type LineValue } from "@/data/hexagrams";
import HexagramDisplay from "@/components/HexagramDisplay";
import ResultDetail from "@/components/ResultDetail";
import { getChangedLine } from "@/lib/divination";
import ParticleBackground from "@/components/ParticleBackground";

function ResultContent() {
  const searchParams = useSearchParams();
  const linesParam = searchParams.get("lines");

  if (!linesParam) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary mb-4">未找到卦象数据</p>
        <Link href="/divine" className="text-accent hover:underline">
          前往起卦
        </Link>
      </div>
    );
  }

  const lines = linesParam.split(",").map(Number) as LineValue[];
  if (lines.length !== 6 || lines.some((l) => ![6, 7, 8, 9].includes(l))) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary mb-4">卦象数据无效</p>
        <Link href="/divine" className="text-accent hover:underline">
          重新起卦
        </Link>
      </div>
    );
  }

  const hexagram = resolveHexagram(lines);
  const data = getHexagramData(hexagram.originalGua);
  const changedData = hexagram.changedGua
    ? getHexagramData(hexagram.changedGua)
    : undefined;

  if (!data) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary">卦象数据加载失败</p>
      </div>
    );
  }

  const changedLines = lines.map(getChangedLine);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-2xl mx-auto">
      {/* Hexagram display: original → changed */}
      <div className="flex items-center gap-6 flex-wrap justify-center">
        <div className="flex flex-col items-center gap-2">
          <p className="text-text-secondary text-xs">本卦</p>
          <HexagramDisplay lines={lines} showAnimation animationDelay={150} />
          <h2
            className="text-2xl md:text-3xl font-bold text-text-gold"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            {data.fullName}
          </h2>
          <p className="text-text-secondary text-sm">
            {data.symbol} {data.upperTrigram}上{data.lowerTrigram}下
          </p>
        </div>

        {changedData && (
          <>
            <div className="text-accent text-2xl" style={{ animation: "glow-pulse 2s infinite" }}>
              →
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className="text-text-secondary text-xs">变卦</p>
              <HexagramDisplay
                lines={changedLines}
                showAnimation
                animationDelay={150}
              />
              <h2
                className="text-2xl md:text-3xl font-bold text-accent-cyan"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                {changedData.fullName}
              </h2>
              <p className="text-text-secondary text-sm">
                {changedData.symbol} {changedData.upperTrigram}上{changedData.lowerTrigram}下
              </p>
            </div>
          </>
        )}
      </div>

      {/* Detailed interpretation */}
      <ResultDetail data={data} lines={lines} changedData={changedData} />

      {/* Action buttons */}
      <div className="flex gap-4 pt-4 pb-12">
        <Link
          href="/divine"
          className="px-8 py-3 rounded-full text-sm font-medium
            bg-gradient-to-r from-accent to-accent-purple text-white
            hover:shadow-lg hover:shadow-accent/25 hover:scale-105
            transition-all duration-300"
        >
          重新起卦
        </Link>
        <Link
          href="/"
          className="px-8 py-3 rounded-full text-sm text-text-secondary
            border border-text-secondary/30 hover:border-accent/50
            transition-all duration-300"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <main className="relative min-h-screen px-4 py-12">
      <ParticleBackground count={30} />
      <div className="relative z-10">
        <Suspense
          fallback={
            <div className="text-center py-20 text-text-secondary">
              加载中...
            </div>
          }
        >
          <ResultContent />
        </Suspense>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Verify full flow**

Run `npm run dev`. Go through: home → divine → pick any method → result page. Verify hexagram displays correctly with interpretation text.

- [ ] **Step 3: Commit**

```bash
git add src/app/result/page.tsx
git commit -m "feat: build result page with hexagram display and full interpretation"
```

---

## Task 13: SSG Build Verification

**Files:**
- None (verification only)

- [ ] **Step 1: Verify static build succeeds**

```bash
npm run build
```

Expected: Successful build with `out/` directory containing:
- `out/index.html`
- `out/divine.html` (or `out/divine/index.html`)
- `out/result.html` (or `out/result/index.html`)
- `out/_next/` with JS/CSS chunks

Note: The result page uses `useSearchParams()` which requires `Suspense`. This should work with SSG since it's a client component. If the build fails with a "dynamic server usage" error, wrap the entire `ResultContent` in a dynamic import with `ssr: false`:

```tsx
import dynamic from "next/dynamic";
const ResultContent = dynamic(() => import("@/components/ResultContent"), { ssr: false });
```

- [ ] **Step 2: Test static files with a simple server**

```bash
npx serve out
```

Open the served URL and test the full flow.

- [ ] **Step 3: Commit if any fixes were needed**

```bash
git add -A
git commit -m "fix: ensure SSG build compatibility"
```

---

## Task 14: Single HTML Build Script

**Files:**
- Create: `scripts/build-single-html.js`
- Modify: `package.json` (add script)

- [ ] **Step 1: Write the single-file bundling script**

Create `scripts/build-single-html.js`:

```javascript
const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "out");
const OUTPUT_FILE = path.join(__dirname, "..", "yijing.html");

function readFile(filePath) {
  return fs.readFileSync(filePath, "utf-8");
}

function findFiles(dir, ext) {
  const results = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      results.push(...findFiles(fullPath, ext));
    } else if (item.name.endsWith(ext)) {
      results.push(fullPath);
    }
  }
  return results;
}

function inlineAssets(html, baseDir) {
  // Inline CSS: <link rel="stylesheet" href="...">
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/gi,
    (match, href) => {
      const cssPath = path.join(baseDir, href);
      if (fs.existsSync(cssPath)) {
        const css = readFile(cssPath);
        return `<style>${css}</style>`;
      }
      return match;
    }
  );

  // Inline JS: <script src="...">
  html = html.replace(
    /<script\s+src="([^"]+)"([^>]*)><\/script>/gi,
    (match, src, attrs) => {
      const jsPath = path.join(baseDir, src);
      if (fs.existsSync(jsPath)) {
        const js = readFile(jsPath);
        return `<script${attrs}>${js}</script>`;
      }
      return match;
    }
  );

  return html;
}

// Main
console.log("Building single HTML file...");

let indexHtml = readFile(path.join(OUT_DIR, "index.html"));

// Inline all linked CSS and JS
indexHtml = inlineAssets(indexHtml, OUT_DIR);

// Also inline any remaining /_next/ references in the HTML
indexHtml = indexHtml.replace(
  /\/_next\/static\/([^"'\s]+)/g,
  (match) => {
    const filePath = path.join(OUT_DIR, match);
    if (fs.existsSync(filePath) && (match.endsWith(".js") || match.endsWith(".css"))) {
      // These are handled by the link/script replacement above
    }
    return match;
  }
);

// Inject Google Fonts inline (fetch at build time would require network; keep CDN link for now)
// The font link is kept as-is for online use; offline fallback to system serif

// Write output
fs.writeFileSync(OUTPUT_FILE, indexHtml, "utf-8");
const sizeKB = (fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1);
console.log(`Done! Output: yijing.html (${sizeKB} KB)`);
```

- [ ] **Step 2: Add npm script**

Add to `package.json` scripts:

```json
{
  "scripts": {
    "build:single": "next build && node scripts/build-single-html.js"
  }
}
```

- [ ] **Step 3: Test single HTML build**

```bash
npm run build:single
```

Expected: `yijing.html` created in project root. Open it directly in a browser via `file://` protocol. Verify home page renders. Note: navigation to other pages won't work in single-file mode without the hash router (see Step 4).

- [ ] **Step 4: Add hash router injection for single-file navigation**

The single HTML only contains the index page. For a fully working single-file app, all three views need to be embedded. Update `scripts/build-single-html.js` — append before `fs.writeFileSync`:

```javascript
// Read other page HTML files
const divineHtmlPath = path.join(OUT_DIR, "divine.html") || path.join(OUT_DIR, "divine", "index.html");
const resultHtmlPath = path.join(OUT_DIR, "result.html") || path.join(OUT_DIR, "result", "index.html");

function getPagePath(name) {
  const flat = path.join(OUT_DIR, `${name}.html`);
  const nested = path.join(OUT_DIR, name, "index.html");
  if (fs.existsSync(flat)) return flat;
  if (fs.existsSync(nested)) return nested;
  return null;
}

const divinePath = getPagePath("divine");
const resultPath = getPagePath("result");

if (divinePath && resultPath) {
  let divineHtml = inlineAssets(readFile(divinePath), OUT_DIR);
  let resultHtml = inlineAssets(readFile(resultPath), OUT_DIR);

  // Extract body content from each page
  function extractBody(html) {
    const match = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    return match ? match[1] : html;
  }

  const divineBody = extractBody(divineHtml);
  const resultBody = extractBody(resultHtml);

  // Inject templates and hash router before </body>
  const hashRouter = `
<template id="page-divine">${divineBody}</template>
<template id="page-result">${resultBody}</template>
<script>
(function() {
  const mainContent = document.getElementById('__next');
  const originalContent = mainContent ? mainContent.innerHTML : '';

  function navigate() {
    const hash = location.hash.slice(1) || '/';
    if (hash === '/divine') {
      const tpl = document.getElementById('page-divine');
      if (tpl && mainContent) mainContent.innerHTML = tpl.innerHTML;
    } else if (hash.startsWith('/result')) {
      const tpl = document.getElementById('page-result');
      if (tpl && mainContent) mainContent.innerHTML = tpl.innerHTML;
    } else {
      if (mainContent) mainContent.innerHTML = originalContent;
    }
  }

  // Intercept link clicks to use hash navigation
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link && link.href) {
      const url = new URL(link.href, location.href);
      if (url.origin === location.origin) {
        e.preventDefault();
        location.hash = url.pathname + url.search;
      }
    }
  });

  window.addEventListener('hashchange', navigate);
  if (location.hash) navigate();
})();
</script>`;

  indexHtml = indexHtml.replace("</body>", hashRouter + "\n</body>");
}
```

- [ ] **Step 5: Rebuild and verify single HTML with navigation**

```bash
npm run build:single
open yijing.html
```

Test: home → click "开始占卜" → divine → pick method → result. All within single file.

- [ ] **Step 6: Commit**

```bash
git add scripts/build-single-html.js package.json
git commit -m "feat: add single HTML build script with hash-based navigation"
```

---

## Task 15: Final Polish and Verification

**Files:**
- Various (fixes as needed)

- [ ] **Step 1: Run all tests**

```bash
npx jest --verbose
```

Expected: All tests PASS.

- [ ] **Step 2: Verify dev mode full flow**

```bash
npm run dev
```

Test complete flow: Home → Divine (all 3 methods) → Result → back to Divine → back to Home.

- [ ] **Step 3: Verify SSG build**

```bash
npm run build
npx serve out
```

Test the same flow on the static build.

- [ ] **Step 4: Verify single HTML output**

```bash
npm run build:single
```

Open `yijing.html` in browser via `file://`. Test all flows.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: final polish and verification"
```
