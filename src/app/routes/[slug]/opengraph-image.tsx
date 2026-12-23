import { ogImage, ogSize } from '@/lib/og-image';
import { routes, routeSlugs } from '@/lib/routes';

export const alt = 'Route name, distance and time to allow';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return routeSlugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = routes[slug];
  if (!route) return new Response('Not found', { status: 404 });
  return ogImage({ eyebrow: `A Pilgrim’s Tour · ${route.country}`, title: route.name, detail: `${route.distance} · ${route.duration}` });
}
