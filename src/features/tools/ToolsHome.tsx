"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, Wrench, X } from "lucide-react";
import Container from "@/components/common/Container";
import { tools } from "@/constants/tools";

const categories = [
  { id: "all", label: "All tools", count: tools.length },
  { id: "dev", label: "Developer tools", count: tools.filter((tool) => tool.category === "dev").length },
  { id: "finance", label: "Salary & finance", count: tools.filter((tool) => tool.category === "finance").length },
] as const;
type Category = (typeof categories)[number]["id"];
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400";

export default function ToolsIndexPage() {
  const [category, setCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visibleTools = tools.filter((tool) => {
    const details = (tool.title + " " + tool.description + " " + tool.href.replaceAll("-", " ") + " " + (tool.category === "finance" ? "salary finance calculator" : "developer utilities")).toLowerCase();
    return (category === "all" || tool.category === category) && terms.every((term) => details.includes(term));
  });

  function clearSearch() {
    setQuery("");
    searchRef.current?.focus();
  }

  return (
    <section className="py-8 sm:py-12" aria-labelledby="tools-heading">
      <Container>
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-violet-950/45 via-slate-900/85 to-slate-950 p-5 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-violet-200">
            <Wrench aria-hidden="true" className="size-4" /> Tool directory
          </div>
          <h1 id="tools-heading" className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">All Browser Tools</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Format data, sign a PDF, or compare salary offers. These tools process your inputs directly in your browser.
          </p>
          <div className="mt-6 max-w-2xl">
            <label htmlFor="tool-search" className="block text-sm font-medium text-slate-200">Find a tool</label>
            <div className="relative mt-2">
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
              <input ref={searchRef} id="tool-search" type="search" value={query} maxLength={120} onChange={(event) => setQuery(event.target.value)} placeholder="Try PDF, JSON, or salary"
                className={"min-h-12 w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pr-12 pl-11 text-base text-white placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden " + focus} />
              {query && <button type="button" aria-label="Clear tool search" onClick={clearSearch} className={"absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white " + focus}><X aria-hidden="true" className="size-4" /></button>}
            </div>
          </div>
        </div>

        <div className="my-5 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Filter tools by category" className="flex flex-wrap gap-2">
            {categories.map(({ id, label, count }) => (
              <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)} className={"inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium " + focus + " " + (category === id ? "border-violet-400/70 bg-violet-500/15 text-violet-100" : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white")}>
                {label}<span aria-hidden="true" className="text-xs tabular-nums text-slate-300">{count}</span>
              </button>
            ))}
          </div>
          <p role="status" className="text-sm text-slate-300">{visibleTools.length} {visibleTools.length === 1 ? "tool" : "tools"}</p>
        </div>

        {visibleTools.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTools.map((tool) => (
              <li key={tool.href} className="min-w-0">
                <Link href={tool.href} className={"group flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-left transition-colors hover:border-violet-400/60 hover:bg-slate-900 " + focus}>
                  <div className="flex items-start justify-between gap-3">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-xl">{tool.icon}</span>
                    {tool.badge && <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-violet-200">{tool.badge}</span>}
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-white group-hover:text-violet-200">{tool.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-300">{tool.description}</p>
                  <div aria-hidden="true" className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3 text-sm">
                    <span className="text-slate-400">Runs in your browser</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-violet-200">Open tool <ArrowRight className="size-4" /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-white">No matching tools</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Try a shorter search or clear both filters to see every tool.</p>
            <button type="button" onClick={() => { setCategory("all"); clearSearch(); }} className={"mt-4 min-h-11 rounded-xl border border-slate-700 bg-slate-950 px-4 text-sm font-medium text-white hover:border-violet-400 " + focus}>Clear filters</button>
          </div>
        )}
      </Container>
    </section>
  );
}
