"use client";
import dynamic from "next/dynamic";
import StatCard from "../../components/StatCard";
import TransactionTable from "../../components/TransactionTable";
import DataState from "../../components/DataState";
import { useFraudLens } from "../../context/FraudLensContext";
import { defaultRules } from "../../lib/rules";

// Code splitting: the editor is loaded on this page only.
const RuleEditor = dynamic(() => import("../../components/RuleEditor"), {
  loading: () => <p className="status" role="status">Loading rule editor…</p>,
});

function RulesContent() {
  const { rules, setRules, flagged, evaluated } = useFraudLens();
  return (
    <>
      <RuleEditor rules={rules} onChange={setRules} />
      <div className="stats">
        <StatCard label="Flagged with these rules" value={flagged.length} />
        <StatCard label="Flag rate" value={((flagged.length / (evaluated.length || 1)) * 100).toFixed(0) + "%"} />
      </div>
      <TransactionTable rows={flagged} />
      <button className="reset" onClick={() => setRules(defaultRules)}>Reset to default rules</button>
    </>
  );
}

export default function RulesPage() {
  return (
    <>
      <h1>Rules</h1>
      <p className="lead">Change a rule and see how many transactions get flagged. The Dashboard and Transactions pages use the same rules.</p>
      <DataState>
        <RulesContent />
      </DataState>
    </>
  );
}
