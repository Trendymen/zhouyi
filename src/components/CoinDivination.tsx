"use client";

import { useState, useCallback } from "react";
import { tossCoin, coinTossToLineValue, resolveHexagram } from "@/lib/divination";
import type { LineValue, Hexagram } from "@/data/hexagrams";
import HexagramDisplay from "./HexagramDisplay";

interface CoinDivinationProps {
  onComplete: (hexagram: Hexagram) => void;
}

interface CoinState {
  value: 2 | 3;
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
  const currentLine = lines.length;

  const shake = useCallback(() => {
    if (shaking || currentLine >= 6) return;
    setShaking(true);

    setCoins((prev) => prev.map((c) => ({ ...c, flipping: true })));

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

      {lines.length > 0 && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-text-secondary text-xs">已摇 {lines.length}/6 爻</p>
          <HexagramDisplay
            lines={[...lines, ...Array(6 - lines.length).fill(0)].slice(0, 6) as LineValue[]}
            showAnimation
          />
        </div>
      )}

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
