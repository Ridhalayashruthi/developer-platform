import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="DevWorkKit home" className="inline-flex min-w-0 items-center gap-2.5 text-xl font-bold tracking-tight text-foreground hover:text-brand transition sm:text-2xl">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M9 12l-2 2 2 2m6-4 2 2-2 2"/>
        </svg>
      </span>
      <span>Dev<span className="text-brand">WorkKit</span></span>
    </Link>
  );
}
