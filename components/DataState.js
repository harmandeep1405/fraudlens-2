"use client";
import { useFraudLens } from "../context/FraudLensContext";

// Shows a loading or error message until the transactions are ready, then the page content.
export default function DataState({ children }) {
  const { status, error, reload } = useFraudLens();
  if (status === "loading") {
    return <p className="status" role="status">Loading transactions…</p>;
  }
  if (status === "error") {
    return (
      <div className="card error" role="alert">
        <strong>Couldn't load the transactions.</strong>
        <p>{error}</p>
        <button className="reset" onClick={reload}>Try again</button>
      </div>
    );
  }
  return children;
}
