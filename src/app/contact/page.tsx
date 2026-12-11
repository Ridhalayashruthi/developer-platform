import type { Metadata } from 'next';
import Link from 'next/link';
import { Bug, Mail, MessageSquarePlus, Shield } from 'lucide-react';
import SiteInfoPage, { detailHeading, infoCard, infoLink } from '@/components/site-info/SiteInfoPage';
import { SUPPORT_EMAIL, supportMail } from '@/components/site-info/siteInfo';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact DevToolkit Hub for a tool issue, feature request, or privacy question.',
};

const reasons = [
  { title: 'Report a bug', subject: 'Bug report', description: 'Include the tool name, browser, what you expected, and what happened. A small example using dummy data helps.', Icon: Bug },
  { title: 'Suggest an improvement', subject: 'Feature suggestion', description: 'Tell me what you were trying to do and where you got stuck, or what would make the tool easier to use.', Icon: MessageSquarePlus },
  { title: 'Ask a privacy question', subject: 'Privacy question', description: 'Ask how a feature handles data or make a request about information you’ve shared by email.', Icon: Shield },
];

export default function ContactPage() {
  return (
    <SiteInfoPage current="/contact" title="Contact DevToolkit Hub" intro="Found a bug, have a feature idea, or want to ask about privacy? Email is the best way to reach me.">
      <section className={infoCard} aria-labelledby="contact-email">
        <h2 id="contact-email" className={detailHeading + ' flex items-center gap-2'}><Mail aria-hidden="true" className="size-5 shrink-0 text-brand" /> Email</h2>
        <a href={supportMail()} className={infoLink + ' inline-flex min-h-11 max-w-full items-center wrap-break-word'}>{SUPPORT_EMAIL}</a>
        <p className="text-sm">Please don’t send real passwords, API keys, tokens, or sensitive documents. A made-up example or a screenshot with private details removed is enough.</p>
      </section>
      <div className="grid gap-3 md:grid-cols-3">
        {reasons.map(({ title, description, subject, Icon }) => (
          <section key={title} className={infoCard + ' flex flex-col'}>
            <Icon aria-hidden="true" className="size-5 text-brand" />
            <h2 className="mt-3 font-semibold text-foreground">{title}</h2>
            <p className="mt-1 mb-3 text-sm">{description}</p>
            <a className={infoLink + ' mt-auto inline-flex min-h-11 items-center'} href={supportMail(subject)}>Start an email <span className="sr-only">about {subject.toLowerCase()}</span></a>
          </section>
        ))}
      </div>
      <p className="text-sm">For details on what’s sent when you use the site, see the <Link href="/privacy-policy" className={infoLink}>Privacy Policy</Link>.</p>
    </SiteInfoPage>
  );
}
