import type { Metadata } from 'next';
import Link from 'next/link';
import SiteInfoPage, { PolicySections, infoLink } from '@/components/site-info/SiteInfoPage';
import { SUPPORT_EMAIL, supportMail } from '@/components/site-info/siteInfo';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What stays on your device and what DevWorkKit receives when you search, visit, or email the site.',
};

const sections = [
  {
    id: 'on-your-device',
    title: 'On your device',
    content: <>
      <p>Browser tools such as the PDF Signer, JSON Formatter, JSON Payload Redactor, Bug Report Studio, JWT Decoder, and Token &amp; Context Planner process files, text, and results on your device. The site doesn’t need an upload or an account to run those tools.</p>
      <p>Theme preferences, roadmap progress, and interview question-bank progress are saved in this browser. Clearing the site’s browser data removes those settings and progress. Roadmap backups you export are saved wherever you choose to keep them. Interview Sprint scores and report drafts are held in page memory until the page is refreshed or closed.</p>
    </>,
  },
  {
    id: 'interview-search',
    title: 'Interview search',
    content: <>
      <p>Using Search Q&amp;A sends your search text, selected difficulty, and result page number to the DevWorkKit server to find relevant questions. The server may look up community answers through the Stack Exchange API using predefined technical terms, such as <em>React</em> or <em>useEffect</em>. It doesn’t pass your full search text, difficulty, or browser identity to Stack Exchange.</p>
      <p>Use general technical examples instead of sensitive or personal information. If you share a question-bank view, the link can contain your search text and filters. External results open on another site, where that site’s policies apply. See the <a href="https://stackoverflow.com/legal/privacy-policy" className={infoLink}>Stack Overflow privacy policy</a>.</p>
    </>,
  },
  {
    id: 'hosting-analytics',
    title: 'Hosting and analytics',
    content: <>
      <p>Vercel hosts the site. To deliver pages and run features like interview search, the hosting service receives technical request information, such as the requested URL, IP address, and browser details. See <a href="https://vercel.com/legal/privacy-notice" className={infoLink}>Vercel’s privacy notice</a>.</p>
      <p>The production site uses Google Analytics 4 to understand visits and usage. Preview deployments do not load Analytics. Analytics may use cookies and collect page URLs, browser and device details, and approximate location. Browser-tool inputs and results are not sent to Analytics by those tools. See <a href="https://policies.google.com/technologies/partner-sites" className={infoLink}>how Google uses data from partner sites</a>.</p>
      <p>You can manage cookies and site data in your browser or use the <a href="https://tools.google.com/dlpage/gaoptout" className={infoLink}>Google Analytics opt-out add-on</a> in supported browsers.</p>
    </>,
  },
  {
    id: 'advertising',
    title: 'Advertising',
    content: <p>DevWorkKit does not currently serve ads. If advertising is introduced, this policy will be updated to explain the providers involved, the data they handle, and the available choices.</p>,
  },
  {
    id: 'contact-and-requests',
    title: 'Contact and requests',
    content: <>
      <p>If you email the project, your email address and the information you choose to share are used to respond or investigate the issue. Please use example data in bug reports and remove private details from screenshots.</p>
      <p>For privacy questions or requests about information you’ve shared, write to <a href={supportMail('Privacy request')} className={infoLink + ' wrap-break-word'}>{SUPPORT_EMAIL}</a> or see the <Link href="/contact" className={infoLink}>Contact page</Link>.</p>
    </>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteInfoPage current="/privacy-policy" title="Privacy Policy" updated="2026-12-23" intro="Your browser-tool inputs stay on your device. Interview search, hosting, analytics, and email work differently. Here’s what each sends and why.">
      <PolicySections sections={sections} />
    </SiteInfoPage>
  );
}
