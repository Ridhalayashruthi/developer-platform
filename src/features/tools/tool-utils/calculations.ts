export function normalizeHex(input: string) {
  const h = input.trim().replace(/^#/, "");
  if (/^[a-f\d]{3}$/i.test(h)) return "#" + [...h.toUpperCase()].map((c) => c + c).join("");
  return /^[a-f\d]{6}$/i.test(h) ? "#" + h.toUpperCase() : null;
}

export function rgbOf(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255] as const;
}

export function contrastRatio(first: string, second: string) {
  function luminance(hex: string) {
    const values = rgbOf(hex).map((byte) => {
      const channel = byte / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
  }
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function epochToDate(input: string, unit: "seconds" | "milliseconds") {
  const text = input.trim();
  if (!/^-?\d+$/.test(text)) return null;
  const epoch = Number(text);
  const millis = unit === "seconds" ? epoch * 1000 : epoch;
  return Number.isSafeInteger(epoch) && Math.abs(millis) <= 8.64e15 ? new Date(millis) : null;
}

export function makePassword(length: number, groups: readonly string[]) {
  const pool = groups.join("");
  if (!pool.length || groups.some((group) => !group.length) || !Number.isInteger(length) || length < Math.max(8, groups.length) || length > 128) {
    throw new Error("Choose at least one character set and a length from 8 to 128.");
  }
  const limit = Math.floor(256 / pool.length) * pool.length;
  if (limit === 0) throw new Error("The character set is too large.");
  const random = new Uint8Array(length * 2);
  for (let attempt = 0; attempt < 256; attempt++) {
    let result = "";
    while (result.length < length) {
      crypto.getRandomValues(random);
      for (const byte of random) {
        if (byte < limit && result.length < length) result += pool[byte % pool.length];
      }
    }
    if (groups.every((group) => [...result].some((character) => group.includes(character)))) return result;
  }
  throw new Error("Could not generate a password for these options. Try again.");
}
