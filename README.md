# FraudLens (CPAN 144 Group Project, Phase 3)

FraudLens is a transaction anomaly and review dashboard. It loads a synthetic transaction dataset from its own API, flags suspicious activity with adjustable rules (high amount, high velocity, foreign location, night-time), and lets a reviewer confirm or dismiss each flagged transaction.
All data is synthetic. This is a rule-based demo, not a real fraud system.

## Run it
```
npm install
npm run dev
```
Open http://localhost:3000. For the production build: `npm run build` then `npm start`.

## Features
- **Dashboard:** summary cards, a "Flags by rule" chart, and the top flagged transactions with a sort toggle.
- **Transactions:** search by merchant, city or account, filter by review status, and confirm or dismiss flagged transactions.
- **Rules:** edit the amount and velocity thresholds and the foreign and night-time switches. Every page uses the same rules.
- **Currency:** amounts are stored in CAD and shown in CAD, USD, EUR or GBP using live Frankfurter rates. If the rates cannot load, the app stays in CAD.
- **Loading and error states:** on every page, with a "Try again" button.

## Structure
```
app/
  layout.js               shared layout: provider + Navbar + page + Footer
  page.js                 Dashboard (/)
  transactions/page.js    Transactions (/transactions)
  rules/page.js           Rules (/rules)
  api/transactions/       route handler: GET /api/transactions
  loading.js, error.js, not-found.js, globals.css
components/               Navbar, Footer, CurrencySelect, StatCard, SearchBar,
                          TransactionTable, RuleEditor, FlagChart, DataState
context/                  FraudLensContext.js (shared state)
lib/                      transactions.js (seeded synthetic data), rules.js (rule engine), format.js (currency)
docs/                     PRESENTATION_OUTLINE.md
```

## State management
- `FraudLensContext` holds the state shared across pages: loaded transactions, active rules, review decisions (`useReducer`), and the display currency with its rates.
- Each page keeps its own local UI state (search text and filter on Transactions, sort toggle on Dashboard) and passes it down to child components as props.

## Performance
- **Code splitting / lazy loading:** `FlagChart` (Dashboard) and `RuleEditor` (Rules) are loaded with `next/dynamic`, so they ship in separate chunks only for the page that needs them.
- **Memoisation:** flagged data is computed with `useMemo`, and table rows use `React.memo`, so a change only re-renders what it affects.
- **Responsive typing:** the Transactions search uses `useDeferredValue` so typing stays smooth.
- **Static API:** `/api/transactions` is a static route handler (`force-static`), built once instead of on every request.
- **Per-route bundles:** the App Router splits the JavaScript per page automatically.

## Team
- Harmandeep: frontend, styling and UI/UX
- Harkaran : state, rule logic and data

## Screenshots
Add screenshots to a `screenshots/` folder: Dashboard, Transactions page, Rules page, and one interactive component.
