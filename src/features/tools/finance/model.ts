export type Currency = "INR" | "USD" | "EUR";
export const MAX_AMOUNT = 100_000_000_000;
export function money(value: number, currency: Currency = "INR", digits = 2) {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {style: "currency", currency, maximumFractionDigits: digits, minimumFractionDigits: 0}).format(value);
}
export function amount(raw: string, min: number, max: number): number | null {
  const value = Number(raw);
  return raw.trim() && Number.isFinite(value) && value >= min && value <= max ? value : null;
}
export function salaryComparison(currentRaw: string, comparisonRaw: string, mode: "offer" | "hike") {
  const current = amount(currentRaw, .01, MAX_AMOUNT);
  const comparison = amount(comparisonRaw, mode === "offer" ? 0 : -100, mode === "offer" ? MAX_AMOUNT : 10_000);
  if (current === null || comparison === null) return null;
  const currentCents = Math.round(current * 100);
  const offerCents = mode === "offer" ? Math.round(comparison * 100) : Math.round(currentCents * (1 + comparison / 100));
  const deltaCents = offerCents - currentCents;
  return { current: currentCents / 100, offer: offerCents / 100, difference: deltaCents / 100, percent: deltaCents / currentCents * 100 };
}
export function freelanceEstimate(input: {target: string; expenses: string; buffer: string; hours: string; weeksOff: string; dayHours: string}) {
  const target = amount(input.target, 0, MAX_AMOUNT);
  const expenses = amount(input.expenses, 0, MAX_AMOUNT);
  const buffer = amount(input.buffer, 0, 99);
  const hours = amount(input.hours, .25, 168);
  const weeksOff = amount(input.weeksOff, 0, 51);
  const dayHours = amount(input.dayHours, .25, 24);
  if (target === null || expenses === null || buffer === null || hours === null || weeksOff === null || dayHours === null) return null;
  const workingWeeks = 52 - weeksOff;
  const billableHours = hours * workingWeeks;
  const gross = (target + expenses) / (1 - buffer / 100);
  const hourly = gross / billableHours;
  return {workingWeeks, billableHours, gross, hourly, weekly: hourly * hours, daily: hourly * dayHours, monthly: gross / 12, reserve: gross * buffer / 100, expenses};
}
