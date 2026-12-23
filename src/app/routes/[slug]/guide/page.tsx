import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { guides } from '@/lib/guides';
import { routes } from '@/lib/routes';
import { RouteStages } from '@/components/route-stages';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = routes[slug];
  const guide = guides[slug];
  if (!route || !guide) return {};
  return {
    title: `Planning guide: ${route.name} — A Pilgrim's Tour`,
    description: guide.summary,
    alternates: { canonical: `/routes/${slug}/guide` },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = routes[slug];
  const guide = guides[slug];
  if (!route || !guide) notFound();

  const sections = [
    { title: 'When to go', body: guide.whenToGo },
    { title: 'Getting to the start', body: guide.gettingThere },
    { title: 'Getting home', body: guide.gettingAway },
    { title: 'Terrain and fitness', body: guide.terrain },
    { title: 'Finding your way', body: guide.navigation },
    guide.planAhead,
  ];

  return (
    <>
      <article className="bg-parchment px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Link href={`/routes/${slug}`} className="text-sm font-medium text-forest underline underline-offset-4">{route.name}</Link>
          <h1 className="mt-6 font-display text-4xl leading-tight text-slate-deep sm:text-5xl">Planning guide: {route.name}</h1>
          <p className="mt-5 text-lg leading-relaxed text-stone">{guide.summary}</p>
          <p className="mt-5 font-medium text-slate-deep">{route.distance} · {route.duration} · {route.difficulty}</p>
          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-2xl text-slate-deep">{section.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-stone">{section.body}</p>
              </section>
            ))}
            <section>
              <h2 className="font-display text-2xl text-slate-deep">Check before you go</h2>
              <p className="mt-3 text-lg leading-relaxed text-stone">Tides, timetables and opening times change. These are good places to confirm them.</p>
              <ul className="mt-4 space-y-3">
                {guide.links.map((link) => (
                  <li key={link.href}><a href={link.href} className="font-medium text-forest underline underline-offset-4">{link.label}</a></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl text-slate-deep">The walk, stage by stage</h2>
          <RouteStages stages={route.stages} />
        </div>
      </section>
      <section className="bg-forest px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl text-white sm:text-4xl">Would you like a hand with the arrangements?</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">We can book your stays and move your bags, or you can use our route pack and arrange it yourself.</p>
          <Link href={`/routes/${slug}#ways-to-walk`} className="mt-7 inline-block rounded-md bg-white px-8 py-3.5 font-medium text-forest transition-colors hover:bg-parchment">Compare options and prices</Link>
        </div>
      </section>
    </>
  );
}
