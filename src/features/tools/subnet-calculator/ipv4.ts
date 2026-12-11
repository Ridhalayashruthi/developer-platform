const IPV4_SIZE = 2 ** 32;

export function parseIpv4(input: string): number | null {
  const parts = input.trim().split('.');
  if (parts.length !== 4 || parts.some((part) => !/^(0|[1-9][0-9]{0,2})$/.test(part) || Number(part) > 255)) return null;
  return parts.reduce((value, part) => value * 256 + Number(part), 0);
}

export function formatIpv4(value: number): string {
  return [24, 16, 8, 0].map((shift) => Math.floor(value / 2 ** shift) % 256).join('.');
}

function parseMask(input: string): number | null {
  const clean = input.trim();
  if (/^\/?(?:[0-9]|[1-2][0-9]|3[0-2])$/.test(clean)) return Number(clean.replace(/^\//, ''));
  const mask = parseIpv4(clean);
  if (mask === null) return null;
  const binary = mask.toString(2).padStart(32, '0');
  return /^1*0*$/.test(binary) ? binary.split('0')[0].length : null;
}

export type Subnet = {
  address: string;
  prefix: number;
  cidr: string;
  network: string;
  netmask: string;
  wildcard: string;
  broadcast: string | null;
  first: string;
  last: string;
  total: number;
  usable: number;
  bits: string;
  lower: number;
  upper: number;
};

type Calculation = { result: Subnet; error?: never } | { result?: never; error: { field: 'address' | 'mask'; message: string } };

export function calculateSubnet(input: string, maskInput: string): Calculation {
  const parts = input.trim().split('/');
  if (parts.length > 2) return { error: { field: 'address', message: 'Enter one IPv4 address and one CIDR prefix, such as 192.0.2.42/27.' } };
  const address = parseIpv4(parts[0]);
  if (address === null) return { error: { field: 'address', message: 'Enter four numbers from 0 to 255, such as 192.0.2.42.' } };
  const inline = parts.length === 2;
  const prefix = parseMask(inline ? parts[1] : maskInput);
  if (prefix === null || (inline && !/^\d{1,2}$/.test(parts[1].trim()))) {
    return { error: { field: inline ? 'address' : 'mask', message: inline ? 'Use a CIDR prefix from /0 to /32.' : 'Use /0 to /32 or a contiguous netmask, such as 255.255.255.224.' } };
  }
  const total = 2 ** (32 - prefix);
  const lower = Math.floor(address / total) * total;
  const upper = lower + total - 1;
  const reserveEdges = prefix < 31;
  return { result: {
    address: formatIpv4(address), prefix,
    cidr: formatIpv4(lower) + '/' + prefix, network: formatIpv4(lower),
    netmask: formatIpv4(IPV4_SIZE - total), wildcard: formatIpv4(total - 1),
    broadcast: reserveEdges ? formatIpv4(upper) : null,
    first: formatIpv4(reserveEdges ? lower + 1 : lower), last: formatIpv4(reserveEdges ? upper - 1 : upper),
    total, usable: reserveEdges ? total - 2 : total,
    bits: address.toString(2).padStart(32, '0'), lower, upper,
  } };
}

export function isInSubnet(address: number, subnet: Subnet): boolean {
  return address >= subnet.lower && address <= subnet.upper;
}
