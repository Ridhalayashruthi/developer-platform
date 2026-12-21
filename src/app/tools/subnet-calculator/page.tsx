import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import SubnetCalculator from '@/features/tools/subnet-calculator/SubnetCalculator';

const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://devtoolkit-hub.vercel.app';
const url = site + '/tools/subnet-calculator';
const description = 'Calculate an IPv4 subnet from an IP address and CIDR prefix or netmask. Get the network, broadcast address, usable host range, wildcard mask, and address count.';

export const metadata: Metadata = {
  title: 'IPv4 Subnet Calculator | CIDR, Netmask & Host Range',
  description,
  alternates: { canonical: url },
  openGraph: { title: 'IPv4 Subnet Calculator', description, url, type: 'website' },
};

const reference = [
  ['/16', '255.255.0.0', '65,534'],
  ['/24', '255.255.255.0', '254'],
  ['/26', '255.255.255.192', '62'],
  ['/27', '255.255.255.224', '30'],
  ['/28', '255.255.255.240', '14'],
  ['/30', '255.255.255.252', '2'],
  ['/31', '255.255.255.254', '2 (point-to-point)'],
  ['/32', '255.255.255.255', '1 (single address)'],
];

export default function SubnetCalculatorPage() {
  return (
    <ToolPageShell href="/tools/subnet-calculator" title="IPv4 Subnet Calculator"
      description="Enter an IP address and CIDR prefix or subnet mask to find the network, broadcast address, and usable host range. Your inputs stay in your browser.">
        <SubnetCalculator />
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="subnet-example-16">
          <h2 id="subnet-example-16" className="text-xl font-semibold">What is a /16 subnet mask?</h2>
          <p className="mt-3 text-sm leading-6 text-subtle">
            A <code>/16</code> prefix is the same as the subnet mask <code>255.255.0.0</code>.
            Enter <code>172.16.42.10</code> as the IP address and either <code>/16</code> or <code>255.255.0.0</code> in the mask field.
            Both give the network address <code>172.16.0.0</code>.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="subnet-guide">
          <h2 id="subnet-guide" className="text-xl font-semibold">Worked example: 192.0.2.42/27</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-6 text-subtle">
            <li>A /27 uses 27 bits for the network and leaves 5 bits for addresses inside it. That makes a block of 2⁵ = 32 addresses.</li>
            <li>The blocks in the last octet start at 0, 32, 64, and so on. The number 42 falls in the block from 32 to 63.</li>
            <li>The network is <code className="font-mono text-foreground">192.0.2.32/27</code>. The broadcast is <code className="font-mono text-foreground">192.0.2.63</code>, and the 30 usable addresses run from <code className="font-mono text-foreground">192.0.2.33</code> to <code className="font-mono text-foreground">192.0.2.62</code>.</li>
          </ol>
        </section>
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="cidr-reference">
          <h2 id="cidr-reference" className="text-xl font-semibold">Common IPv4 subnet masks</h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead><tr className="border-b border-border text-subtle"><th scope="col" className="py-2 pr-2">CIDR</th><th scope="col" className="py-2 pr-2">Netmask</th><th scope="col" className="py-2">Usable addresses</th></tr></thead>
            <tbody className="divide-y divide-border">{reference.map(([cidr, mask, hosts]) => <tr key={cidr}><th scope="row" className="py-2 pr-2 font-mono font-medium">{cidr}</th><td className="py-2 pr-2 font-mono text-subtle">{mask}</td><td className="py-2 text-subtle">{hosts}</td></tr>)}</tbody>
          </table>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            The usable counts exclude network and broadcast addresses for /0 through /30. <a className="text-brand underline" href="https://www.rfc-editor.org/rfc/rfc3021">RFC 3021</a> allows both /31 endpoints on point-to-point links. A /32 denotes one address.
          </p>
        </section>
    </ToolPageShell>
  );
}
