"use client";

import { useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import ToolGuide from "@/components/tools/ToolGuide";
import { TOOL_GUIDES } from "@/constants/toolGuides";
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from "@/features/tools/data-conversion/ToolActions";

export default function UuidGeneratorPage() {
  const [quantity, setQuantity] = useState("5");
  const [values, setValues] = useState<string[]>([]);
  const [uppercase, setUppercase] = useState(false);
  const [compact, setCompact] = useState(false);
  const [format, setFormat] = useState<"lines" | "json">("lines");
  const [error, setError] = useState("");
  const amount = Number(quantity);
  const valid = /^\d+$/.test(quantity) && amount >= 1 && amount <= 100;
  const display = values.map((value) => {
    const id = compact ? value.replaceAll("-", "") : value;
    return uppercase ? id.toUpperCase() : id;
  });
  const output = !display.length ? "" : format === "json" ? JSON.stringify(display, null, 2) : display.join("\n");
  return (
    <ToolPageShell href="/tools/uuid-generator" title="UUID v4 Generator" description="Generate random UUIDs in your browser. Switch between plain lines and a JSON array without changing the generated IDs.">
      <form className={panel} onSubmit={(event) => {
        event.preventDefault();
        if (!valid) { setError("Enter a whole number from 1 to 100."); return; }
        try { setValues(Array.from({ length: amount }, () => crypto.randomUUID())); setError(""); }
        catch { setError("Could not generate IDs. Open the tool in a secure browser tab."); }
      }}>
        <h2 className="text-lg font-semibold">Generation options</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="uuid-count" className="text-sm font-medium">Number of UUIDs</label>
            <input id="uuid-count" type="text" inputMode="numeric" value={quantity} onChange={(event) => { setQuantity(event.target.value); setError(""); }} className={editor} />
          </div>
          <div><label htmlFor="uuid-format" className="text-sm font-medium">Output format</label>
            <select id="uuid-format" value={format} onChange={(event) => setFormat(event.target.value as "lines" | "json")} className={editor}>
              <option value="lines">One per line</option><option value="json">JSON array</option>
            </select>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="accent-brand" checked={uppercase} onChange={(event) => setUppercase(event.target.checked)} /> Uppercase</label>
          <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="accent-brand" checked={compact} onChange={(event) => setCompact(event.target.checked)} /> Remove hyphens</label>
        </div>
        <p role="status" className="mb-2 text-sm text-danger">{error}</p>
        <button type="submit" className={primaryAction}>Generate UUIDs</button>
      </form>
      <section className={panel} aria-label="Generated UUIDs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="uuid-output" className="text-lg font-semibold">Generated UUIDs</label>
          <div className="flex flex-wrap gap-2"><CopyOutput key={output} value={output} label="Copy UUIDs" />
            {!!values.length && <button type="button" className={secondaryAction} onClick={() => setValues([])}>Clear</button>}
          </div>
        </div>
        <textarea id="uuid-output" rows={6} readOnly value={output} placeholder="Generate UUIDs to see the result." className={editor} />
      </section>
      <ToolGuide {...TOOL_GUIDES["uuid-generator"]} />
    </ToolPageShell>
  );
}
