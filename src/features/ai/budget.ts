export const PROFILES = {
  prose: { label: 'English prose (about 4 characters/token)', charsPerToken: 4 },
  code: { label: 'Code or JSON (about 3 characters/token)', charsPerToken: 3 },
  cautious: { label: 'Mixed text (about 2 characters/token)', charsPerToken: 2 },
} as const;
export type Profile = keyof typeof PROFILES;
export const MAX_PROMPT = 200_000;

export function parseBudget(value: string, minimum: number): number | null {
  if (!/^\d{1,8}$/.test(value)) return null;
  const amount = Number(value);
  return amount >= minimum && amount <= 10_000_000 ? amount : null;
}

export function estimateContext(text: string, profile: Profile, context: number, output: number, extra: number) {
  const characters = [...text].length;
  const words = text.trim().match(/\S+/gu)?.length ?? 0;
  const input = Math.ceil(characters / PROFILES[profile].charsPerToken);
  const committed = input + output + extra;
  return { characters, words, input, committed, remaining: context - committed, ratio: committed / context };
}
