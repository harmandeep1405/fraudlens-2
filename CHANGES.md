# What changed from Phase 1 to Phase 3

## New
- `app/api/transactions/route.js`: our own route handler. The pages now fetch data instead of importing it.
- `context/FraudLensContext.js`: shared state (data, rules, review decisions, currency) with loading and error handling.
- Review workflow: "Confirm fraud", "Dismiss" and "Undo" on flagged transactions, a review-status filter, and an "Awaiting review" stat.
- Currency switcher using the Frankfurter API (`lib/format.js`, `components/CurrencySelect.js`). Falls back to CAD if the request fails.
- `components/FlagChart.js`: "Flags by rule" chart on the Dashboard.
- `components/DataState.js`, `app/loading.js`, `app/error.js`, `app/not-found.js`: loading, error and 404 states.

## Performance (rubric: 2 points)
- `next/dynamic` lazy loading for `FlagChart` and `RuleEditor`.
- `useMemo` for flagged data, sorted lists and filtered rows; `React.memo` on table rows.
- `useDeferredValue` on the Transactions search text.
- Static route handler (`export const dynamic = "force-static"`).

## Fixed
- `RuleEditor` number inputs no longer clamp while typing (you can clear the box and type a new number). Values are clamped when the box loses focus.
- Rules now apply to every page, not only the Rules page.
- Division by zero guarded in the flag-rate stats.
- Accessibility: `aria-current` on the active nav link, `aria-pressed` on the sort toggle, `aria-live` on the result count.

## Demo tips
- With the default rules, 14 of 60 transactions are flagged (7 foreign, 5 high amount, 3 night-time).
- - No transaction triggers "High velocity" at the default limit of 4 per day. Set the limit to 2 on the Rules page: 15 transactions get the "High velocity" flag and the total flagged rises to 27.
