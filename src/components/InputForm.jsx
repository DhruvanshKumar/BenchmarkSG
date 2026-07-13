import React from "react";
import { ScanLine } from "lucide-react";
import { REPO } from "../data/repository";
import { inputCls } from "../styles/classNames";
import Chip from "./Chip";
import GlassCard from "./GlassCard";
import BackRow from "./BackRow";
import Field from "./Field";

export default function InputForm({ mode, productKey, form, setForm, onBack, onSubmit }) {
  const p = REPO[mode][productKey];
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const isFx = productKey === "fxMargin";
  const isRemit = productKey === "remittance";
  const isRateOnly = [
    "overdraft",
    "loan3m",
    "mortgage20yFixed",
    "mortgage20yFloating",
    "personalLoan5y",
  ].includes(productKey);
  const isTransfer = productKey === "crossBorderTransfer";

  const ready =
    (isFx && form.pair && form.yourMargin && form.volume) ||
    (isRemit && form.corridor && form.yourFee && form.yourFxMargin && form.volume) ||
    (isRateOnly && form.yourRate && form.principal) ||
    (isTransfer && form.yourFee && form.volume);

  return (
    <section className="py-16">
      <BackRow onBack={onBack} label="Change product" />
      <Chip>Step 3 of 3</Chip>
      <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">{p.title}</h2>
      <p className="mt-2 text-sm text-neutral-500">
        We never ask which bank you use — just what you're paying now. We benchmark it against
        the anonymized panel.
      </p>

      <GlassCard className="mt-8 p-6 md:p-8 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {isFx && (
            <>
              <Field label="Currency pair">
                <select className={inputCls} value={form.pair || ""} onChange={(e) => set("pair", e.target.value)}>
                  <option value="">Select pair</option>
                  {Object.keys(p.pairs).map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </Field>
              <Field label="Your FX margin (%)" hint="Margin over interbank mid-rate you're currently charged">
                <input
                  className={inputCls}
                  type="number"
                  step="0.01"
                  placeholder="e.g. 1.5"
                  value={form.yourMargin || ""}
                  onChange={(e) => set("yourMargin", e.target.value)}
                />
              </Field>
              <Field label="Annual FX volume ($ equivalent)">
                <input
                  className={inputCls}
                  type="number"
                  placeholder="e.g. 500000"
                  value={form.volume || ""}
                  onChange={(e) => set("volume", e.target.value)}
                />
              </Field>
            </>
          )}

          {isRemit && (
            <>
              <Field label="Remittance corridor">
                <select className={inputCls} value={form.corridor || ""} onChange={(e) => set("corridor", e.target.value)}>
                  <option value="">Select corridor</option>
                  {Object.keys(p.corridors).map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </Field>
              <Field label="Your transfer fee (%)">
                <input
                  className={inputCls}
                  type="number"
                  step="0.01"
                  placeholder="e.g. 0.9"
                  value={form.yourFee || ""}
                  onChange={(e) => set("yourFee", e.target.value)}
                />
              </Field>
              <Field label="Your FX margin (%)">
                <input
                  className={inputCls}
                  type="number"
                  step="0.01"
                  placeholder="e.g. 1.4"
                  value={form.yourFxMargin || ""}
                  onChange={(e) => set("yourFxMargin", e.target.value)}
                />
              </Field>
              <Field label="Annual remittance volume ($ equivalent)">
                <input
                  className={inputCls}
                  type="number"
                  placeholder="e.g. 24000"
                  value={form.volume || ""}
                  onChange={(e) => set("volume", e.target.value)}
                />
              </Field>
            </>
          )}

          {isRateOnly && (
            <>
              <Field label="Your current rate (% p.a.)">
                <input
                  className={inputCls}
                  type="number"
                  step="0.01"
                  placeholder="e.g. 7.8"
                  value={form.yourRate || ""}
                  onChange={(e) => set("yourRate", e.target.value)}
                />
              </Field>
              <Field label={productKey.includes("mortgage") ? "Outstanding loan amount" : "Principal / average balance"}>
                <input
                  className={inputCls}
                  type="number"
                  placeholder="e.g. 500000"
                  value={form.principal || ""}
                  onChange={(e) => set("principal", e.target.value)}
                />
              </Field>
            </>
          )}

          {isTransfer && (
            <>
              <Field label="Your total transfer fee (%)" hint="Combined initiation + intermediary + beneficiary-end">
                <input
                  className={inputCls}
                  type="number"
                  step="0.01"
                  placeholder="e.g. 0.8"
                  value={form.yourFee || ""}
                  onChange={(e) => set("yourFee", e.target.value)}
                />
              </Field>
              <Field label="Annual transfer volume ($ equivalent)">
                <input
                  className={inputCls}
                  type="number"
                  placeholder="e.g. 1200000"
                  value={form.volume || ""}
                  onChange={(e) => set("volume", e.target.value)}
                />
              </Field>
            </>
          )}
        </div>
      </GlassCard>

      <button
        disabled={!ready}
        onClick={onSubmit}
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 disabled:from-neutral-800 disabled:to-neutral-800 disabled:text-neutral-600 text-neutral-950 font-semibold text-sm px-6 py-3.5 transition-colors"
      >
        Run diagnostic <ScanLine className="w-4 h-4" />
      </button>
    </section>
  );
}
