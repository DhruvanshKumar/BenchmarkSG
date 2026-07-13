// ---------------------------------------------------------------------------
// DUMMY REPOSITORY DATA (illustrative only — not real bank pricing)
// All figures are annualized % unless stated. "best/median/worst" simulate
// a crowdsourced panel distribution the tool benchmarks a user against.
// ---------------------------------------------------------------------------
export const REPO = {
  business: {
    crossBorderTransfer: {
      title: "Cross-Border Funds Transfer",
      unit: "% of transfer value",
      note: "Combined initiation + intermediary + beneficiary-end fees",
      best: 0.15, median: 0.55, worst: 1.2,
    },
    fxMargin: {
      title: "FX Conversion Margin",
      unit: "% margin over interbank mid-rate",
      note: "Panel across SGD & USD vs. major currencies",
      pairs: {
        "SGD → USD": { best: 0.4, median: 1.1, worst: 2.2 },
        "SGD → EUR": { best: 0.5, median: 1.3, worst: 2.4 },
        "SGD → GBP": { best: 0.5, median: 1.3, worst: 2.5 },
        "SGD → AUD": { best: 0.45, median: 1.2, worst: 2.3 },
        "SGD → JPY": { best: 0.6, median: 1.4, worst: 2.6 },
        "USD → EUR": { best: 0.35, median: 1.0, worst: 2.0 },
        "USD → GBP": { best: 0.4, median: 1.05, worst: 2.1 },
        "USD → CNY": { best: 0.5, median: 1.2, worst: 2.4 },
        "USD → INR": { best: 0.55, median: 1.25, worst: 2.5 },
      },
    },
    overdraft: {
      title: "Overdraft Interest Rate",
      unit: "% p.a.",
      note: "Secured SME overdraft facilities",
      best: 5.8, median: 7.5, worst: 9.8,
    },
    loan3m: {
      title: "3-Month Working Capital Loan",
      unit: "% p.a.",
      note: "Short-tenor unsecured/secured trade finance",
      best: 5.2, median: 6.8, worst: 8.9,
    },
  },
  individual: {
    mortgage20yFixed: {
      title: "20-Year Fixed Mortgage",
      unit: "% p.a.",
      note: "Panel skews toward disclosed 'card rates' — actual offers vary with credit profile",
      best: 3.35, median: 3.75, worst: 4.25,
    },
    mortgage20yFloating: {
      title: "20-Year Floating Mortgage",
      unit: "% p.a. all-in (spread over 3M SORA, benchmark ≈3.6%)",
      note: "Shown as all-in rate for comparability",
      best: 4.0, median: 4.35, worst: 4.9,
    },
    personalLoan5y: {
      title: "5-Year Personal Loan",
      unit: "% p.a. effective rate",
      note: "Effective rate varies heavily by credit history",
      best: 5.5, median: 7.9, worst: 11.5,
    },
    remittance: {
      title: "International Remittance",
      unit: "combined fee + FX margin, %",
      note: "Fee and FX margin benchmarked separately, shown combined",
      corridors: {
        "India (INR)": { feeBest: 0.2, feeMedian: 0.5, feeWorst: 1.0, fxBest: 0.3, fxMedian: 0.9, fxWorst: 1.8 },
        "Philippines (PHP)": { feeBest: 0.3, feeMedian: 0.6, feeWorst: 1.1, fxBest: 0.4, fxMedian: 1.0, fxWorst: 2.0 },
        "Bangladesh (BDT)": { feeBest: 0.3, feeMedian: 0.7, feeWorst: 1.3, fxBest: 0.5, fxMedian: 1.1, fxWorst: 2.2 },
        "Pakistan (PKR)": { feeBest: 0.35, feeMedian: 0.75, feeWorst: 1.4, fxBest: 0.5, fxMedian: 1.2, fxWorst: 2.3 },
        "China (CNY)": { feeBest: 0.25, feeMedian: 0.6, feeWorst: 1.2, fxBest: 0.35, fxMedian: 0.95, fxWorst: 1.9 },
      },
    },
  },
};

// % of first-year savings the negotiator takes as a success fee — no savings, no fee.
export const NEGOTIATOR_FEE_PCT = 20;
