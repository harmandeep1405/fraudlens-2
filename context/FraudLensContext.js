"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { evaluate, defaultRules } from "../lib/rules";
import { formatMoney } from "../lib/format";

// One place for the state that several pages share: the loaded transactions,
// the active rules, the review decisions and the display currency.
const FraudLensContext = createContext(null);

const RATES_URL = "https://api.frankfurter.dev/v1/latest?base=CAD&symbols=USD,EUR,GBP";

function reviewReducer(state, action) {
  switch (action.type) {
    case "set":
      return { ...state, [action.id]: action.status };
    case "clear": {
      const next = { ...state };
      delete next[action.id];
      return next;
    }
    default:
      return state;
  }
}

export function FraudLensProvider({ children }) {
  const [data, setData] = useState({ status: "loading", transactions: [], error: "" });
  const [reloadKey, setReloadKey] = useState(0);
  const [rules, setRules] = useState(defaultRules);
  const [reviews, dispatch] = useReducer(reviewReducer, {});
  const [currency, setCurrency] = useState("CAD");
  const [rates, setRates] = useState({ CAD: 1 });
  const [ratesStatus, setRatesStatus] = useState("loading");

  // Load the transactions from our own route handler (/api/transactions).
  useEffect(() => {
    const controller = new AbortController();
    setData((d) => ({ ...d, status: "loading", error: "" }));
    fetch("/api/transactions", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("The server answered with status " + res.status + ".");
        return res.json();
      })
      .then((json) => setData({ status: "ready", transactions: json.transactions, error: "" }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setData({ status: "error", transactions: [], error: err.message || "Check your connection and try again." });
      });
    return () => controller.abort();
  }, [reloadKey]);

  // Load live exchange rates from Frankfurter. If it fails the app keeps working in CAD.
  useEffect(() => {
    const controller = new AbortController();
    fetch(RATES_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("rates unavailable");
        return res.json();
      })
      .then((json) => {
        setRates({ CAD: 1, ...json.rates });
        setRatesStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setRatesStatus("unavailable");
      });
    return () => controller.abort();
  }, []);

  // Derived data is memoised so it only recalculates when its inputs change.
  const evaluated = useMemo(() => evaluate(data.transactions, rules), [data.transactions, rules]);
  const flagged = useMemo(() => evaluated.filter((t) => t.flags.length > 0), [evaluated]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);
  const setReview = useCallback((id, status) => dispatch({ type: "set", id, status }), []);
  const clearReview = useCallback((id) => dispatch({ type: "clear", id }), []);
  const format = useCallback((amount) => formatMoney(amount, currency, rates), [currency, rates]);

  const value = useMemo(
    () => ({
      status: data.status,
      error: data.error,
      reload,
      evaluated,
      flagged,
      rules,
      setRules,
      reviews,
      setReview,
      clearReview,
      currency,
      setCurrency,
      rates,
      ratesStatus,
      format,
    }),
    [data.status, data.error, reload, evaluated, flagged, rules, reviews, setReview, clearReview, currency, rates, ratesStatus, format]
  );

  return <FraudLensContext.Provider value={value}>{children}</FraudLensContext.Provider>;
}

export function useFraudLens() {
  const ctx = useContext(FraudLensContext);
  if (!ctx) throw new Error("useFraudLens must be used inside <FraudLensProvider>.");
  return ctx;
}
