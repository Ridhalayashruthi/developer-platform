"use client";

import { useState, useSyncExternalStore } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import { CopyOutput, editor, panel, secondaryAction } from "@/features/tools/data-conversion/ToolActions";
import { epochToDate } from "@/features/tools/tool-utils/calculations";

const subscribe = () => () => {};
type Unit = "seconds" | "milliseconds";
export default function TimestampConverterPage() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [epoch, setEpoch] = useState("1767225600");
  const [unit, setUnit] = useState<Unit>("seconds");
  const [date, setDate] = useState("2026-01-01T00:00");
  const [zone, setZone] = useState("UTC");
  const converted = epochToDate(epoch, unit);
  const parsed = !date || (zone === "local" && !ready) ? NaN : Date.parse(date + (zone === "UTC" ? "Z" : ""));
  const outputs = Number.isFinite(parsed) ? [
    ["Unix seconds", String(Math.floor(parsed / 1000))], ["Unix milliseconds", String(parsed)],
  ] : [];
  function useNow() {
    const now = Date.now();
    setEpoch(String(unit === "seconds" ? Math.floor(now / 1000) : now));
  }
  return (
    <ToolPageShell href="/tools/timestamp-converter" title="Unix Timestamp Converter" description="Convert Unix seconds or milliseconds to a date, or turn a date into both timestamp formats. Choose UTC or local time explicitly.">
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panel} aria-labelledby="to-date">
          <h2 id="to-date" className="text-lg font-semibold">Timestamp to date</h2>
          <label htmlFor="epoch-input" className="mt-4 block text-sm font-medium">Unix timestamp</label>
          <input id="epoch-input" value={epoch} spellCheck={false} onChange={(event) => setEpoch(event.target.value)} className={editor} aria-invalid={!!epoch && !converted || undefined} />
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <div><label htmlFor="epoch-unit" className="text-sm font-medium">Timestamp unit</label>
              <select id="epoch-unit" value={unit} onChange={(event) => setUnit(event.target.value as Unit)} className={editor}>
                <option value="seconds">Seconds</option><option value="milliseconds">Milliseconds</option>
              </select>
            </div>
            <button type="button" className={secondaryAction} onClick={useNow}>Use current time</button>
          </div>
          {!!epoch && !converted && <p role="status" className="mt-3 text-sm text-danger">Enter a whole Unix timestamp within the supported date range.</p>}
          {converted && <dl className="mt-4 space-y-3">
            <div className="rounded-lg bg-inset p-3"><dt className="text-sm font-medium">UTC / ISO 8601</dt><dd className="mt-1 wrap-break-word font-mono text-sm">{converted.toISOString()}</dd><div className="mt-2"><CopyOutput key={converted.toISOString()} value={converted.toISOString()} label="Copy ISO date" /></div></div>
            {ready && <div className="rounded-lg bg-inset p-3"><dt className="text-sm font-medium">Local time</dt><dd className="mt-1 wrap-break-word font-mono text-sm">{converted.toLocaleString()}</dd></div>}
          </dl>}
        </section>
        <section className={panel} aria-labelledby="to-timestamp">
          <h2 id="to-timestamp" className="text-lg font-semibold">Date to timestamp</h2>
          <label htmlFor="date-input" className="mt-4 block text-sm font-medium">Date and time</label>
          <input id="date-input" type="datetime-local" step={1} value={date} onChange={(event) => setDate(event.target.value)} className={editor} />
          <label htmlFor="date-zone" className="mt-4 block text-sm font-medium">Interpret date as</label>
          <select id="date-zone" value={zone} onChange={(event) => setZone(event.target.value)} className={editor}>
            <option value="UTC">UTC</option><option value="local">My device’s local time</option>
          </select>
          <dl className="mt-4 space-y-3">
            {outputs.map(([label, value]) => <div key={label} className="rounded-lg bg-inset p-3"><dt className="text-sm font-medium">{label}</dt><dd className="mt-1 wrap-break-word font-mono text-sm">{value}</dd><div className="mt-2"><CopyOutput key={value} value={value} label={`Copy ${label.toLowerCase()}`} /></div></div>)}
          </dl>
        </section>
      </div>
      <section className={panel}><h2 className="text-lg font-semibold">Seconds or milliseconds?</h2>
        <p className="mt-2 text-sm leading-6 text-subtle">Many APIs use seconds, while JavaScript Date uses milliseconds. Select the source unit rather than relying on the number of digits. Unix time starts at 1970-01-01 00:00:00 UTC; earlier dates have negative values.</p>
      </section>
    </ToolPageShell>
  );
}
