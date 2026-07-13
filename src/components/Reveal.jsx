import React from "react";
import { ArrowRight, CheckCircle2, Copy, FileDown } from "lucide-react";
import { fmtMoney } from "../utils/calc";
import Chip from "./Chip";
import GlassCard from "./GlassCard";
import Readout from "./Readout";

export default function Reveal({
  result,
  onNegotiate,
  copyState,
  setCopyState,
  reportState,
  setReportState,
}) {
  const { yourAnnualCost, bestAnnualCost, medianAnnualCost, savings, savingsPct, label, unit } = result;

  async function copyShareText() {
    const text = `My institution was quietly charging a ${savingsPct.toFixed(
      1
    )}% loyalty penalty on ${label}. I ran the BenchmarkSG fee autopsy and found it in under a minute. Check yours: [link]`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("manual");
    }
  }

  function fakeDownload() {
    setReportState("generating");
    setTimeout(() => setReportState("ready"), 1000);
  }

  return (
    <section className="py-16">
      <Chip tone="emerald">
        <CheckCircle2 className="w-3.5 h-3.5" /> Diagnostic complete
      </Chip>
      <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight">{label}</h2>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="p-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-rose-300">Your institution</div>
          <div className="mt-4 text-3xl font-bold font-mono text-rose-200">
            <Readout value={yourAnnualCost} prefix="$" />
          </div>
          <div className="mt-2 text-xs text-neutral-500">estimated annual cost, {unit}</div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-300">Market best (panel)</div>
          <div className="mt-4 text-3xl font-bold font-mono text-emerald-200">
            <Readout value={bestAnnualCost} prefix="$" />
          </div>
          <div className="mt-2 text-xs text-neutral-500">median: ${fmtMoney(medianAnnualCost)}</div>
        </GlassCard>

        {/* Signature "membership card" reveal — the one bold visual moment */}
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-amber-300/60 via-amber-500/20 to-transparent md:scale-105">
          <div className="rounded-3xl bg-[#0D0D11] p-6 h-full">
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-300">Hidden overcharge found</div>
            <div className="mt-4 text-4xl font-bold font-mono text-white">
              <Readout value={savings} prefix="$" />
            </div>
            <div className="mt-2 text-xs text-neutral-500">≈ {savingsPct.toFixed(1)}% loyalty penalty, annualized</div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={fakeDownload}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.03] px-5 py-3 font-mono text-xs uppercase tracking-widest"
        >
          <FileDown className="w-4 h-4" />
          {reportState === "idle" && "Download negotiation ammo"}
          {reportState === "generating" && "Generating report…"}
          {reportState === "ready" && "Report ready (demo)"}
        </button>
        <button
          onClick={copyShareText}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.03] px-5 py-3 font-mono text-xs uppercase tracking-widest"
        >
          <Copy className="w-4 h-4" />
          {copyState === "copied" ? "Copied to clipboard" : "Copy anonymized share text"}
        </button>
      </div>

      <GlassCard className="mt-10 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="font-bold text-lg">Want someone to actually go get this back?</div>
          <div className="text-sm text-neutral-500 mt-1">
            Free to see your savings. If you go further, our negotiator only gets paid out of what
            they save you.
          </div>
        </div>
        <button
          onClick={onNegotiate}
          className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 text-neutral-950 font-semibold text-sm px-6 py-3"
        >
          Activate negotiator <ArrowRight className="w-4 h-4" />
        </button>
      </GlassCard>
    </section>
  );
}
