'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV, SOCIAL } from '../../lib/site';

const primary = NAV.slice(0, 3);   // Design, PR, Social
const secondary = NAV.slice(3);    // About, Contact

const Anchor = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="16" cy="8" r="2.4" /><path d="M16 11v15M11 15h10M7 20c1 4 5 6 9 6s8-2 9-6" />
  </svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open]);

  const desk = 'block border-b-2 border-transparent py-1 text-white hover:border-buoy';

  const mobileLink = (n, cls) =>
    n.external
      ? <a className={cls} href={n.href}>{n.label}</a>
      : <Link className={`${cls} ${path === n.href ? 'text-buoy' : ''}`} href={n.href} aria-current={path === n.href ? 'page' : undefined}>{n.label}</Link>;

  return (
    <header className="relative bg-navy text-white">
      <div className="wrap flex items-center justify-between py-4">
        <Link href="/" className="font-display text-2xl font-bold text-white no-underline">Cultre Boat</Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7">
            {NAV.map((n) => (
              <li key={n.label}>
                {n.external
                  ? <a className={desk} href={n.href}>{n.label}</a>
                  : <Link className={`${desk} ${path === n.href ? '!border-buoy' : ''}`} href={n.href} aria-current={path === n.href ? 'page' : undefined}>{n.label}</Link>}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button className="p-2 md:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          <svg width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        </button>
      </div>

      {/* Mobile full-screen menu */}
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-navy px-5 pb-8 pt-4 md:hidden">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-2xl font-bold"><Anchor />Cultre Boat</span>
            <button autoFocus className="p-2" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
            <ul className="space-y-5">
              {primary.map((n) => <li key={n.label}>{mobileLink(n, 'font-display text-4xl font-bold uppercase tracking-wide hover:text-buoy')}</li>)}
            </ul>
            <ul className="space-y-3">
              {secondary.map((n) => <li key={n.label}>{mobileLink(n, 'font-display text-xl font-semibold uppercase tracking-wide hover:text-buoy')}</li>)}
            </ul>
          </nav>

          <ul className="flex justify-center gap-6 text-sm font-semibold uppercase tracking-wide text-slate-200">
            {SOCIAL.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-buoy">{s.label}</a></li>)}
          </ul>
        </div>
      )}
    </header>
  );
}