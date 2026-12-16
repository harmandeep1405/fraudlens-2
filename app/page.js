"use client";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import StatCard from "../components/StatCard";
import TransactionTable from "../components/TransactionTable";
import DataState from "../components/DataState";
import { useFraudLens } from "../context/FraudLensContext";

// Code splitting: the chart is only downloaded when the Dashboard needs it.
const FlagChart = dynamic(() => import("../components/FlagChart"), {
  loading: () => <p className="status" role="status">Loading chart…</p>,
});

function DashboardContent() {
  const { evaluated, flagged, reviews, format } = useFraudLens();
  const [sortBy, setSortBy] = useState("amount"); // interactive element: sort toggle

  const flaggedTotal = useMemo(() => flagged.reduce((sum, t) => sum + t.amount, 0), [flagged]);
  const awaiting = flagged.filter((t) => !reviews[t.id]).length;

  const top = useMemo(
    () =>
      [...flagged]
        .sort((a, b) => (sortBy === "amount" ? b.amount - a.amount : b.date.localeCompare(a.date) || b.id - a.id))
        .slice(0, 8),
    [flagged, sortBy]
  );

  return (
    <>
      <div className="stats">
        <StatCard label="Transactions" value={evaluated.length} />
        <StatCard label="Flagged" value={flagged.length} />
        <StatCard label="Flag rate" value={((flagged.length / (evaluated.length || 1)) * 100).toFixed(0) + "%"} />
        <StatCard label="Flagged amount" value={format(flaggedTotal)} />
        <StatCard label="Awaiting review" value={awaiting} />
      </div>

      <FlagChart rows={flagged} />

      <div className="toolbar">
        <h2>Top flagged transactions</h2>
        <div className="toggle" role="group" aria-label="Sort flagged transactions">
          <button className={sortBy === "amount" ? "on" : ""} aria-pressed={sortBy === "amount"} onClick={() => setSortBy("amount")}>Largest first</button>
          <button className={sortBy === "date" ? "on" : ""} aria-pressed={sortBy === "date"} onClick={() => setSortBy("date")}>Newest first</button>
        </div>
      </div>
      <TransactionTable rows={top} showActions />
    </>
  );
}

export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <p className="lead">A quick view of what the current rules flag in the sample data.</p>
      <DataState>
        <DashboardContent />
      </DataState>
    </>
  );
}
