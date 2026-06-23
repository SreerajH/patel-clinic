"use client";

import { motion, useReducedMotion } from "framer-motion";
import { vitals } from "@/lib/clinic";

const R = 52;
const STROKE = 7;
const CIRC = 2 * Math.PI * R;

function Ring({
  value,
  label,
  index,
  reduce,
}: {
  value: number;
  label: string;
  index: number;
  reduce: boolean | null;
}) {
  const offset = CIRC * (1 - value);
  const pct = Math.round(value * 100);

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 128 128"
        className="h-[88px] w-[88px] sm:h-[104px] sm:w-[104px]"
        role="img"
        aria-label={`${label}: monitored`}
      >
        <circle
          className="ring-track"
          cx="64"
          cy="64"
          r={R}
          fill="none"
          strokeWidth={STROKE}
        />
        <motion.circle
          className="ring-fill"
          cx="64"
          cy="64"
          r={R}
          fill="none"
          stroke="var(--vital)"
          strokeWidth={STROKE}
          strokeDasharray={CIRC}
          initial={{ strokeDashoffset: reduce ? offset : CIRC }}
          animate={{ strokeDashoffset: offset }}
          transition={{
            duration: reduce ? 0 : 1.1,
            ease: [0.22, 1, 0.36, 1],
            delay: reduce ? 0 : 0.5 + index * 0.22,
          }}
        />
        <text
          x="64"
          y="62"
          textAnchor="middle"
          className="fill-teal font-mono"
          style={{ fontSize: "21px", fontWeight: 700 }}
        >
          {pct}
        </text>
        <text
          x="64"
          y="80"
          textAnchor="middle"
          className="fill-muted font-mono"
          style={{ fontSize: "9px", letterSpacing: "1.5px" }}
        >
          IN RANGE
        </text>
      </svg>
      <span className="mt-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-teal">
        {label}
      </span>
    </div>
  );
}

export default function VitalsRings() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div className="rounded-card border border-line bg-paper/80 p-6 shadow-soft backdrop-blur-sm sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <span className="mono-label">{"// live monitoring"}</span>
          <span className="flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-vital-d">
            <span className="h-1.5 w-1.5 rounded-full bg-vital animate-breathe" />
            tracking
          </span>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          {vitals.map((v, i) => (
            <Ring
              key={v.key}
              value={v.value}
              label={v.label}
              index={i}
              reduce={reduce}
            />
          ))}
        </div>
        <div className="mt-6 hair pt-4">
          <p className="font-mono text-[0.66rem] leading-relaxed text-muted">
            Diabetes · Thyroid · BP · Kidney — reviewed at every visit, not just
            once.
          </p>
        </div>
      </div>
    </div>
  );
}
