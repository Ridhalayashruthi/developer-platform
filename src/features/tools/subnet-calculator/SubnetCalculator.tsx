'use client';

import { useState } from 'react';
import { Copy } from 'lucide-react';
import { calculateSubnet, isInSubnet, parseIpv4 } from './ipv4';

const samples = [
  { label: '/24 office network', address: '192.168.1.42', mask: '24' },
  { label: '/27 worked example', address: '192.0.2.42', mask: '27' },
  { label: '/31 point-to-point', address: '192.0.2.10', mask: '31' },
  { label: '/32 single address', address: '192.0.2.42', mask: '32' },
];

const inputClass = 'w-full min-w-0 rounded-lg border border-control-border bg-inset px-3 py-2.5 font-mono text-base text-foreground placeholder:text-muted-foreground disabled:opacity-60';
const buttonClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-control-border bg-card px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary';

export default function SubnetCalculator() {
  const [address, setAddress] = useState('192.0.2.42');
  const [mask, setMask] = useState('27');
  const [comparison, setComparison] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const inline = address.includes('/');
  const { result, error } = calculateSubnet(address, mask);
  const number = parseIpv4(comparison);
  const count = (value: number) => value.toLocaleString('en-US');
  const rows = result ? [
    ['Network address', result.network],
    ['Broadcast address', result.broadcast ?? 'Not applicable'],
    ['Subnet mask', result.netmask],
    ['Wildcard mask', result.wildcard],
    ['First usable address', result.first],
    ['Last usable address', result.last],
    ['Total addresses', count(result.total)],
    [result.prefix === 31 ? 'Usable endpoints' : result.prefix === 32 ? 'Single host address' : 'Usable host addresses', count(result.usable)],
  ] : [];

  async function copyResults() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(['Network: ' + result.cidr, ...rows.map(([label, value]) => label + ': ' + value)].join('\n'));
      setCopyStatus('Results copied.');
    } catch {
      setCopyStatus('Could not copy. You can select the results to copy them.');
    }
  }

  return (
    <div className="space-y-4">
      <section aria-labelledby="subnet-input-heading" className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <h2 id="subnet-input-heading" className="text-lg font-semibold">Enter an IPv4 address</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-1.5">
            <label htmlFor="subnet-address" className="block text-sm font-medium">IP address or CIDR</label>
            <input id="subnet-address" className={inputClass} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={40}
              aria-invalid={error?.field === 'address' || undefined} aria-describedby="subnet-address-hint"
              value={address} onChange={(event) => { setAddress(event.target.value); setCopyStatus(''); }} />
            <p id="subnet-address-hint" className="text-xs leading-5 text-muted-foreground">For example: 192.0.2.42 or 192.0.2.42/27.</p>
          </div>
          <div className="min-w-0 space-y-1.5">
            <label htmlFor="subnet-mask" className="block text-sm font-medium">CIDR prefix or subnet mask</label>
            <input id="subnet-mask" className={inputClass} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={25} disabled={inline}
              aria-invalid={error?.field === 'mask' || undefined} aria-describedby="subnet-mask-hint"
              value={inline ? address.split('/')[1] || '' : mask} onChange={(event) => { setMask(event.target.value); setCopyStatus(''); }} />
            <p id="subnet-mask-hint" className="text-xs leading-5 text-muted-foreground">{inline ? 'Using the prefix from the address field.' : 'For example: 27, /27, or 255.255.255.224.'}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-subtle">Try an example:</span>
          {samples.map((sample) => (
            <button key={sample.mask} type="button" className={buttonClass}
              onClick={() => { setAddress(sample.address); setMask(sample.mask); setComparison(''); setCopyStatus(''); }}>
              {sample.label}
            </button>
          ))}
        </div>
        <div role="status" className="mt-2 text-sm text-danger">{error?.message}</div>
      </section>
      {result && (
        <section aria-labelledby="subnet-result-heading" className="rounded-2xl border border-border bg-card p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="subnet-result-heading" className="text-sm font-semibold text-subtle">Resulting network</h2>
              <p className="mt-1 font-mono text-2xl font-semibold text-brand sm:text-3xl" data-testid="subnet-cidr">{result.cidr}</p>
            </div>
            <button type="button" className={buttonClass} onClick={() => void copyResults()}><Copy aria-hidden="true" className="size-4" /> Copy results</button>
          </div>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {rows.map(([label, value]) => (
              <div key={label} className="min-w-0 bg-inset px-3 py-3">
                <dt className="text-xs font-medium leading-5 text-subtle">{label}</dt>
                <dd className="mt-1 wrap-break-word font-mono text-sm font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          {result.prefix >= 31 && <p className="mt-3 text-sm leading-6 text-subtle">{result.prefix === 31 ? 'Both addresses are usable as endpoints on an IPv4 point-to-point link. There is no directed broadcast address.' : 'A /32 identifies one address, not a range of hosts. There is no separate broadcast address.'}</p>}

          <div className="mt-5 border-t border-border pt-4">
            <h3 className="text-sm font-semibold">See which bits belong to the network</h3>
            <p className="mt-1 text-sm text-muted-foreground">{result.prefix} network bits · {32 - result.prefix} host bits</p>
            <div className="mt-3 flex flex-wrap gap-2" role="img" aria-label={`Binary address: ${result.bits}. First ${result.prefix} bits identify the network.`}>
              {[0, 8, 16, 24].map((start) => (
                <span key={start} aria-hidden="true" className="inline-flex overflow-hidden rounded-md border border-border font-mono text-sm tracking-wider">
                  {result.bits.slice(start, start + 8).split('').map((bit, index) => (
                    <span key={index} className={start + index < result.prefix ? 'bg-brand-soft px-0.5 py-1 text-brand' : 'bg-inset px-0.5 py-1 text-muted-foreground'}>{bit}</span>
                  ))}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-5 border-t border-border pt-4">
            <label htmlFor="subnet-compare" className="block text-sm font-semibold">Is another address in this subnet?</label>
            <input id="subnet-compare" className={`${inputClass} mt-2 sm:max-w-sm`} autoComplete="off" autoCapitalize="off" spellCheck={false}
              maxLength={25} value={comparison} onChange={(event) => setComparison(event.target.value)} placeholder="e.g. 192.0.2.62" aria-describedby="subnet-comparison" />
            <p id="subnet-comparison" role="status" className="mt-1.5 text-sm text-subtle">
              {comparison.trim() && (number === null ? 'Enter a valid IPv4 address to check membership.' : isInSubnet(number, result) ? `Yes. ${comparison.trim()} is in ${result.cidr}.` : `No. ${comparison.trim()} is outside ${result.cidr}.`)}
            </p>
          </div>
          <p role="status" className="mt-1 text-sm text-subtle">{copyStatus}</p>
        </section>
      )}
    </div>
  );
}
