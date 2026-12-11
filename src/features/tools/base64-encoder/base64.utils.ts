export function encodeBase64(text: string, urlSafe = false) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  const encoded = btoa(binary);
  return urlSafe ? encoded.replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '') : encoded;
}

export function decodeBase64(text: string) {
  const clean = text.replace(/[\t\n\f\r ]+/g, '');
  if (!clean) throw new Error('Enter Base64 text to decode.');
  if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(clean) || (/[+\/]/.test(clean) && /[-_]/.test(clean))
    || (clean.includes('=') && clean.length % 4 !== 0)) {
    throw new Error('Invalid Base64. Check for unexpected characters or incorrect padding.');
  }
  let binary;
  try { binary = atob(clean.replaceAll('-', '+').replaceAll('_', '/')); }
  catch { throw new Error('Invalid Base64. Check that you pasted the complete value.'); }
  try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Uint8Array.from(binary, (byte) => byte.charCodeAt(0))); }
  catch { throw new Error('This Base64 is valid but does not contain UTF-8 text. It may encode a binary file.'); }
}

export function downloadText(text: string, filename = 'base64-output.txt') {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
