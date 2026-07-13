import React from "react";
import { ShieldCheck, Lock, Mail } from "lucide-react";
import { NEGOTIATOR_FEE_PCT } from "../data/repository";
import { fmtMoney } from "../utils/calc";
import { inputCls } from "../styles/classNames";
import Chip from "./Chip";
import GlassCard from "./GlassCard";
import BackRow from "./BackRow";
import Field from "./Field";
import Row from "./Row";

export default function Negotiator({ result, email, setEmail, onBack, onActivate }) {
  const fee = result.savings * (NEGOTIATOR_FEE_PCT / 100);
  const net = result.savings - fee;
  const valid = /\S+@\S+\.\S+/.test(email);

  return (
    <section className="py-16 max-w-xl">
      <BackRow onBack={onBack} label="Back to results" />
      <Chip tone="rose">
        <Lock className="w-3.5 h-3.5" /> No obligation until you say go
      </Chip>
      <h2 className="mt-4 text-3xl font-bold tracking-tight">Activate the negotiator</h2>
      <p className="mt-3 text-sm text-neutral-400">
        We take your anonymized diagnostic snapshot — no bank name, no personal identifiers — and
        negotiate on your behalf using the panel data as leverage.
      </p>

      <GlassCard className="mt-8 p-6 space-y-3 font-mono text-sm">
        <Row label="Estimated annual savings" value={`$${fmtMoney(result.savings)}`} />
        <Row label={`Success fee (${NEGOTIATOR_FEE_PCT}% of savings)`} value={`$${fmtMoney(fee)}`} tone="rose" />
        <Row label="You keep" value={`$${fmtMoney(net)}`} tone="emerald" />
        <div className="pt-2 text-xs text-neutral-600">
          Fee only applies if a better rate is actually secured. No savings, no fee.
        </div>
      </GlassCard>

      <div className="mt-8">
        <Field label="Email to activate">
          <div className="relative">
            <Mail className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              className={inputCls + " pl-11"}
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </Field>
      </div>

      <button
        disabled={!valid}
        onClick={onActivate}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 disabled:from-neutral-800 disabled:to-neutral-800 disabled:text-neutral-600 text-neutral-950 font-semibold text-sm px-6 py-3.5"
      >
        Activate my negotiation shield <ShieldCheck className="w-4 h-4" />
      </button>

      <div className="mt-4 text-xs text-neutral-600">
        We don't keep your statements or identifying details — only the transactional snapshot
        above and this email.
      </div>
    </section>
  );
}
