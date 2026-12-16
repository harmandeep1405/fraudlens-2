"use client";
import { useDeferredValue, useMemo, useState } from "react";
import SearchBar from "../../components/SearchBar";
import TransactionTable from "../../components/TransactionTable";
import DataState from "../../components/DataState";
import { useFraudLens } from "../../context/FraudLensContext";

const VIEWS = [
  { value: "all", label: "All transactions" },
  { value: "flagged", label: "Flagged only" },
  { value: "pending", label: "Flagged, awaiting review" },
  { value: "confirmed", label: "Confirmed fraud" },
  { value: "dismissed", label: "Dismissed" },
];

function TransactionsContent() {
  const { evaluated, reviews } = useFraudLens();
  // State lives here and is passed down to SearchBar and TransactionTable.
  const [query, setQuery] = useState("");
  const [view, setView] = useState("all");

  // The table updates from a deferred copy of the text, so typing stays responsive.
  const deferredQuery = useDeferredValue(query);

  const rows = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return evaluated.filter((t) => {
      const status = reviews[t.id];
      if (view === "flagged" && t.flags.length === 0) return false;
      if (view === "pending" && (t.flags.length === 0 || status)) return false;
      if (view === "confirmed" && status !== "confirmed") return false;
      if (view === "dismissed" && status !== "dismissed") return false;
      return !q || [t.merchant, t.city, t.account].some((s) => s.toLowerCase().includes(q));
    });
  }, [evaluated, reviews, deferredQuery, view]);

  return (
    <>
      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <label className="field">
          Show
          <select value={view} onChange={(e) => setView(e.target.value)}>
            {VIEWS.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
          </select>
        </label>
      </div>
      <p className="count" aria-live="polite">{rows.length} of {evaluated.length} transactions</p>
      <TransactionTable rows={rows} showActions />
    </>
  );
}

export default function TransactionsPage() {
  return (
    <>
      <h1>Transactions</h1>
      <p className="lead">Search every transaction and record a decision on the flagged ones.</p>
      <DataState>
        <TransactionsContent />
      </DataState>
    </>
  );
}
