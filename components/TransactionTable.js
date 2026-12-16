"use client";
import { memo } from "react";
import { useFraudLens } from "../context/FraudLensContext";

const STATUS_LABEL = { confirmed: "Confirmed fraud", dismissed: "Dismissed" };

// memo: a row only re-renders when its own data changes, not on every keystroke elsewhere.
const Row = memo(function Row({ t, amountText, status, showActions, onReview, onUndo }) {
  return (
    <tr>
      <td>{t.id}</td>
      <td>{t.date}</td>
      <td>{t.account}</td>
      <td>{t.merchant}</td>
      <td>{t.city}, {t.country}</td>
      <td>{amountText}</td>
      <td>
        {t.flags.length === 0 ? <span className="ok">Clear</span> : t.flags.map((f) => <span key={f} className="badge">{f}</span>)}
      </td>
      {showActions && (
        <td>
          {t.flags.length === 0 ? (
            <span className="muted">Nothing to review</span>
          ) : status ? (
            <>
              <span className={"badge " + status}>{STATUS_LABEL[status]}</span>
              <button className="mini" onClick={() => onUndo(t.id)}>Undo</button>
            </>
          ) : (
            <>
              <button className="mini danger" onClick={() => onReview(t.id, "confirmed")}>Confirm fraud</button>
              <button className="mini" onClick={() => onReview(t.id, "dismissed")}>Dismiss</button>
            </>
          )}
        </td>
      )}
    </tr>
  );
});

export default function TransactionTable({ rows, showActions = false }) {
  const { reviews, setReview, clearReview, format } = useFraudLens();
  if (rows.length === 0) {
    return <p className="empty">No transactions match. Try a different search or filter.</p>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Date</th><th>Account</th><th>Merchant</th><th>City</th><th>Amount</th><th>Flags</th>
            {showActions && <th>Review</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <Row
              key={t.id}
              t={t}
              amountText={format(t.amount)}
              status={reviews[t.id]}
              showActions={showActions}
              onReview={setReview}
              onUndo={clearReview}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
