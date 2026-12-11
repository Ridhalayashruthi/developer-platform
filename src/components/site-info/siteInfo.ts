export const SUPPORT_EMAIL = 'shruthilakshmanan21@gmail.com';

export const SITE_INFO_PAGES = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
] as const;

export type SiteInfoHref = (typeof SITE_INFO_PAGES)[number]['href'];

export function supportMail(subject?: string) {
  return 'mailto:' + SUPPORT_EMAIL + (subject ? '?subject=' + encodeURIComponent('DevToolkit Hub: ' + subject) : '');
}
