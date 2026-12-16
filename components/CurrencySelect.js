"use client";
import { useFraudLens } from "../context/FraudLensContext";

export default function CurrencySelect() {
  const { currency, setCurrency, rates, ratesStatus } = useFraudLens();
  const codes = Object.keys(rates);
  const title =
    ratesStatus === "unavailable" ? "Live exchange rates are unavailable, so amounts stay in CAD."
    : ratesStatus === "loading" ? "Loading exchange rates…"
    : "Amounts are converted using Frankfurter exchange rates.";
  return (
    <label className="currency" title={title}>
      Currency
      <select value={currency} onChange={(e) => setCurrency(e.target.value)} disabled={codes.length < 2}>
        {codes.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </label>
  );
}
