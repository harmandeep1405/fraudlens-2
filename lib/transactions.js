// Synthetic data only. The generator is seeded, so the data is the same on every run.
const merchants = ["Grocery Mart", "Fuel Stop", "Coffee Corner", "Online Electronics", "Airline Tickets", "Pharmacy", "Streaming Service", "Jewelry Store", "ATM Withdrawal", "Restaurant"];
const cities = [["Toronto", "CA"], ["Ottawa", "CA"], ["Montreal", "CA"], ["Vancouver", "CA"], ["New York", "US"], ["Lagos", "NG"], ["Paris", "FR"]];

let seed = 42;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}

export const transactions = Array.from({ length: 60 }, (_, i) => {
  const [city, country] = rand() < 0.92 ? cities[Math.floor(rand() * 4)] : cities[4 + Math.floor(rand() * 3)];
  const big = rand() < 0.08;
  return {
    id: 1001 + i,
    account: "ACC-" + (1 + Math.floor(rand() * 5)),
    date: "2026-11-" + String(1 + Math.floor(rand() * 14)).padStart(2, "0"),
    hour: rand() < 0.92 ? 7 + Math.floor(rand() * 16) : Math.floor(rand() * 5),
    merchant: merchants[Math.floor(rand() * merchants.length)],
    city,
    country,
    amount: Math.round((big ? 1500 + rand() * 3500 : 5 + rand() * 300) * 100) / 100,
  };
});
