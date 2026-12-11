import type { MetadataRoute } from 'next';
import { EFFECT_GUIDE_PATH } from '@/features/coding-fixes/effectLoop';
import fs from 'fs';
import path from 'path';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://devtoolkit-hub.vercel.app';

const INTERVIEW_TOPICS = [
  'React',
  'TypeScript',
  'JavaScript',
  'System Design',
  'DSA',
  'Next.js',
];

function getActualToolSlugs(): string[] {
  const toolsDir = path.join(process.cwd(), 'src/app/tools');
  if (!fs.existsSync(toolsDir)) return [];

  return fs
    .readdirSync(toolsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('['))
    .map((entry) => entry.name);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    '',
    '/tools',
    '/interview',
    '/roadmaps',
    '/ai',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  const mainPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.85,
  }));

  const toolPages: MetadataRoute.Sitemap = getActualToolSlugs().map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const interviewTopicPages: MetadataRoute.Sitemap = INTERVIEW_TOPICS.map(
    (topic) => ({
      url: `${BASE_URL}/interview?q=${encodeURIComponent(topic)}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  );

  const codingGuide = { url: BASE_URL + EFFECT_GUIDE_PATH, lastModified: '2026-12-11' };
  return [...mainPages, codingGuide, ...toolPages, ...interviewTopicPages];
}
