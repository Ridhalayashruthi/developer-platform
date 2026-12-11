// Keep arbitrary expressions off the main thread so the UI can stop slow matches.
export const regexWorkerSource = `
self.onmessage = ({ data: { pattern, flags, text } }) => {
  try {
    const regex = new RegExp(pattern, flags);
    const iterator = regex.global ? text.matchAll(regex) : [regex.exec(text)].values();
    const matches = [];
    let capped = false;
    for (const match of iterator) {
      if (!match) continue;
      if (matches.length >= 200) { capped = true; break; }
      matches.push({ text: match[0], index: match.index, groups: match.slice(1) });
    }
    self.postMessage({ matches, capped });
  } catch (error) {
    self.postMessage({ error: error.message || 'Invalid regular expression.' });
  }
};
`;
