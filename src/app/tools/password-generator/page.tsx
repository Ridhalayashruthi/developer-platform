"use client";

import { useState } from "react";
import ToolPageShell from "@/components/tools/ToolPageShell";
import ToolGuide from "@/components/tools/ToolGuide";
import { TOOL_GUIDES } from "@/constants/toolGuides";
import { CopyOutput, editor, panel, primaryAction, secondaryAction } from "@/features/tools/data-conversion/ToolActions";
import { makePassword } from "@/features/tools/tool-utils/calculations";

const groups = [
  { label: "Uppercase letters", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { label: "Lowercase letters", chars: "abcdefghijklmnopqrstuvwxyz" },
  { label: "Numbers", chars: "0123456789" },
  { label: "Symbols", chars: "!@#$%^&*()_+-=[]{}|;:,.<>?" },
];

export default function PasswordGeneratorPage() {
  const [selection, setSelection] = useState([true, true, true, true]);
  const [length, setLength] = useState("20");
  const [excludeLookalikes, setExcludeLookalikes] = useState(false);
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  function resetResult() { setPassword(""); setError(""); }
  return (
    <ToolPageShell href="/tools/password-generator" title="Password Generator" description="Generate a password with your browser’s secure random number generator. Choose the characters a site accepts and copy the password without displaying it.">
      <form className={panel} onSubmit={(event) => {
        event.preventDefault();
        setError("");
        try {
          if (!/^\d+$/.test(length)) throw new Error("Enter a whole-number password length.");
          const sets = groups.filter((_, index) => selection[index]).map(({ chars }) => excludeLookalikes ? chars.replace(/[0Oo1lI]/g, "") : chars);
          setPassword(makePassword(Number(length), sets)); setShow(false);
        } catch (problem) { setPassword(""); setError(problem instanceof Error ? problem.message : "Could not generate a password."); }
      }}>
        <h2 className="text-lg font-semibold">Password options</h2>
        <label htmlFor="password-length" className="mt-3 block text-sm font-medium">Length (8–128 characters)</label>
        <input id="password-length" inputMode="numeric" value={length} onChange={(event) => { setLength(event.target.value); resetResult(); }} className={editor + " max-w-xs"} />
        <fieldset className="mt-4 grid gap-x-4 sm:grid-cols-2">
          <legend className="text-sm font-semibold">Include at least one of each selected type</legend>
          {groups.map(({ label }, index) => (
            <label key={label} className="flex min-h-11 items-center gap-2 text-sm">
              <input type="checkbox" className="accent-brand" checked={selection[index]}
                onChange={(event) => { setSelection(selection.map((v, i) => i === index ? event.target.checked : v)); resetResult(); }} /> {label}
            </label>
          ))}
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" className="accent-brand" checked={excludeLookalikes} onChange={(event) => { setExcludeLookalikes(event.target.checked); resetResult(); }} /> Exclude lookalikes (0, O, o, 1, l, I)
          </label>
        </fieldset>
        <p role="status" className="my-2 text-sm text-danger">{error}</p>
        <button type="submit" className={primaryAction}>Generate password</button>
      </form>
      <section className={panel} aria-label="Password result">
        <label htmlFor="password-output" className="text-lg font-semibold">Generated password</label>
        <input id="password-output" type={show ? "text" : "password"} readOnly value={password} className={editor}
          placeholder="Generate a password to see the result." autoComplete="off" />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={secondaryAction} disabled={!password} onClick={() => setShow(!show)}>{show ? "Hide password" : "Show password"}</button>
          <CopyOutput key={password} value={password} label="Copy password" />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Use a unique password for each account and save it in your password manager.</p>
      </section>
      <ToolGuide {...TOOL_GUIDES["password-generator"]} />
    </ToolPageShell>
  );
}
