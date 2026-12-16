"use client";

export default function Error({ reset }) {
  return (
    <div className="card error" role="alert">
      <h1>Something went wrong</h1>
      <p>This page hit an unexpected problem. Try loading it again.</p>
      <button className="reset" onClick={reset}>Try again</button>
    </div>
  );
}
