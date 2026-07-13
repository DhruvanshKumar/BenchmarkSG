import React from "react";

export default function Row({ label, value, tone }) {
  const toneCls =
    tone === "rose" ? "text-rose-300" : tone === "emerald" ? "text-emerald-300" : "text-neutral-200";
  return (
    <div className="flex items-center justify-between">
      <span className="text-neutral-500">{label}</span>
      <span className={toneCls}>{value}</span>
    </div>
  );
}
