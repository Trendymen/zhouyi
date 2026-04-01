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
    const shichen = Math.floor(((hours + 1) % 24) / 2) + 1;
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

      <button
        onClick={fillWithTime}
        className="text-sm text-accent/70 hover:text-accent transition-colors"
      >
        取当前时辰自动填入
      </button>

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
