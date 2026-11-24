import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/** Public, canonical marketing pages only. Excludes Inspect and Connect login portals. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ['/', 'weekly', 1.0],
    ['/inspect', 'monthly', 0.9],
    ['/connect', 'monthly', 0.8],
    ['/digital-products', 'monthly', 0.8],
    ['/pricing', 'monthly', 0.7],
    ['/contact', 'monthly', 0.7],
    ['/privacy-policy', 'yearly', 0.2],
    ['/terms-of-service', 'yearly', 0.2],
  ] as const;

  return entries.map(([path, changeFrequency, priority]) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
