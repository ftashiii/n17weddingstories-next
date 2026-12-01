import { content as c } from "../lib/content";
export default function Foot() {
  return (
    <footer className="foot slim">
      <span>© {new Date().getFullYear()} N17 Wedding Stories</span>
      <a href={"mailto:" + c.email}>{c.email}</a>
      <a href={"tel:" + c.phone.replace(/\s/g, "")}>{c.phone}</a>
      <span className="soc2">{c.social.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>)}</span>
    </footer>
  );
}
