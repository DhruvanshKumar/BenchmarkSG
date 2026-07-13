import React from "react";

export default function BackRow({ onBack, label }) {
  return (
    <button
      onClick={onBack}
      className="mb-6 font-mono text-xs uppercase tracking-widest text-neutral-600 hover:text-neutral-300"
    >
      ← {label}
    </button>
  );
}
