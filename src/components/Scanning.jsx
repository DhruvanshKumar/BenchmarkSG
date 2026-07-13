import React from "react";
import GlassCard from "./GlassCard";

export default function Scanning() {
  return (
    <section className="py-24 flex flex-col items-center text-center">
      <GlassCard className="relative w-full max-w-md h-40 overflow-hidden">
        <div className="absolute left-0 right-0 h-0.5 bg-amber-300/80 shadow-[0_0_20px_4px_rgba(242,197,101,0.5)] scanline" />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-neutral-600">
          matching against repository panel…
        </div>
      </GlassCard>
      <div className="mt-6 font-mono text-sm text-neutral-500 uppercase tracking-widest">Diagnosing</div>
    </section>
  );
}
