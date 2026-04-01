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
      <Section title="卦辞" defaultOpen>
        <OriginalText text={data.judgment} />
        <TranslationText text={data.judgmentTranslation} />
      </Section>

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

      <Section title="彖传">
        <OriginalText text={data.tuan} />
        <TranslationText text={data.tuanTranslation} />
      </Section>

      <Section title="象传">
        <OriginalText text={data.image} />
        <TranslationText text={data.imageTranslation} />
      </Section>

      {changedData && (
        <Section title={`变卦：${changedData.fullName}`}>
          <OriginalText text={changedData.judgment} />
          <TranslationText text={changedData.judgmentTranslation} />
        </Section>
      )}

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
