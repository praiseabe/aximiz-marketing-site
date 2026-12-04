import Link from 'next/link';
import { packages } from '@/lib/packages';

export default function PackageCards() {
  return (
    <div className="grid gap-px border border-ink bg-ink md:grid-cols-3">
      {packages.map((p, i) => {
        const featured = i === 1;
        return (
          <article key={p.name} className={`flex flex-col p-8 sm:p-10 ${featured ? 'bg-ink text-paper' : 'bg-paper'}`}>
            <div className="flex items-center justify-between">
              <h3 className="h-display text-3xl">{p.name}</h3>
            </div>
            <p className="mt-6"><span className="h-display text-6xl">{p.price}</span><span className={featured ? 'text-white/60' : 'text-muted'}> {p.suffix}</span></p>
            <p className={`mt-4 ${featured ? 'text-white/75' : 'text-muted'}`}>{p.description}</p>
            <ul className={`mt-8 flex-1 space-y-3 border-t pt-6 text-sm ${featured ? 'border-white/20' : 'border-line'}`}>
              {p.features.map((f) => (
                <li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.55em] h-[2px] w-3 shrink-0 bg-current" />{f}</li>
              ))}
            </ul>
            <Link href={`/pages/${p.handle}`} className={`mt-10 ${featured ? 'btn-invert' : 'btn-dark'}`}>{p.button}</Link>
          </article>
        );
      })}
    </div>
  );
}
