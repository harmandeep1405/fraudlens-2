"use client";
import { useEffect, useState } from "react";

// Keeps what the person is typing as text, so they can clear the box and type a new number.
// Valid numbers update the rules straight away; the value is clamped to its range when the box loses focus.
function NumberField({ label, value, min, max, onCommit }) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]); // follows "Reset to default rules"

  const parse = (s) => (s.trim() === "" ? NaN : Math.round(Number(s)));

  const handleChange = (e) => {
    setText(e.target.value);
    const n = parse(e.target.value);
    if (!Number.isNaN(n) && n >= min && n <= max) onCommit(n);
  };
  const handleBlur = () => {
    const n = parse(text);
    if (Number.isNaN(n)) return setText(String(value));
    const clamped = Math.min(max, Math.max(min, n));
    setText(String(clamped));
    onCommit(clamped);
  };

  return (
    <label className="field">
      {label}
      <input type="number" min={min} max={max} value={text} onChange={handleChange} onBlur={handleBlur} />
      <span className="hint">Allowed range: {min} to {max}</span>
    </label>
  );
}

// Receives the current rules and an onChange callback from the page (state is lifted).
export default function RuleEditor({ rules, onChange }) {
  return (
    <form className="card rule-form" onSubmit={(e) => e.preventDefault()}>
      <NumberField label="Flag amounts above (CAD)" value={rules.maxAmount} min={50} max={10000} onCommit={(n) => onChange({ ...rules, maxAmount: n })} />
      <NumberField label="Flag more than this many transactions per account per day" value={rules.maxPerDay} min={1} max={20} onCommit={(n) => onChange({ ...rules, maxPerDay: n })} />
      <label className="check">
        <input type="checkbox" checked={rules.flagForeign} onChange={(e) => onChange({ ...rules, flagForeign: e.target.checked })} />
        Flag transactions outside Canada
      </label>
      <label className="check">
        <input type="checkbox" checked={rules.flagNight} onChange={(e) => onChange({ ...rules, flagNight: e.target.checked })} />
        Flag transactions between midnight and 3 a.m.
      </label>
    </form>
  );
}
