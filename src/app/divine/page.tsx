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
        <h1
          className="text-3xl md:text-4xl font-bold text-center mb-2 text-text-gold"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          选择起卦方式
        </h1>
        <p className="text-text-secondary text-center mb-10 text-sm">
          心中默念所问之事，选择一种方式起卦
        </p>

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
