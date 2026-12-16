export const defaultRules = { maxAmount: 1000, maxPerDay: 4, flagForeign: true, flagNight: true };

// Returns every transaction with a "flags" array listing the rules it breaks.
export function evaluate(txns, rules) {
  const perDay = {};
  txns.forEach((t) => {
    const key = t.account + t.date;
    perDay[key] = (perDay[key] || 0) + 1;
  });
  return txns.map((t) => {
    const flags = [];
    if (t.amount > rules.maxAmount) flags.push("High amount");
    if (perDay[t.account + t.date] > rules.maxPerDay) flags.push("High velocity");
    if (rules.flagForeign && t.country !== "CA") flags.push("Foreign location");
    if (rules.flagNight && t.hour < 3) flags.push("Night-time");
    return { ...t, flags };
  });
}
