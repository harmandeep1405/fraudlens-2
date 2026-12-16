// A small bar chart built with plain CSS. It is loaded lazily with next/dynamic
// (see the Dashboard page), so it ships in its own JavaScript chunk.
export default function FlagChart({ rows }) {
  const counts = {};
  rows.forEach((t) => t.flags.forEach((f) => { counts[f] = (counts[f] || 0) + 1; }));
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = entries.length ? entries[0][1] : 1;

  return (
    <section className="card chart" aria-labelledby="chart-title">
      <h2 id="chart-title">Flags by rule</h2>
      {entries.length === 0 ? (
        <p className="muted">No transactions are flagged with the current rules.</p>
      ) : (
        <ul className="bars">
          {entries.map(([name, n]) => (
            <li key={name}>
              <span className="bar-label">{name}</span>
              <span className="bar-track" aria-hidden="true">
                <span className="bar-fill" style={{ width: (n / max) * 100 + "%" }} />
              </span>
              <span className="bar-count">{n}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
