import React from "react";

const TONE_MAP = {
  gold: "text-amber-300 border-amber-400/30 bg-amber-400/5",
  emerald: "text-emerald-300 border-emerald-400/30 bg-emerald-400/5",
  rose: "text-rose-300 border-rose-400/30 bg-rose-400/5",
};

export default function Chip({ children, tone = "gold" }) {
  return (
    <div
      className={
        "inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase border rounded-full px-3.5 py-1.5 " +
        TONE_MAP[tone]
      }
    >
      {children}
    </div>
  );
}
