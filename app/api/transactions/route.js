import { transactions } from "../../../lib/transactions";

// The data is synthetic and never changes, so this route handler is built once
// and served as a static response (fast, and no work per request).
export const dynamic = "force-static";

export function GET() {
  return Response.json({ count: transactions.length, currency: "CAD", transactions });
}
