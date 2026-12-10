import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='min-h-[70vh] flex flex-col items-center justify-center px-4 text-center'>
      <p className='text-sm font-mono text-muted-foreground mb-2'>
        404 — PAGE NOT FOUND
      </p>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight mb-3'>
        Page not found
      </h1>
      <p className='text-muted-foreground max-w-md mb-8'>
        This link may be outdated or mistyped. Browse the tools and guides
        currently available on DevToolkit Hub.
      </p>

      <div className='flex flex-wrap justify-center gap-3'>
        <Link
          href='/tools'
          className='px-5 py-2.5 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition'
        >
          Browse all tools
        </Link>
        <Link
          href='/interview'
          className='px-5 py-2.5 rounded-lg border border-border font-medium hover:bg-muted transition'
        >
          Interview Q&amp;A
        </Link>
        <Link
          href='/roadmaps'
          className='px-5 py-2.5 rounded-lg border border-border font-medium hover:bg-muted transition'
        >
          Career Roadmaps
        </Link>
        <Link
          href='/ai'
          className='px-5 py-2.5 rounded-lg border border-border font-medium hover:bg-muted transition'
        >
          AI Lab
        </Link>
      </div>
    </div>
  );
}
