import React from "react";
import { Gem } from "lucide-react";

export default function Wordmark() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center">
        <Gem className="w-4 h-4 text-neutral-950" />
      </div>
      <span className="font-bold text-[15px] tracking-tight">
        Benchmark<span className="text-amber-300">SG</span>
      </span>
    </div>
  );
}
