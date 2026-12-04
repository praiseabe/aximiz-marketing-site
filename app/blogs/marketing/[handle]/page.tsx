import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles, formatDate, getArticle } from '@/lib/articles';
import CtaBand from '@/components/CtaBand';

type Params = { params: Promise<{ handle: string }> };
export function generateStaticParams() { return articles.map((a) => ({ handle: a.handle })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = getArticle((await params).handle);
  return a ? { title: a.title, description: a.excerpt, openGraph: { images: [a.image], type: 'article' } } : {};
}

export default async function ArticlePage({ params }: Params) {
  const a = getArticle((await params).handle);
  if (!a) notFound();
  const more = articles.filter((x) => x.handle !== a.handle).slice(0, 2);
  return (
    <>
      <article>
        <header className="wrap pt-16 sm:pt-20">
          <p className="eyebrow"><Link href="/blogs/marketing" className="hover:underline">Marketing</Link> · <time dateTime={a.date}>{formatDate(a.date)}</time></p>
          <h1 className="h-display mt-4 max-w-4xl text-4xl sm:text-6xl">{a.title}</h1>
        </header>
        <div className="wrap mt-12"><img src={a.image} alt="" className="aspect-[2/1] w-full object-cover" /></div>
        <div className="wrap py-16">
          <div className="prose prose-lg mx-auto max-w-2xl prose-headings:font-display prose-headings:tracking-tight prose-a:text-ink" dangerouslySetInnerHTML={{ __html: a.bodyHtml }} />
        </div>
      </article>
      <section className="border-t border-line bg-mist">
        <div className="wrap py-16">
          <h2 className="h-display text-3xl">More from the blog</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.handle} href={`/blogs/marketing/${m.handle}`} className="group block">
                <h3 className="font-display text-2xl font-bold group-hover:underline underline-offset-4">{m.title}</h3>
                <p className="mt-2 text-muted">{m.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Want this done for you?" text="Tell us what you're trying to sell and we'll show you what we'd change — whether or not you hire us." label="Book a free consultation" />
    </>
  );
}
