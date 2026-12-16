# Presentation outline (about 5 minutes)

1. **Purpose (45 sec):** Banks can't check thousands of transactions by hand. FraudLens flags suspicious ones with simple rules, and a reviewer decides what to do with them. Technologies: Next.js, React, our own API, and the Frankfurter exchange-rate API. All data is synthetic.
2. **Demo (2 min 30 sec):**
   - Dashboard: stat cards (total transactions, flagged, flag rate, flagged amount, awaiting review) and the chart showing why transactions were flagged (foreign location, high amount, night-time).
   - Transactions: search "Toronto", filter to "Flagged, awaiting review", click "Confirm fraud" on one row and "Dismiss" on another. Go back to the Dashboard to show the "Awaiting review" count updated through shared state.
   - Rules: set the daily limit to 2. At the default of 4, nothing triggers "High velocity". At 2, 15 transactions do, and the total flagged rises from 14 to 27. The rules apply on every page.
   - Currency: switch to USD in the navbar. Amounts are stored in CAD and converted with live Frankfurter rates. If the service fails, the app stays in CAD.
3. **How it works and performance (1 min):**
   - Pages fetch data from our own route handler, `/api/transactions`.
   - Shared state lives in one React Context, and review decisions use `useReducer`.
   - Performance: `next/dynamic` lazy loading for the chart and the rule editor, `useMemo` and `React.memo` to avoid extra re-renders, and `useDeferredValue` on the search box.
4. **Challenges and close (45 sec):**
   - Rule inputs jumped to the minimum value while typing. Fix: keep the typed text and clamp the number when the box loses focus.
   - Each page had its own rules, so changes didn't carry over. Fix: one shared Context.
   - Thank the audience and take questions.
