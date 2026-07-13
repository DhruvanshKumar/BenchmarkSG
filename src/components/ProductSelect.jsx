import React from "react";
import { Percent } from "lucide-react";
import { REPO } from "../data/repository";
import Chip from "./Chip";
import GlassCard from "./GlassCard";
import BackRow from "./BackRow";

export default function ProductSelect({ mode, onPick, onBack }) {
  const products = Object.entries(REPO[mode]);

  return (
    <section className="py-16">
      <BackRow onBack={onBack} label="Change mode" />
      <Chip>Step 2 of 3</Chip>
      <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">What are we benchmarking?</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {products.map(([key, p]) => (
          <button key={key} onClick={() => onPick(key)} className="text-left group">
            <GlassCard className="p-6 group-hover:border-amber-400/40 group-hover:bg-white/[0.05] transition-colors">
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold">{p.title}</div>
                <Percent className="w-4 h-4 text-neutral-600 group-hover:text-amber-300" />
              </div>
              <div className="mt-2 text-xs font-mono text-neutral-500">{p.unit}</div>
              <div className="mt-3 text-sm text-neutral-500">{p.note}</div>
            </GlassCard>
          </button>
        ))}
      </div>
    </section>
  );
}
