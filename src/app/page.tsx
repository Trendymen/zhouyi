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
        <circle cx="50" cy="50" r="49" fill="none" stroke="#6366f1" strokeWidth="1" opacity="0.6" />
        <path d="M50,1 A49,49 0 0,1 50,99 A24.5,24.5 0 0,1 50,50 A24.5,24.5 0 0,0 50,1"
          fill="#e2e8f0" opacity="0.9" />
        <path d="M50,1 A49,49 0 0,0 50,99 A24.5,24.5 0 0,0 50,50 A24.5,24.5 0 0,1 50,1"
          fill="#1a1a2e" opacity="0.9" />
        <circle cx="50" cy="25.5" r="5" fill="#1a1a2e" />
        <circle cx="50" cy="74.5" r="5" fill="#e2e8f0" />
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
