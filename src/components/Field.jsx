import React from "react";

export default function Field({ label, children, hint }) {
  return (
    <label className="block">
      <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 mb-2">{label}</div>
      {children}
      {hint && <div className="mt-1 text-xs text-neutral-600">{hint}</div>}
    </label>
  );
}
