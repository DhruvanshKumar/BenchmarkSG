import React, { useState, useEffect, useRef } from "react";
import { fmtMoney } from "../utils/calc";

// Odometer-style count-up number — the app's one signature motion element.
export default function Readout({ value, prefix = "", className = "" }) {
  const [display, setDisplay] = useState(0);
  const frame = useRef(null);

  useEffect(() => {
    const start = performance.now();
    const duration = 1000;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [value]);

  return (
    <span className={"font-mono tabular-nums " + className}>
      {prefix}
      {fmtMoney(display)}
    </span>
  );
}
