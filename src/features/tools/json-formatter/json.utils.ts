// Parse only to validate. Formatting raw tokens avoids changing large integers,
// exponent spelling, escaped strings, or duplicate object keys.
function tokensFrom(input: string): string[] {
  JSON.parse(input);
  return input.match(/"(?:\\[\s\S]|[^"\\])*"|[{}\[\],:]|[^{}\[\],:\s"]+/g) ?? [];
}

export function beautifyJSON(input: string, width: 2 | 4 = 2) {
  const tokens = tokensFrom(input);
  let depth = 0;
  const line = () => '\n' + ' '.repeat(depth * width);
  let size = 0;
  const render = (token: string, index: number) => {
    if (token === '{' || token === '[') {
      depth++;
      if (depth > 200) throw new Error('This document is nested too deeply to format. Try Minify instead.');
      return token + (tokens[index + 1] === (token === '{' ? '}' : ']') ? '' : line());
    }
    if (token === '}' || token === ']') {
      depth--;
      return (tokens[index - 1] === (token === '}' ? '{' : '[') ? '' : line()) + token;
    }
    if (token === ',') return token + line();
    if (token === ':') return ': ';
    return token;
  };
  return tokens.map((token, index) => {
    const piece = render(token, index);
    size += piece.length;
    if (size > 4_000_000) throw new Error('Formatted output would be too large. Try Minify or a smaller document.');
    return piece;
  }).join('');
}

export function minifyJSON(input: string) {
  return tokensFrom(input).join('');
}

export function downloadJSON(content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'formatted.json';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function validateJSON(text: string) {
  try {
    JSON.parse(text);
    return { valid: true, error: '' };
  } catch (err) {
    return { valid: false, error: err instanceof Error ? err.message : 'Invalid JSON.' };
  }
}
