import React from "react";
import { CheckCircle2, Home } from "lucide-react";

export default function Confirmed({ email, onGoHome }) {
  return (
    <section className="py-24 text-center">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-amber-300/20 to-amber-500/10 flex items-center justify-center">
        <CheckCircle2 className="w-7 h-7 text-amber-300" />
      </div>
      <h2 className="mt-6 text-3xl font-bold tracking-tight">You're on the list.</h2>
      <p className="mt-3 text-neutral-500 max-w-md mx-auto">
        We'll reach out to <span className="text-neutral-200">{email}</span> to start the
        negotiation using your anonymized diagnostic snapshot. No bank details, no personal data
        stored beyond this.
      </p>
      <button
        onClick={onGoHome}
        className="mt-10 inline-flex items-center gap-2 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.03] px-6 py-3 font-mono text-xs uppercase tracking-widest"
      >
        <Home className="w-3.5 h-3.5" /> Back to home
      </button>
    </section>
  );
}
