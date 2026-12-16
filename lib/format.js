// All stored amounts are in CAD. This converts for display using the fetched rates.
export function formatMoney(amountCad, currency = "CAD", rates = { CAD: 1 }) {
  const rate = rates[currency];
  const code = rate ? currency : "CAD";
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: code }).format(amountCad * (rate || 1));
}
