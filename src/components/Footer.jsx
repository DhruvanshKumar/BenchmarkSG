import React from "react";

export default function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-5 md:px-8 py-14 mt-12 border-t border-white/[0.06]">
      <div className="flex flex-col md:flex-row justify-between gap-4 text-neutral-600 font-mono text-[11px] tracking-wide">
        <div>We don't switch your bank. We make them compete for you.</div>
        <div>We earn only if we save you money. No hidden fees.</div>
      </div>
      <div className="mt-4 text-neutral-700 font-mono text-[11px]">
        Demo build — repository figures are illustrative dummy data for prototyping only.
      </div>
    </footer>
  );
}
