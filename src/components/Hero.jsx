import React from "react";
import { ArrowRight, Globe2, Landmark, ShieldCheck, AlertTriangle } from "lucide-react";
import Chip from "./Chip";
import GlassCard from "./GlassCard";

export default function Hero({ onStart }) {
  const features = [
    { icon: Globe2, label: "Cross-border transfers & FX margins" },
    { icon: Landmark, label: "Overdraft, loans & mortgages" },
    { icon: ShieldCheck, label: "Anonymous — your bank is never named" },
  ];

  return (
    <section className="pt-10 md:pt-16 pb-16">
      <Chip tone="rose">
        <AlertTriangle className="w-3.5 h-3.5" /> Diagnostic, not a dashboard
      </Chip>

      <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight leading-[1.08]">
        Your bank's been
        <br />
        overcharging you.
      </h1>

      <p className="mt-6 max-w-lg text-neutral-400 text-base md:text-lg">
        BenchmarkSG runs a fee autopsy on your loans, FX, and cash — in under a minute, without
        ever naming your bank — and hands you the leverage to make them match the market.
      </p>

      <div className="mt-10 max-w-xl">
        <button
          onClick={onStart}
          className="w-full flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl pl-6 pr-2 py-2.5 hover:border-amber-400/40 transition-colors gold-pulse"
        >
          <span className="font-mono text-sm text-neutral-500 text-left">
            Business or individual — start your fee diagnostic
          </span>
          <span className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 text-neutral-950 font-semibold text-sm px-5 py-3 whitespace-nowrap">
            Diagnose <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>

      <div className="mt-8 max-w-xl">
        <GlassCard className="px-4 py-2.5 overflow-hidden">
          <div className="font-mono text-[11px] text-neutral-500 whitespace-nowrap">
            ● an SME found a 0.9% hidden FX spread &nbsp;·&nbsp; a mortgage quote sat 0.4pp above
            market best &nbsp;·&nbsp; a remittance corridor showed a 1.1% combined markup
          </div>
        </GlassCard>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <GlassCard key={i} className="p-4 flex items-center gap-3">
            <f.icon className="w-5 h-5 text-amber-300 shrink-0" />
            <span className="text-sm text-neutral-400">{f.label}</span>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
