"use client";

import { useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import { action, NumberField, panel, Results } from "@/features/tools/finance/Controls";
import { amount, MAX_AMOUNT, money } from "@/features/tools/finance/model";

function calculateNewRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 1200000) return 0;

  let tax = 0;
  const slabs: [number, number, number][] = [
    [400000, 800000, 0.05],
    [800000, 1200000, 0.1],
    [1200000, 1600000, 0.15],
    [1600000, 2000000, 0.2],
    [2000000, 2400000, 0.25],
    [2400000, Infinity, 0.3],
  ];

  for (const [lower, upper, rate] of slabs) {
    if (taxableIncome > lower) {
      tax += (Math.min(taxableIncome, upper) - lower) * rate;
    }
  }

  const excessOver12L = taxableIncome - 1200000;
  if (tax > excessOver12L) {
    tax = excessOver12L;
  }

  return tax * 1.04;
}

const example = {ctc: "1200000", basic: "50", bonus: "0", professionalTax: "200"};

export default function CtcCalculatorPage() {
  const [form, setForm] = useState(example);
  const [pfMode, setPfMode] = useState<"capped" | "full">("capped");
  const edit = (key: keyof typeof form) => (value: string) => setForm(previous => ({...previous, [key]: value}));
  const ctc = amount(form.ctc, 1, MAX_AMOUNT);
  const basic = amount(form.basic, 0, 100);
  const bonus = amount(form.bonus, 0, ctc ?? MAX_AMOUNT);
  const professionalTax = amount(form.professionalTax, 0, 500);
  const breakdown = ctc === null || basic === null || bonus === null || professionalTax === null ? null : (() => {
    const annualBasic = (ctc - bonus) * basic / 100;
    const employerPf = pfMode === "capped" ? Math.min(21600, annualBasic * .12) : annualBasic * .12;
    const employeePf = employerPf;
    const gross = ctc - employerPf;
    const taxable = Math.max(0, gross - 75000);
    const incomeTax = calculateNewRegimeTax(taxable);
    const annualProfessionalTax = professionalTax * 12;
    const inHand = Math.max(0, gross - employeePf - incomeTax - annualProfessionalTax);
    return {gross, taxable, employerPf, employeePf, incomeTax, annualProfessionalTax, inHand, bonus};
  })();
  const fmt = (value: number) => money(value, "INR", 0);

  return (
    <ToolPageShell href="/tools/ctc-calculator" title="CTC to In-Hand Salary Calculator" description="Estimate annual take-home and see which deductions are included in this India New Tax Regime model.">
          <div className="grid gap-4 md:grid-cols-2">
            <section aria-label="Compensation inputs" className={panel}>
              <h2 className="mb-4 text-lg font-semibold">Enter your compensation</h2>
              <div className="grid gap-4">
                <NumberField id="ctc-annual" label="Annual CTC (₹)" value={form.ctc} onChange={edit("ctc")} min={1} max={MAX_AMOUNT} help="Include any annual bonus you expect to receive." />
                <NumberField id="ctc-bonus" label="Annual variable pay / bonus (₹)" value={form.bonus} onChange={edit("bonus")} min={0} max={ctc ?? MAX_AMOUNT} help="This is the portion already included in CTC. Enter 0 if none." />
                <NumberField id="ctc-basic" label="Basic salary (% of fixed CTC)" value={form.basic} onChange={edit("basic")} min={0} max={100} />
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">EPF calculation assumption</legend>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" aria-pressed={pfMode === "capped"} className={action + (pfMode === "capped" ? " border-ring bg-brand-soft" : "")} onClick={() => setPfMode("capped")}>Capped at ₹1,800/month</button>
                    <button type="button" aria-pressed={pfMode === "full"} className={action + (pfMode === "full" ? " border-ring bg-brand-soft" : "")} onClick={() => setPfMode("full")}>12% of basic salary</button>
                  </div>
                </fieldset>
                <NumberField id="ctc-pt" label="Monthly professional tax (₹)" value={form.professionalTax} onChange={edit("professionalTax")} min={0} max={500} help="Use the amount your employer deducts; enter 0 if not applicable." />
                <button type="button" className={action + " justify-self-start"} onClick={() => { setForm(example); setPfMode("capped"); }}>Load example</button>
              </div>
            </section>
            <Results title="Average monthly take-home estimate" total={breakdown ? fmt(breakdown.inHand / 12) : "—"} rows={breakdown ? [
              ["Annual take-home estimate", fmt(breakdown.inHand)], ["Annual gross (after employer EPF)", fmt(breakdown.gross)], ["Employer EPF (subtracted from CTC)", fmt(breakdown.employerPf)], ["Employee EPF (salary deduction)", fmt(breakdown.employeePf)], ["Taxable income in this model", fmt(breakdown.taxable)], ["Estimated income tax incl. cess", fmt(breakdown.incomeTax)], ["Annual professional tax", fmt(breakdown.annualProfessionalTax)], ["Bonus included in gross", fmt(breakdown.bonus)]
            ] : []} note="The monthly result is the annual estimate divided by 12. It spreads any bonus across the year, so it is not a regular payslip prediction. This simplified model excludes other income and CTC items such as gratuity or insurance; verify the assumptions against your offer." />
          </div>
    </ToolPageShell>
  );
}
