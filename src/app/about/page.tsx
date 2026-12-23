import type { Metadata } from 'next';
import Link from 'next/link';
import { Braces, Map, MessagesSquare } from 'lucide-react';
import SiteInfoPage, { detailHeading, infoCard, infoLink } from '@/components/site-info/SiteInfoPage';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Meet the developer behind RidhaStack and see how its browser tools, interview practice, and learning roadmaps work.',
};

const entryPoints = [
  { href: '/tools', title: 'Solve a quick task', link: 'Browse all tools', description: 'Format JSON, sign a PDF, or check an IPv4 subnet without sending your tool input to the server.', Icon: Braces },
  { href: '/interview', title: 'Practise for an interview', link: 'Open Interview Practice', description: 'Explore the question bank, reveal worked answers, and find related community discussions by topic.', Icon: MessagesSquare },
  { href: '/roadmaps', title: 'Plan what to learn next', link: 'Explore Roadmaps', description: 'Follow a track, mark milestones, and export a backup of your progress when you need it.', Icon: Map },
];

export default function AboutPage() {
  return (
    <SiteInfoPage current="/about" title="About RidhaStack" intro="An independent project for developers who want a quick tool, a useful interview question, or a clear place to start learning.">
      <section className={infoCard} aria-labelledby="why-hub">
        <h2 id="why-hub" className={detailHeading}>Why I built it</h2>
        <p className="mt-2">I’m <strong className="text-foreground">Ridhalayasruthi Lakshmanan</strong>, a frontend engineer with over four years of experience building web applications. I started this project as DevToolkit Hub, now RidhaStack, for the small jobs that interrupt a workday: making a messy API response readable, checking a regex, or signing a PDF without uploading it.</p>
        <p className="mt-3">You can use the tools and learning features without an account. Browser utilities handle inputs on your device. Interview search is different: it sends your query to the site to find matches. The <Link href="/privacy-policy" className={infoLink}>Privacy Policy</Link> explains the difference.</p>
      </section>
      <section aria-labelledby="start-here">
        <h2 id="start-here" className={detailHeading + ' mb-3'}>Start with what you need</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {entryPoints.map(({ href, title, link, description, Icon }) => (
            <div key={href} className={infoCard + ' flex flex-col'}>
              <Icon aria-hidden="true" className="size-5 text-brand" />
              <h3 className="mt-3 font-semibold text-foreground">{title}</h3>
              <p className="mt-1 mb-3 text-sm">{description}</p>
              <Link href={href} className={infoLink + ' mt-auto inline-flex min-h-11 items-center'}>{link}</Link>
            </div>
          ))}
        </div>
      </section>
      <p className="text-sm">Something not working the way you expected? <Link href="/contact" className={infoLink}>Tell me about it</Link>.</p>
    </SiteInfoPage>
  );
}
