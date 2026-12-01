import Link from "next/link";
import { useState } from "react";
import { content as c } from "../lib/content";
export default function Nav({ light }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={"nav" + (light ? " navLight" : "")}>
      <Link href="/" className="brand"><b>N17</b><span>Wedding Stories</span></Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      <nav className={"links" + (open ? " open" : "")} onClick={() => setOpen(false)}>
        {c.nav.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
      </nav>
    </header>
  );
}
