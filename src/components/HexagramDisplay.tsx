"use client";

import { isMovingLine } from "@/lib/divination";
import type { LineValue } from "@/data/hexagrams";

interface HexagramDisplayProps {
  lines: LineValue[];
  showAnimation?: boolean;
  animationDelay?: number;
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
  const y = (5 - index) * 24;

  return (
    <g
      style={{
        animation: animate
          ? `line-appear 0.4s ease-out ${delay}ms both`
          : undefined,
      }}
    >
      {yang ? (
        <rect
          x={10} y={y} width={100} height={8} rx={2}
          className={moving ? "fill-accent-cyan" : "fill-accent"}
          style={
            moving
              ? { animation: "glow-pulse 2s ease-in-out infinite" }
              : { filter: "drop-shadow(0 0 3px var(--color-accent))" }
          }
        />
      ) : (
        <>
          <rect
            x={10} y={y} width={44} height={8} rx={2}
            className={moving ? "fill-accent-cyan" : "fill-accent"}
            style={
              moving
                ? { animation: "glow-pulse 2s ease-in-out infinite" }
                : { filter: "drop-shadow(0 0 3px var(--color-accent))" }
            }
          />
          <rect
            x={66} y={y} width={44} height={8} rx={2}
            className={moving ? "fill-accent-cyan" : "fill-accent"}
            style={
              moving
                ? { animation: "glow-pulse 2s ease-in-out infinite" }
                : { filter: "drop-shadow(0 0 3px var(--color-accent))" }
            }
          />
        </>
      )}
      {moving && (
        <circle
          cx={118} cy={y + 4} r={3}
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
