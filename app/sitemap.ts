import type { MetadataRoute } from 'next';
import { readCatalog } from '../lib/catalog';
import { productPath, SITE_ORIGIN } from '../lib/site-urls';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items } = await readCatalog();
  const urls = new Set([SITE_ORIGIN + '/']);
  for (const item of items) {
    if (item.published && item.slug) urls.add(SITE_ORIGIN + productPath(item.slug));
  }
  return [...urls].map((url) => ({ url }));
}
