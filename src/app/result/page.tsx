"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { resolveHexagram, getChangedLine } from "@/lib/divination";
import { getHexagramData, type LineValue } from "@/data/hexagrams";
import HexagramDisplay from "@/components/HexagramDisplay";
import ResultDetail from "@/components/ResultDetail";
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

      <ResultDetail data={data} lines={lines} changedData={changedData} />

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
