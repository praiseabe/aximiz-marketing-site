import Link from 'next/link';
import type { Metadata } from 'next';
import { articles, formatDate } from '@/lib/articles';

export const metadata: Metadata = { title: 'Marketing blog', description: 'Practical notes on social media, Google Business Profile, print and Shopify from the Aximiz Marketing team.' };

export default function Blog() {
  const [first, ...rest] = articles;
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-16 sm:py-20">
          <p className="eyebrow">Blog</p>
          <h1 className="h-display mt-4 text-6xl sm:text-8xl">Marketing</h1>
        </div>
      </section>
      <section className="wrap py-16">
        <Link href={`/blogs/marketing/${first.handle}`} className="group grid gap-8 border-b border-line pb-16 lg:grid-cols-2 lg:items-center">
          <div className="aspect-[2/1] overflow-hidden bg-mist"><img src={first.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div>
          <div>
            <p className="eyebrow"><time dateTime={first.date}>{formatDate(first.date)}</time></p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl group-hover:underline underline-offset-8">{first.title}</h2>
            <p className="mt-4 text-lg text-muted">{first.excerpt}</p>
          </div>
        </Link>
        <div className="grid gap-x-8 gap-y-14 pt-16 md:grid-cols-2">
          {rest.map((a) => (
            <Link key={a.handle} href={`/blogs/marketing/${a.handle}`} className="group block">
              <div className="aspect-[2/1] overflow-hidden bg-mist"><img src={a.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div>
              <p className="eyebrow mt-6"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
              <h2 className="mt-2 font-display text-2xl font-bold group-hover:underline underline-offset-4">{a.title}</h2>
              <p className="mt-2 text-muted">{a.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
