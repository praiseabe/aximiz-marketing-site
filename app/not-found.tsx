import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="wrap py-32">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-4 text-6xl">Page not found</h1>
      <p className="mt-4 text-muted">The page you were looking for has moved or no longer exists.</p>
      <Link href="/" className="btn-dark mt-8">Back to home</Link>
    </section>
  );
}
