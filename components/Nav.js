import Link from "next/link";
import { useState } from "react";
import { content as c } from "../lib/content";
const L = "font-label text-label-sm uppercase tracking-widest";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const link = " transition-colors duration-state-change py-gutter-xs";
  return (
    <header className="sticky top-0 z-40 bg-surface/95 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link href="/" className="flex items-baseline gap-gutter-sm">
          <span className="font-display text-headline-md text-on-surface tracking-tight">N17</span>
          <span className={L + " text-primary"}>Wedding Stories</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          {c.nav.map(([t, h]) => <Link key={h} href={h} className={L + " text-on-surface-variant hover:text-primary" + link}>{t}</Link>)}
          <Link href="/#enquiry" className={L + " text-primary border-b border-kasavu-gold hover:text-primary-container" + link}>Enquire</Link>
        </nav>
        <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center w-10 h-10 text-on-surface hover:text-primary">
          <span className="material-symbols-outlined text-title-lg">{open ? "close" : "menu"}</span>
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" onClick={() => setOpen(false)} className="md:hidden bg-surface border-t border-outline-variant px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
          {c.nav.map(([t, h]) => <Link key={h} href={h} className="font-label text-label-lg uppercase tracking-widest text-on-surface-variant py-gutter-xs">{t}</Link>)}
          <Link href="/#enquiry" className="font-label text-label-lg uppercase tracking-widest text-primary py-gutter-xs">Enquire</Link>
        </nav>
      )}
    </header>
  );
}
