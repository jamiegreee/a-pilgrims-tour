import type { RouteStage } from '@/lib/routes';

export function RouteStages({ stages }: { stages: RouteStage[] }) {
  return (
    <ol className="mt-8 divide-y divide-slate-deep/10">
      {stages.map((stage) => (
        <li key={stage.label} className="py-6 first:pt-0 last:pb-0">
          <p className="text-sm font-medium text-forest">{stage.label} · {stage.km.replace('~', 'about ')}</p>
          <h3 className="mt-1 font-display text-2xl text-slate-deep">{stage.name}</h3>
          <p className="mt-2 leading-relaxed text-stone">{stage.desc}</p>
        </li>
      ))}
    </ol>
  );
}
