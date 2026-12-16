# Presentation outline (10 to 15 minutes)

1. **Purpose (1-2 min):** Fraud teams review a lot of transactions. FraudLens flags suspicious ones with simple, adjustable rules and lets a reviewer decide. Mention that all data is synthetic.
2. **Technologies (1 min):** Next.js App Router, React (useState, useReducer, Context, useMemo, next/dynamic), our own route handler API, the Frankfurter exchange-rate API, one CSS stylesheet.
3. **Features (3 min):** Dashboard, Transactions, Rules, review workflow, currency switcher.
4. **Live demo (4-5 min):**
   - Dashboard: stat cards, chart, sort toggle.
   - Transactions: search "Toronto", filter to flagged only, click "Confirm fraud" on one and "Dismiss" on another, then filter to "Confirmed fraud".
   - Rules: set the daily limit to 2 (flags jump to 15 with "High velocity"), then go back to the Dashboard to show the same rules apply. Switch currency to USD.
5. **Challenges and solutions (3 min):**
   - Sharing state across pages: moved rules, data and reviews into one Context.
   - Number inputs that fought the user: keep the typed text, clamp on blur.
   - Performance: lazy-loaded the chart and editor, memoised the flagging, deferred the search.
   - Third-party API failure: Frankfurter falls back to CAD, transactions show a retry button.
6. **Team roles (1 min):** who built what, and mention the commit history.
7. **Questions.**
