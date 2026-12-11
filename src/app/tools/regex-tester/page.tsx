"use client";

import { useEffect, useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import ToolGuide from "@/components/tools/ToolGuide";
import { TOOL_GUIDES } from "@/constants/toolGuides";
import { CopyOutput, editor, panel, secondaryAction } from "@/features/tools/data-conversion/ToolActions";
import { regexWorkerSource } from "@/features/tools/tool-utils/regex-source";

const sample = { pattern: "(\\w+)@(example\\.com)", flags: "g", text: "Contact dev@example.com or support@example.com." };
type Match = { text: string; index: number; groups: (string | undefined)[] };
type Result = { matches?: Match[]; capped?: boolean; error?: string };

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState(sample.pattern);
  const [flags, setFlags] = useState(sample.flags);
  const [input, setInput] = useState(sample.text);
  const [result, setResult] = useState<Result | null>(null);
  useEffect(() => {
    if (!pattern) return;
    let worker: Worker | null = null;
    let url: string | null = null;
    let deadline: ReturnType<typeof setTimeout> | null = null;
    function dispose() {
      if (deadline !== null) clearTimeout(deadline);
      worker?.terminate();
      if (url) URL.revokeObjectURL(url);
    }
    const delay = setTimeout(() => {
      if (pattern.length > 2500 || input.length > 40000 || flags.length > 8) {
        setResult({ error: "Keep the pattern under 2,500 characters and the sample under 40,000." });
        return;
      }
      try {
        url = URL.createObjectURL(new Blob([regexWorkerSource], { type: "text/javascript" }));
        worker = new Worker(url);
        worker.onmessage = (event: MessageEvent<Result>) => { setResult(event.data); dispose(); };
        worker.onerror = () => { setResult({ error: "Could not run the test in this browser." }); dispose(); };
        deadline = setTimeout(() => { dispose(); setResult({ error: "This match took too long. Try a shorter sample or a simpler expression." }); }, 1400);
        worker.postMessage({ pattern, flags, text: input });
      } catch {
        dispose();
        setResult({ error: "Could not start the local test worker." });
      }
    }, 180);
    return () => { clearTimeout(delay); dispose(); };
  }, [pattern, flags, input]);
  const matches = pattern ? result?.matches ?? [] : [];
  return (
    <ToolPageShell href="/tools/regex-tester" title="JavaScript Regex Tester" description="Test a JavaScript regular expression locally. See the match text, offset, and capture groups without sending your sample anywhere.">
      <section className={panel} aria-label="Regular expression inputs">
        <h2 className="text-lg font-semibold">Pattern and test text</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <div><label htmlFor="regex-pattern" className="text-sm font-medium">Regular expression pattern</label><input id="regex-pattern" value={pattern} spellCheck={false} className={editor} onChange={(event) => { setPattern(event.target.value); setResult(null); }} /></div>
          <div><label htmlFor="regex-flags" className="text-sm font-medium">Flags (e.g. gi)</label><input id="regex-flags" value={flags} spellCheck={false} className={editor} onChange={(event) => { setFlags(event.target.value); setResult(null); }} /></div>
        </div>
        <label htmlFor="regex-input" className="mt-4 block text-sm font-medium">Test text</label>
        <textarea id="regex-input" value={input} rows={4} spellCheck={false} className={editor} onChange={(event) => { setInput(event.target.value); setResult(null); }} />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={secondaryAction} onClick={() => { setPattern(sample.pattern); setFlags(sample.flags); setInput(sample.text); }}>Try example</button>
          <button type="button" className={secondaryAction} onClick={() => { setPattern(""); setFlags(""); setInput(""); setResult(null); }}>Clear</button>
        </div>
      </section>
      <section className={panel} aria-label="Regex results">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Matches</h2><CopyOutput value={matches.map((match) => match.text).join("\n")} label="Copy matches" /></div>
        <p role="status" className={`mt-2 text-sm ${result?.error ? "text-danger" : "text-subtle"}`}>
          {!pattern ? "Enter a pattern to start." : !result ? "Checking the expression…" : result.error ? result.error : result.capped ? "Showing the first 200 matches." : `${matches.length} ${matches.length === 1 ? "match" : "matches"}${flags.includes("g") ? "" : " (first match only without g)"}.`}
        </p>
        {!!matches.length && <ol className="mt-3 grid gap-2">
          {matches.map((match, index) => <li key={index} className="min-w-0 rounded-lg border border-border bg-inset p-3 text-sm">
            <div className="flex flex-wrap items-center gap-2"><code className="whitespace-pre-wrap wrap-break-word text-brand">{match.text || "(empty match)"}</code><span className="text-xs text-subtle">Offset {match.index}</span></div>
            {!!match.groups.length && <p className="mt-1 wrap-break-word text-xs text-subtle">Groups: {match.groups.map((group, i) => `${i + 1}: ${group ?? "(unmatched)"}`).join(" · ")}</p>}
          </li>)}
        </ol>}
      </section>
      <ToolGuide {...TOOL_GUIDES["regex-tester"]} />
    </ToolPageShell>
  );
}
