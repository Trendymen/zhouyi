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
  test("6 is a moving line", () => expect(isMovingLine(6)).toBe(true));
  test("9 is a moving line", () => expect(isMovingLine(9)).toBe(true));
  test("7 is not a moving line", () => expect(isMovingLine(7)).toBe(false));
  test("8 is not a moving line", () => expect(isMovingLine(8)).toBe(false));
  test("6 (old yin) changes to yang (7)", () => expect(getChangedLine(6)).toBe(7));
  test("9 (old yang) changes to yin (8)", () => expect(getChangedLine(9)).toBe(8));
  test("7 stays 7", () => expect(getChangedLine(7)).toBe(7));
  test("8 stays 8", () => expect(getChangedLine(8)).toBe(8));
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
    const result = resolveHexagram([9, 9, 9, 9, 9, 9]);
    expect(result.originalGua).toBe(1); // 乾
    expect(result.changedGua).toBe(2); // 坤
  });
  test("no moving lines means no changedGua", () => {
    const result = resolveHexagram([8, 7, 8, 7, 7, 7]);
    expect(result.originalGua).toBe(6); // 天水讼
    expect(result.changedGua).toBeUndefined();
  });
});

describe("meihuaCalculate", () => {
  test("calculates correct hexagram from two numbers", () => {
    const result = meihuaCalculate(5, 10);
    expect(result.lines).toHaveLength(6);
    const movingLines = result.lines.filter((l) => l === 6 || l === 9);
    expect(movingLines).toHaveLength(1);
  });
  test("乾乾 mapping works", () => {
    const result = meihuaCalculate(8, 8);
    expect(result.originalGua).toBe(1); // 乾为天
  });
});

describe("quickDivine", () => {
  test("returns 6 lines", () => {
    const result = quickDivine();
    expect(result.lines).toHaveLength(6);
  });
  test("all lines are valid values", () => {
    const result = quickDivine();
    result.lines.forEach((line) => expect([6, 7, 8, 9]).toContain(line));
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
      expect([2, 3]).toContain(tossCoin());
    }
  });
});
