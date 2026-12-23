import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="RidhaStack home" className="inline-flex min-w-0 items-center gap-2.5 text-xl font-bold tracking-tight text-foreground hover:text-brand transition sm:text-2xl">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8.5 12 4l8 4.5-8 4.5-8-4.5Z"/><path d="m4 12.5 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5"/>
        </svg>
      </span>
      <span>Ridha<span className="text-brand">Stack</span></span>
    </Link>
  );
}
