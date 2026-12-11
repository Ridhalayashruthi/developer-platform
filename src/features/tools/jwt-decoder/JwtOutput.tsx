'use client';

import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import type { DecodedJwt } from './types';

interface JwtOutputProps {
  decoded: DecodedJwt;
  error: string;
}

export default function JwtOutput({ decoded, error }: JwtOutputProps) {
  const [copied, setCopied] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);
  const hasResult = !!decoded.header;

  const copy = async (text: string, type: string) => {
    if (!text) return;

    await navigator.clipboard.writeText(text);

    setCopied(type);

    setTimeout(() => {
      setCopied('');
    }, 2000);
  };

  const copyAll = async () => {
    const text = `Header
  ${decoded.header}
  
  Payload
  ${decoded.payload}
  
  Signature
  ${decoded.signature}`;

    await navigator.clipboard.writeText(text);

    setCopiedAll(true);

    setTimeout(() => {
      setCopiedAll(false);
    }, 2000);
  };

  return (
    <div className='h-[500px] rounded-xl border border-control-border bg-card p-5 flex flex-col'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-medium text-subtle'>Decoded Token</h3>

        {hasResult && !error && (
          <div className='flex items-center gap-2'>
            <span className='rounded-full bg-success-soft/70 px-3 py-1 text-xs font-medium text-success'>
              ✓ {decoded.info.status}
            </span>

            <button
              onClick={copyAll}
              className='rounded-md p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground'
            >
              {copiedAll ? (
                <Check className='h-4 w-4 text-success' />
              ) : (
                <Copy className='h-4 w-4' />
              )}
            </button>
          </div>
        )}
      </div>

      {error ? (
        <div className='mt-4 rounded-lg border border-danger/45 bg-danger-soft/70 p-3 text-danger'>
          {error}
        </div>
      ) : hasResult ? (
        <>
          {/* JWT Info */}
          <div className='mt-3 border-b border-control-border pb-3 text-sm text-muted-foreground'>
            <span>{decoded.info.algorithm}</span>

            <span className='mx-2'>•</span>

            <span>{decoded.info.type}</span>

            <span className='mx-2'>•</span>

            <span>{decoded.info.expiresAt}</span>
          </div>

          <div className='mt-4 flex-1 overflow-auto space-y-6'>
            <Section
              title='Header'
              value={decoded.header}
              copied={copied === 'header'}
              onCopy={() => copy(decoded.header, 'header')}
            />

            <Section
              title='Payload'
              value={decoded.payload}
              copied={copied === 'payload'}
              onCopy={() => copy(decoded.payload, 'payload')}
            />

            <Section
              title='Signature'
              value={decoded.signature}
              copied={copied === 'signature'}
              onCopy={() => copy(decoded.signature, 'signature')}
            />
          </div>
        </>
      ) : (
        <div className='flex flex-1 items-center justify-center text-muted-foreground'>
          Paste a JWT token and click{' '}
          <span className='mx-1 font-medium'>Decode</span>.
        </div>
      )}
    </div>
  );
}

interface SectionProps {
  title: string;
  value: string;
  copied: boolean;
  onCopy: () => void;
}

function Section({ title, value, copied, onCopy }: SectionProps) {
  return (
    <div>
      <div className='mb-2 flex items-center justify-between'>
        <h4 className='text-sm font-medium text-muted-foreground'>{title}</h4>

        <button
          onClick={onCopy}
          className='rounded-md p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground'
        >
          {copied ? (
            <Check className='h-4 w-4 text-success' />
          ) : (
            <Copy className='h-4 w-4' />
          )}
        </button>
      </div>

      <pre className='overflow-x-auto rounded-lg border border-control-border bg-inset p-4 whitespace-pre-wrap break-words'>
        {value}
      </pre>
    </div>
  );
}
