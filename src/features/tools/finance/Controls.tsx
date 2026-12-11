import type { ReactNode } from "react";
import { amount, type Currency } from "./model";

export const panel = "min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-6";
export const action = "inline-flex min-h-11 items-center rounded-lg border border-control-border bg-card px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary";

export function NumberField({id, label, value, onChange, min, max, step = "any", help}: {id: string; label: string; value: string; onChange: (value: string) => void; min: number; max: number; step?: number | "any"; help?: string}) {
  const invalid = amount(value, min, max) === null;
  return <div className="min-w-0">
    <label htmlFor={id} className="block text-sm font-medium text-foreground">{label}</label>
    <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} aria-invalid={invalid || undefined} aria-describedby={help || invalid ? id + "-hint" : undefined} onChange={event => onChange(event.target.value)} className="mt-1.5 w-full min-w-0 rounded-lg border border-control-border bg-inset px-3 py-2.5 font-mono text-base text-foreground aria-invalid:border-danger" />
    {(help || invalid) && <p id={id + "-hint"} className={invalid ? "mt-1 text-xs leading-5 text-danger" : "mt-1 text-xs leading-5 text-muted-foreground"}>{invalid ? `Enter a value from ${min.toLocaleString("en-US")} to ${max.toLocaleString("en-US")}.` : help}</p>}
  </div>;
}

export function CurrencyField({id, value, onChange}: {id: string; value: Currency; onChange: (value: Currency) => void}) {
  return <div>
    <label htmlFor={id} className="block text-sm font-medium">Currency</label>
    <select id={id} value={value} onChange={event => onChange(event.target.value as Currency)} className="mt-1.5 w-full rounded-lg border border-control-border bg-inset px-3 py-2.5 text-base text-foreground">
      <option value="INR">INR (₹)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option>
    </select>
    <p className="mt-1 text-xs leading-5 text-muted-foreground">Currency changes the display only. It does not convert amounts.</p>
  </div>;
}

export function Results({title, total, rows, note}: {title: string; total: string; rows: readonly (readonly [string, string])[]; note?: ReactNode}) {
  return <section aria-label="Calculator results" className={panel}>
    <div className="rounded-xl border border-ring/40 bg-brand-soft/20 p-4">
      <h2 className="text-sm font-semibold text-brand">{title}</h2>
      <p aria-live="polite" className="mt-1 break-all font-mono text-2xl font-semibold text-foreground sm:text-3xl">{total}</p>
    </div>
    <dl className="mt-4 divide-y divide-border">{rows.map(([label, value]) => <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5 text-sm"><dt className="text-subtle">{label}</dt><dd className="break-all font-mono font-medium text-foreground">{value}</dd></div>)}</dl>
    {note && <p className="mt-4 text-sm leading-6 text-muted-foreground">{note}</p>}
  </section>;
}
