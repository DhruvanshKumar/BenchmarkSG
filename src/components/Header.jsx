import React from "react";
import { Home } from "lucide-react";
import Wordmark from "./Wordmark";

export default function Header({ onGoHome, step }) {
  return (
    <header className="max-w-5xl mx-auto px-5 md:px-8 pt-7 pb-4 flex items-center justify-between">
      <Wordmark />
      <div className="flex items-center gap-3">
        {step !== "hero" && (
          <span className="font-mono text-[11px] tracking-widest uppercase text-neutral-600 hidden sm:block">
            No personal data stored
          </span>
        )}
        {step !== "hero" && (
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 hover:border-amber-400/40 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-neutral-400 hover:text-amber-300 transition-colors"
          >
            <Home className="w-3.5 h-3.5" /> Home
          </button>
        )}
      </div>
    </header>
  );
}
