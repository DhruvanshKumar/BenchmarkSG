import React from "react";
import { ChevronRight } from "lucide-react";
import GlassCard from "./GlassCard";

export default function ModeCard({ icon: Icon, title, desc, onClick }) {
  return (
    <button onClick={onClick} className="text-left group">
      <GlassCard className="p-6 group-hover:border-amber-400/40 group-hover:bg-white/[0.05] transition-colors">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300/20 to-amber-500/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-amber-300" />
        </div>
        <div className="mt-4 text-xl font-bold">{title}</div>
        <div className="mt-2 text-sm text-neutral-500">{desc}</div>
        <div className="mt-5 flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-neutral-600 group-hover:text-amber-300">
          Select <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </GlassCard>
    </button>
  );
}
