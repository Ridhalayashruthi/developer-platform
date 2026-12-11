import type { Metadata } from 'next';
import Link from 'next/link';
import SiteInfoPage, { PolicySections, infoLink } from '@/components/site-info/SiteInfoPage';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using DevToolkit Hub’s browser tools, estimates, and learning resources.',
};

const sections = [
  {
    id: 'using-the-site',
    title: 'Using the site',
    content: <>
      <p>These terms apply to DevToolkit Hub’s tools, interview practice, and learning resources. You can use them for personal, educational, or work purposes. Don’t use the site to break the law, misuse someone else’s data, disrupt the service, or make automated requests that overload it.</p>
      <p>Only process files and information you have permission to use. Avoid sharing passwords, private tokens, client data, or confidential documents in interview searches or support emails.</p>
    </>,
  },
  {
    id: 'check-critical-results',
    title: 'Check critical results',
    content: <>
      <p>The tools and learning material are provided as is. Output can be incomplete or wrong, and features may change or be unavailable. Check results before relying on them in production or making a decision.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Salary and freelance results are estimates, not financial or tax advice.</li>
        <li>Token counts are planning estimates; check exact limits and costs with your model provider.</li>
        <li>The PDF Signer adds a visible signature. It does not verify identity, provide a certificate-backed digital signature, or establish that a document will be accepted by the recipient.</li>
      </ul>
      <p>Nothing here limits rights that applicable law doesn’t allow us to limit.</p>
    </>,
  },
  {
    id: 'external-resources',
    title: 'External resources',
    content: <p>Interview results and tool guides may link to independent websites. Those sites control their own content, licenses, and privacy practices. Follow the relevant license if you reuse a community answer or code sample.</p>,
  },
  {
    id: 'questions',
    title: 'Questions and updates',
    content: <p>For questions about these terms, use the <Link href="/contact" className={infoLink}>Contact page</Link>. See the <Link href="/privacy-policy" className={infoLink}>Privacy Policy</Link> for how the site handles inputs and visits. If the terms change, the update date at the top of this page will change.</p>,
  },
];

export default function TermsPage() {
  return (
    <SiteInfoPage current="/terms" title="Terms of Service" updated="2026-12-11" intro="The rules for using DevToolkit Hub and what to check before relying on a result.">
      <PolicySections sections={sections} />
    </SiteInfoPage>
  );
}
