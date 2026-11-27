// Small formatting helpers: money, discount math and verdict labels. The
// discount is always computed from the two prices, never stored.

export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function moneyFull(amount) {
  return "$" + amount.toFixed(2);
}

export function discountPercent(deal) {
  if (deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savings(deal) {
  return deal.usual - deal.sale;
}

export const VERDICTS = {
  low: { label: "All-time low", note: "Lowest price we could verify" },
  strong: { label: "Strong deal", note: "A real cut under the usual price" },
  routine: { label: "Routine sale", note: "A normal sale price, not a standout" },
};

export function verdictLabel(code) {
  return (VERDICTS[code] || VERDICTS.routine).label;
}

export function verdictRank(code) {
  if (code === "low") return 0;
  if (code === "strong") return 1;
  return 2;
}
