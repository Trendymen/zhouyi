"use client";

import { useState } from "react";
import Link from "next/link";
import { HEXAGRAM_DATA } from "@/data/hexagrams";
import ParticleBackground from "@/components/ParticleBackground";

const TRIGRAM_FILTER = ["全部", "乾", "兑", "离", "震", "巽", "坎", "艮", "坤"];

export default function HexagramsPage() {
  const [filter, setFilter] = useState("全部");
  const [search, setSearch] = useState("");

  const filtered = HEXAGRAM_DATA.filter((h) => {
    if (filter !== "全部" && h.upperTrigram !== filter && h.lowerTrigram !== filter) {
      return false;
    }
    if (search && !h.name.includes(search) && !h.fullName.includes(search)) {
      return false;
    }
    return true;
  });

  return (
    <main className="relative min-h-screen px-4 py-8">
      <ParticleBackground count={30} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <h1
          className="text-3xl md:text-4xl font-bold text-center mb-2 text-text-gold"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          六十四卦
        </h1>
        <p className="text-text-secondary text-center mb-8 text-sm">
          周文王演六十四卦，穷天地之变化
        </p>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索卦名..."
            className="w-48 px-4 py-2 bg-bg-secondary border border-text-secondary/20
              rounded-lg text-text-primary text-sm text-center
              focus:border-accent focus:outline-none transition-colors"
          />
          <div className="flex flex-wrap gap-2 justify-center">
            {TRIGRAM_FILTER.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1 rounded-full text-xs transition-all ${
                  filter === t
                    ? "bg-accent/20 border border-accent/50 text-accent"
                    : "bg-bg-secondary/50 border border-text-secondary/10 text-text-secondary hover:border-accent/30"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
          {filtered.map((h) => (
            <Link
              key={h.number}
              href={`/result?lines=${getDefaultLines(h.number)}`}
              className="group flex flex-col items-center gap-1 p-3 rounded-xl
                bg-bg-secondary/30 border border-text-secondary/10
                hover:border-accent/40 hover:bg-accent/5
                transition-all duration-300"
            >
              <span className="text-2xl md:text-3xl opacity-60 group-hover:opacity-100 transition-opacity">
                {h.symbol}
              </span>
              <span
                className="text-sm text-text-gold font-medium"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                {h.name}
              </span>
              <span className="text-[10px] text-text-secondary/60">
                {h.upperTrigram}{h.lowerTrigram}
              </span>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-text-secondary py-12">未找到匹配的卦象</p>
        )}
      </div>
    </main>
  );
}

/** Generate default stable lines (no moving lines) for a given King Wen number */
function getDefaultLines(kingWenNumber: number): string {
  const data = HEXAGRAM_DATA.find((h) => h.number === kingWenNumber);
  if (!data) return "7,7,7,7,7,7";

  const TRIGRAM_LINES: Record<string, [number, number, number]> = {
    "乾": [7, 7, 7],
    "兑": [7, 7, 8],
    "离": [7, 8, 7],
    "震": [7, 8, 8],
    "巽": [8, 7, 7],
    "坎": [8, 7, 8],
    "艮": [8, 8, 7],
    "坤": [8, 8, 8],
  };

  const lower = TRIGRAM_LINES[data.lowerTrigram] || [7, 7, 7];
  const upper = TRIGRAM_LINES[data.upperTrigram] || [7, 7, 7];
  return [...lower, ...upper].join(",");
}
