'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { mainNav } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-paper">
      <div className="bg-paper py-2 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
        Welcome to Aximiz Marketing
      </div>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center" aria-label="Aximiz Marketing — home">
          <img src="/images/logo.png" alt="Aximiz Marketing" className="h-11 w-auto sm:h-12" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide underline-offset-[6px] hover:underline ${active ? 'underline' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/pages/contact" className="btn-invert !py-2.5 !px-5 !text-xs">Free consultation</Link>
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3.5 w-6">
            <span className={`absolute left-0 h-0.5 w-6 bg-paper transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-6 bg-paper transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-paper transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 lg:hidden">
          <ul className="wrap py-4">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-display text-2xl font-bold">{item.label}</Link>
              </li>
            ))}
            <li className="pt-4"><Link href="/pages/contact" className="btn-invert w-full">Book a free consultation</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
