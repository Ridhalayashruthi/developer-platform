import type { JwtInfo as JwtInfoType } from './types';

interface JwtInfoProps {
  info: JwtInfoType;
}

export default function JwtInfo({ info }: JwtInfoProps) {
  if (!info.algorithm) return null;

  return (
    <div className="mb-5 rounded-lg border border-control-border bg-secondary/40 p-4">
      <h3 className="mb-3 text-sm font-semibold text-subtle">
        JWT Information
      </h3>

      <div className="space-y-2 text-sm">
        <Row label="Algorithm" value={info.algorithm} />
        <Row label="Type" value={info.type} />
        <Row label="Issued (UTC)" value={info.issuedAt ?? '-'} />
        <Row label="Expires (UTC)" value={info.expiresAt ?? '-'} />

        <div className="flex justify-between">
          <span className="text-muted-foreground">Expiration claim</span>

          <span
            className={
              info.status === 'Not expired'
                ? 'text-success'
                : info.status === 'Expired'
                ? 'text-danger'
                : 'text-warning'
            }
          >
            {info.status}
          </span>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>

      <span>{value}</span>
    </div>
  );
}
