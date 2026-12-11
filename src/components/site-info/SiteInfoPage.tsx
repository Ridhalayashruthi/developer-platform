import type { ReactNode } from 'react';
import Link from 'next/link';
import { SITE_INFO_PAGES, type SiteInfoHref } from './siteInfo';

export const infoLink = 'font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand';
export const infoCard = 'min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-6';
export const detailHeading = 'text-lg font-semibold text-foreground sm:text-xl';

type Section = { id: string; title: string; content: ReactNode };

export function PolicySections({ sections }: { sections: Section[] }) {
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-[11rem_minmax(0,1fr)] lg:gap-6">
      <nav aria-label="On this page" className={infoCard + ' self-start md:sticky md:top-24'}>
        <p className="font-semibold text-foreground">On this page</p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 md:flex-col md:gap-1">
          {sections.map(({ id, title }) => <li key={id}><a href={'#' + id} className={infoLink + ' inline-block py-1'}>{title}</a></li>)}
        </ul>
      </nav>
      <div className="grid min-w-0 gap-4">
        {sections.map(({ id, title, content }) => (
          <section key={id} aria-labelledby={id} className={infoCard}>
            <h2 id={id} className={detailHeading + ' scroll-mt-28'}>{title}</h2>
            <div className="mt-2 space-y-3">{content}</div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function SiteInfoPage({ current, title, intro, updated, children }: {
  current: SiteInfoHref;
  title: string;
  intro: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-5xl space-y-5 px-4 pt-6 pb-2 text-sm leading-relaxed text-subtle sm:space-y-6 sm:px-6 sm:pt-10 sm:text-base">
      <header className="rounded-2xl border border-border bg-card p-5 sm:p-8">
        <p className="text-xs font-semibold tracking-wide text-brand uppercase">Company &amp; Legal</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl">{intro}</p>
        {updated && <p className="mt-3 text-sm text-muted-foreground">Updated <time dateTime={updated}>{new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updated))}</time></p>}
      </header>
      <nav aria-label="Company and legal pages">
        <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {SITE_INFO_PAGES.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={href === current ? 'page' : undefined}
                className={'flex min-h-11 items-center justify-center rounded-lg border px-2.5 py-2 text-center text-sm font-semibold sm:px-4 ' +
                  (href === current ? 'border-ring bg-brand-soft text-brand' : 'border-border bg-card text-foreground hover:bg-secondary')}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </article>
  );
}
