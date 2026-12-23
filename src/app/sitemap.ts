import type { MetadataRoute } from 'next';
import { ukRouteSlugs } from '@/lib/routes';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/routes', '/how-it-works', '/about', '/enquire', '/privacy'];
  const routePages = ukRouteSlugs.flatMap((slug) => [`/routes/${slug}`, `/routes/${slug}/guide`]);
  return [...pages, ...routePages].map((path) => ({ url: `${SITE_URL}${path}` }));
}
