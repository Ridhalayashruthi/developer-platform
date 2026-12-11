"use client";

import { useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import { action, CurrencyField, NumberField, panel, Results } from "@/features/tools/finance/Controls";
import { MAX_AMOUNT, money, salaryComparison, type Currency } from "@/features/tools/finance/model";

const examples = { INR: ["1000000", "1450000"], USD: ["65000", "75000"], EUR: ["55000", "68000"] };

export default function SalaryHikeCalculatorPage() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [current, setCurrent] = useState(examples.INR[0]);
  const [offer, setOffer] = useState(examples.INR[1]);
  const [hike, setHike] = useState("45");
  const [mode, setMode] = useState<"offer" | "hike">("offer");
  const result = salaryComparison(current, mode === "offer" ? offer : hike, mode);
  const fmt = (value: number) => money(value, currency);
  const signed = (value: number) => (value > 0 ? "+" : "") + fmt(value);

  function switchMode(next: "offer" | "hike") {
    if (next === mode) return;
    if (result && next === "offer") setOffer(String(result.offer));
    if (result && next === "hike") setHike(String(Number(result.percent.toFixed(6))));
    setMode(next);
  }

  return (
    <ToolPageShell href="/tools/salary-hike-calculator" title="Salary Hike &amp; Offer Comparison Calculator" description="Compare an offer with your current pay, or calculate what a target hike is worth.">
          <div className="grid gap-4 md:grid-cols-2">
            <section aria-label="Comparison inputs" className={panel}>
              <h2 className="mb-4 text-lg font-semibold">Compare compensation</h2>
              <div className="grid gap-4">
                <CurrencyField id="salary-currency" value={currency} onChange={setCurrency} />
                <NumberField id="current-annual" label={`Current annual salary / CTC (${currency})`} value={current} onChange={setCurrent} min={.01} max={MAX_AMOUNT} />
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">Compare by</legend>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" aria-pressed={mode === "offer"} className={action + (mode === "offer" ? " border-ring bg-brand-soft" : "")} onClick={() => switchMode("offer")}>Offered salary</button>
                    <button type="button" aria-pressed={mode === "hike"} className={action + (mode === "hike" ? " border-ring bg-brand-soft" : "")} onClick={() => switchMode("hike")}>Target hike</button>
                  </div>
                </fieldset>
                {mode === "offer" ? <NumberField id="offered-annual" label={`Offered annual salary / CTC (${currency})`} value={offer} onChange={setOffer} min={0} max={MAX_AMOUNT} /> :
                  <NumberField id="target-hike" label="Target hike (%)" value={hike} onChange={setHike} min={-100} max={10_000} help="Use a negative percentage to estimate a pay cut." />}
                <button type="button" className={action + " justify-self-start"} onClick={() => { setCurrent(examples[currency][0]); setOffer(examples[currency][1]); setMode("offer"); }}>Load example</button>
              </div>
            </section>
            <Results title="Change in compensation" total={result ? (result.percent > 0 ? "+" : "") + result.percent.toFixed(2) + "%" : "—"}
              rows={result ? [["Offered annual amount", fmt(result.offer)], ["Annual difference", signed(result.difference)], ["Current monthly equivalent", fmt(result.current / 12)], ["Offered monthly equivalent", fmt(result.offer / 12)], ["Monthly difference", signed(result.difference / 12)]] : []}
              note="Amounts are before deductions. Compare the same type of compensation in the same currency, such as fixed pay to fixed pay or CTC to CTC." />
          </div>
    </ToolPageShell>
  );
}
