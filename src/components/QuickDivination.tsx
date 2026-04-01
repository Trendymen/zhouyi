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

      <div className="relative w-48 h-48 flex items-center justify-center">
        {generating && (
          <>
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
