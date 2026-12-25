export type Kind = "object" | "array" | "string" | "number" | "boolean" | "null";
type Entry = { types: Set<Kind>; present: number; possible: number };
export type Change = { path: string; kind: "missing" | "type-change" | "less-present" | "added" | "type-added" | "uncertain"; before: string; after: string };
const MAX_INPUT = 500_000;
const MAX_DEPTH = 80;
const MAX_NODES = 50_000;
function kind(value: unknown): Kind {
  return value === null ? "null" : Array.isArray(value) ? "array" : typeof value as Kind;
}
function keyPath(parent: string, key: string) { return parent + "[" + JSON.stringify(key) + "]"; }
function shape(text: string) {
  if (text.length > MAX_INPUT) throw new Error("Each example must be under 500,000 characters.");
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error("Enter valid JSON."); }
  const entries = new Map<string, Entry>();
  const emptyArrays = new Set<string>();
  let count = 0;
  function visit(values: unknown[], path: string, possible: number, depth: number) {
    count += values.length;
    if (depth > MAX_DEPTH || count > MAX_NODES) throw new Error("Example is too large or deeply nested to compare safely.");
    const types = new Set(values.map(kind));
    entries.set(path, { types, present: values.length, possible });
    const objects = values.filter(v => kind(v) === "object") as Record<string, unknown>[];
    const fields = new Map<string, unknown[]>();
    for (const obj of objects) for (const [key, value] of Object.entries(obj)) {
      const matches = fields.get(key);
      if (matches) matches.push(value); else fields.set(key, [value]);
    }
    for (const [key, matches] of fields) {
      visit(matches, keyPath(path, key), objects.length, depth + 1);
    }
    const arrays = values.filter(Array.isArray);
    if (arrays.length) {
      const items = arrays.flat();
      if (!items.length) emptyArrays.add(path + "[]");
      else visit(items, path + "[]", items.length, depth + 1);
    }
  }
  visit([parsed], "$", 1, 0);
  return { entries, emptyArrays };
}
const typeLabel = (v?: Entry) => v ? Array.from(v.types).sort().join(" | ") + (v.present !== v.possible ? ` (${v.present}/${v.possible} observed)` : "") : "Not observed";
function isUnder(path: string, roots: Set<string>) {
  if (roots.has(path)) return true;
  for (let i = path.indexOf("["); i !== -1; i = path.indexOf("[", i + 1)) {
    if (roots.has(path.slice(0, i))) return true;
  }
  return false;
}
export function compareContracts(before: string, after: string): Change[] {
  const old = shape(before), next = shape(after);
  const changes: Change[] = [];
  const emit = (path: string, kind: Change["kind"], a?: Entry, b?: Entry) => changes.push({ path, kind, before: typeLabel(a), after: typeLabel(b) });
  for (const [path, a] of old.entries) {
    const b = next.entries.get(path);
    if (!b) { emit(path, isUnder(path, next.emptyArrays) ? "uncertain" : "missing", a); continue; }
    const lost = [...a.types].some(t => !b.types.has(t));
    const gained = [...b.types].some(t => !a.types.has(t));
    if (lost) emit(path, "type-change", a, b);
    else if (gained) emit(path, "type-added", a, b);
    if (a.present / a.possible > b.present / b.possible) emit(path, "less-present", a, b);
  }
  for (const [path, b] of next.entries) if (!old.entries.has(path)) emit(path, isUnder(path, old.emptyArrays) ? "uncertain" : "added", undefined, b);
  return changes.sort((a,b) => a.path.localeCompare(b.path) || a.kind.localeCompare(b.kind));
}
