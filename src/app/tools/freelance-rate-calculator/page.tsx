"use client";

import { useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import { action, CurrencyField, NumberField, panel, Results } from "@/features/tools/finance/Controls";
import { freelanceEstimate, MAX_AMOUNT, money, type Currency } from "@/features/tools/finance/model";

const examples = { USD: ["80000", "6000"], EUR: ["65000", "5000"], INR: ["2400000", "150000"] };
const example = (currency: Currency) => ({ target: examples[currency][0], expenses: examples[currency][1], buffer: "20", hours: "30", weeksOff: "4", dayHours: "8" });

export default function FreelanceRateCalculatorPage() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [form, setForm] = useState(() => example("USD"));
  const edit = (key: keyof typeof form) => (value: string) => setForm(previous => ({...previous, [key]: value}));
  const result = freelanceEstimate(form);
  const fmt = (value: number) => money(value, currency);

  return (
    <ToolPageShell href="/tools/freelance-rate-calculator" title="Freelance Developer Rate Calculator" description="Set a billing target that covers your income goal, business expenses, reserves, and time off.">
          <div className="grid gap-4 md:grid-cols-2">
            <section aria-label="Rate assumptions" className={panel}>
              <h2 className="mb-4 text-lg font-semibold">Plan your working year</h2>
              <div className="grid gap-4">
                <CurrencyField id="freelance-currency" value={currency} onChange={setCurrency} />
                <NumberField id="freelance-target" label={`Desired annual take-home (${currency})`} value={form.target} onChange={edit("target")} min={0} max={MAX_AMOUNT} />
                <NumberField id="freelance-expenses" label={`Annual business expenses (${currency})`} value={form.expenses} onChange={edit("expenses")} min={0} max={MAX_AMOUNT} />
                <NumberField id="freelance-buffer" label="Reserve (% of gross revenue)" value={form.buffer} onChange={edit("buffer")} min={0} max={99} help="Planning buffer for taxes or reserves. This is not a tax calculation." />
                <div className="grid gap-4 sm:grid-cols-2">
                  <NumberField id="freelance-week-hours" label="Billable hours per week" value={form.hours} onChange={edit("hours")} min={.25} max={168} help="Exclude admin, proposals and unpaid meetings." />
                  <NumberField id="freelance-weeks-off" label="Weeks off per year" value={form.weeksOff} onChange={edit("weeksOff")} min={0} max={51} />
                </div>
                <NumberField id="freelance-day-hours" label="Billable hours per day" value={form.dayHours} onChange={edit("dayHours")} min={.25} max={24} help="Used to estimate a day rate." />
                <button type="button" className={action + " justify-self-start"} onClick={() => setForm(example(currency))}>Load example</button>
              </div>
            </section>
            <Results title="Minimum hourly billing target" total={result ? fmt(result.hourly) + " / hr" : "—"} rows={result ? [
              ["Day rate", fmt(result.daily)], ["Weekly billing target", fmt(result.weekly)], ["Average monthly billing target", fmt(result.monthly)], ["Annual billing target", fmt(result.gross)], ["Annual reserve", fmt(result.reserve)], ["Annual business expenses", fmt(result.expenses)], ["Billable hours per year", result.billableHours.toLocaleString("en-US", {maximumFractionDigits: 2})]
            ] : []} note="This is a planning estimate, not a market rate. It divides your income and expenses by the share of revenue kept after the reserve, then spreads that target across billable hours." />
          </div>
    </ToolPageShell>
  );
}
