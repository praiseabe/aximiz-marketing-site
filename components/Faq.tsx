export default function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
        <span>{q}</span>
        <span aria-hidden className="mt-1 text-2xl leading-none transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="rich max-w-3xl pb-6 text-muted [&_a]:text-ink [&_a]:underline" dangerouslySetInnerHTML={{ __html: a }} />
    </details>
  );
}
