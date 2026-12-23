import type { MetadataRoute } from 'next';
import { EFFECT_GUIDE_PATH } from '@/features/coding-fixes/effectLoop';
import fs from 'fs';
import path from 'path';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://devtoolkit-hub.vercel.app';

function getActualToolSlugs(): string[] {
  const toolsDir = path.join(process.cwd(), 'src/app/tools');
  if (!fs.existsSync(toolsDir)) return [];

  return fs
    .readdirSync(toolsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('['))
    .map((entry) => entry.name);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/tools',
    '/interview',
    '/interview/sprint',
    '/roadmaps',
    '/ai',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  const mainPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.85,
  }));

  const toolPages: MetadataRoute.Sitemap = getActualToolSlugs().map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const codingGuide = { url: BASE_URL + EFFECT_GUIDE_PATH, lastModified: '2026-12-11' };
  return [...mainPages, codingGuide, ...toolPages];
}
