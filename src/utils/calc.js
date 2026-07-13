import { REPO } from "../data/repository";

export function fmtMoney(n) {
  const v = Math.round(n);
  return v.toLocaleString("en-SG");
}

// Turns raw form input + the repository benchmark into a result object
// consumed by the Reveal screen. One branch per product "shape":
// FX-pair, remittance-corridor, transfer-fee, or plain annual rate.
export function computeResult(mode, productKey, form) {
  const p = REPO[mode][productKey];
  const n = (v) => parseFloat(v) || 0;

  if (productKey === "fxMargin") {
    const bench = p.pairs[form.pair];
    const volume = n(form.volume);
    const yourMargin = n(form.yourMargin);
    const yourAnnualCost = volume * (yourMargin / 100);
    const bestAnnualCost = volume * (bench.best / 100);
    const medianAnnualCost = volume * (bench.median / 100);
    return {
      label: `FX Conversion Margin — ${form.pair}`,
      unit: "on annual FX volume",
      yourAnnualCost, bestAnnualCost, medianAnnualCost,
      savings: Math.max(0, yourAnnualCost - bestAnnualCost),
      savingsPct: Math.max(0, yourMargin - bench.best),
    };
  }

  if (productKey === "remittance") {
    const bench = p.corridors[form.corridor];
    const volume = n(form.volume);
    const yourCombined = n(form.yourFee) + n(form.yourFxMargin);
    const bestCombined = bench.feeBest + bench.fxBest;
    const medianCombined = bench.feeMedian + bench.fxMedian;
    const yourAnnualCost = volume * (yourCombined / 100);
    const bestAnnualCost = volume * (bestCombined / 100);
    const medianAnnualCost = volume * (medianCombined / 100);
    return {
      label: `International Remittance — ${form.corridor}`,
      unit: "on annual remittance volume",
      yourAnnualCost, bestAnnualCost, medianAnnualCost,
      savings: Math.max(0, yourAnnualCost - bestAnnualCost),
      savingsPct: Math.max(0, yourCombined - bestCombined),
    };
  }

  if (productKey === "crossBorderTransfer") {
    const volume = n(form.volume);
    const yourFee = n(form.yourFee);
    const yourAnnualCost = volume * (yourFee / 100);
    const bestAnnualCost = volume * (p.best / 100);
    const medianAnnualCost = volume * (p.median / 100);
    return {
      label: "Cross-Border Funds Transfer",
      unit: "on annual transfer volume",
      yourAnnualCost, bestAnnualCost, medianAnnualCost,
      savings: Math.max(0, yourAnnualCost - bestAnnualCost),
      savingsPct: Math.max(0, yourFee - p.best),
    };
  }

  // rate-only products: overdraft, loan3m, mortgage20yFixed/Floating, personalLoan5y
  const principal = n(form.principal);
  const yourRate = n(form.yourRate);
  const yourAnnualCost = principal * (yourRate / 100);
  const bestAnnualCost = principal * (p.best / 100);
  const medianAnnualCost = principal * (p.median / 100);
  return {
    label: p.title,
    unit: "annualized on your balance/principal",
    yourAnnualCost, bestAnnualCost, medianAnnualCost,
    savings: Math.max(0, yourAnnualCost - bestAnnualCost),
    savingsPct: Math.max(0, yourRate - p.best),
  };
}
