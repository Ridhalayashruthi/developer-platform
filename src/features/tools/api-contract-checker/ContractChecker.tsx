"use client";

import { useState } from "react";
import { compareContracts, type Change } from "./compare";
import BrowserProcessingNote from "@/components/tools/OfflineTrustBadge";
import { Copy, Check, Download, RotateCcw } from "lucide-react";

const sampleBefore = JSON.stringify({ status: "ok", users: [{ id: 101, name: "Example user", active: true, role: "member" }, { id: 102, name: "Another example", active: false, role: "admin" }] }, null, 2);
const sampleAfter = JSON.stringify({ status: "ok", users: [{ id: "101", name: "Example user", active: true }, { id: "102", name: "Another example", active: false, role: "admin" }], page: 1 }, null, 2);
const labels: Record<Change["kind"], string> = { missing: "Field no longer observed", "type-change": "Type no longer observed", "less-present": "Less consistently present", added: "New field", "type-added": "Additional type", uncertain: "Empty array — not comparable" };
const risk = (c: Change) => ["missing", "type-change", "less-present", "type-added"].includes(c.kind);
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-control-border bg-inset px-4 py-2 text-sm font-semibold text-foreground hover:border-ring focus-visible:outline-2 focus-visible:outline-ring";
export default function ContractChecker() {
  const [before,setBefore] = useState("");
  const [after,setAfter] = useState("");
  const [result,setResult] = useState<Change[] | null>(null);
  const [error,setError] = useState("");
  const [copied,setCopied] = useState(false);
  const [limit,setLimit] = useState(100);
  function invalidate() { setResult(null); setError(""); setCopied(false); setLimit(100); }
  function compare() { invalidate(); try { setResult(compareContracts(before,after)); } catch (e) { setError(e instanceof Error ? e.message : "Could not compare examples."); } }
  function report() { return ["# API contract observation", "Only paths and observed types; review field names before sharing.", ...(result ?? []).map(c => `${labels[c.kind]}: ${c.path} — ${c.before} → ${c.after}`)].join("\n"); }
  function download() { const url=URL.createObjectURL(new Blob([report()],{type:"text/plain"})); const link=document.createElement("a"); link.href=url;link.download="api-contract-review.txt"; link.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); }
  return <div className="space-y-4">
    <section className="rounded-xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold">1. Choose two JSON examples</h2><BrowserProcessingNote /></div>
      <p className="mt-1 text-sm leading-6 text-subtle">Compare an API response before and after a change. Values are ignored; this checks the observed shape, not whether every possible response is safe.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={button} onClick={()=>{setBefore(sampleBefore);setAfter(sampleAfter);invalidate();}}>Try fictional example</button>
        <button type="button" className={button} onClick={()=>{setBefore("");setAfter("");invalidate();}}><RotateCcw size={16} aria-hidden/> Clear both</button>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="min-w-0 text-sm font-medium">Previous response<textarea spellCheck={false} maxLength={500000} value={before} onChange={e=>{setBefore(e.target.value);invalidate();}} placeholder='{"id": 1, "active": true}' className="mt-2 min-h-52 w-full resize-y rounded-lg border border-control-border bg-inset p-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-ring"/></label>
        <label className="min-w-0 text-sm font-medium">New response<textarea spellCheck={false} maxLength={500000} value={after} onChange={e=>{setAfter(e.target.value);invalidate();}} placeholder='{"id": "1", "active": true}' className="mt-2 min-h-52 w-full resize-y rounded-lg border border-control-border bg-inset p-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-ring"/></label>
      </div>
      <button type="button" onClick={compare} disabled={!before.trim()||!after.trim()} className="mt-4 min-h-11 rounded-lg bg-primary px-5 font-semibold text-primary-foreground disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-ring">Compare observed contract</button>
      {error && <p role="alert" className="mt-3 text-sm font-medium text-destructive">{error}</p>}
    </section>
    {result !== null && <section className="rounded-xl border border-border bg-card p-4 sm:p-6" aria-labelledby="result-title">
      <h2 id="result-title" className="text-xl font-semibold">2. Review what changed</h2>
      <div role="status" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
       {[["Review first",result.filter(risk).length],["New fields",result.filter(c=>c.kind==="added").length],["Uncertain",result.filter(c=>c.kind==="uncertain").length]].map(([name,n])=><div key={name} className="rounded-lg border border-border bg-inset p-3"><strong className="block text-2xl tabular-nums">{n}</strong><span className="text-xs text-subtle">{name}</span></div>)}
      </div>
      <p className="mt-3 text-sm leading-6 text-subtle">{result.length?"These are observed differences, not guaranteed breaking changes. Review the fields and run frontend tests before releasing.":"No structural differences observed. This is not a full schema validation."}</p>
      <ul className="mt-4 divide-y divide-border">{result.slice(0,limit).map((c,i)=><li key={i} className="grid gap-1 py-3 sm:grid-cols-[1fr_1fr]"><div className="min-w-0"><span className={"text-xs font-semibold "+(risk(c)?"text-destructive":"text-brand")}>{labels[c.kind]}</span><code className="block break-all text-sm">{c.path}</code></div><span className="min-w-0 break-words text-sm text-subtle">{c.before} → {c.after}</span></li>)}</ul>
      {result.length>limit && <button type="button" className={button} onClick={()=>setLimit(v=>v+100)}>Show 100 more of {result.length-limit} remaining differences</button>}
      {result.length>0&&<><p className="mt-3 text-xs text-subtle">Export contains paths and types, not sample values. Field names can themselves be sensitive, so review before sharing.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className={button} onClick={async()=>{try{await navigator.clipboard.writeText(report());setCopied(true);}catch{setCopied(false);}}}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?"Copied":"Copy review"}</button><button type="button" onClick={download} className={button}><Download size={16}/> Download review</button></div></>}
    </section>}
  </div>;
}
