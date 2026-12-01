import Seo from "../components/Seo";
import Nav from "../components/Nav";
import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import { content as c, site } from "../lib/content";

const icons = {
  WhatsApp: <path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.6L3 21z" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>,
  Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
};

export default function Home() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % c.hero.photos.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <Seo title="N17 Wedding Stories | Cinematic Wedding Photography" description="N17 Wedding Stories captures weddings through cinematic photography and heartfelt storytelling, preserving genuine emotions and timeless memories." path="/" ld={{"@context":"https://schema.org","@type":"Photographer","name":"N17 Wedding Stories","url":site.url,"email":c.email,"telephone":c.phone,"sameAs":c.social.filter(x=>x.name!=="WhatsApp").map(x=>x.href)}} />
      <Nav />

      <section className="hero">
        {c.hero.photos.map((s, k) => (
          <picture key={k}>
            {c.hero.mobile[k] && <source media="(max-width:800px)" srcSet={c.hero.mobile[k]} />}
            <img src={s} alt="Kerala wedding" className={"slide" + (k === i ? " on" : "")} style={{ "--pd": c.hero.focus[k][0], "--pm": c.hero.focus[k][1] }} />
          </picture>
        ))}
        <div className="shade" />
        <div className="heroText"><h1>{c.hero.title}</h1><a href="#stories">{c.hero.cta}</a></div>
      </section>

      <section id="stories" className="sec">
        <Reveal><h2>{c.galleryTitle}</h2></Reveal>
        <div className="gallery">
          {c.stories.map((s, k) => <p key={k} className="bgText" style={{ gridColumn: s.col, gridRow: s.row }}>{s.text}</p>)}
          {c.gallery.map((g, k) => (
            <Reveal key={k} delay={k * 90} style={{ gridColumn: g.col, gridRow: g.row }}>
              <figure className={"frame " + g.frame} style={{ "--r": g.rot + "deg" }}>
                <img loading="lazy" decoding="async" src={g.src} alt={g.caption} /><figcaption>{g.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec linen">
        <Reveal>
          <div className="vbox">
            {c.video ? <iframe src={c.video} title="Wedding film" allowFullScreen /> : <span>Your film will play here</span>}
          </div>
        </Reveal>
      </section>

      <Reveal>
        <section className="strip">
          <blockquote>“{c.quoteLeft}”</blockquote>
          <div className="sym">{c.symbol}</div>
          <blockquote className="r">“{c.quoteRight}”</blockquote>
        </section>
      </Reveal>

      <section className="sec">
        <Reveal><h2>Short wedding reels</h2></Reveal>
        <div className="reels">
          {c.reels.map((r, k) => (
            <Reveal key={k} delay={k * 100}>
              <a className="reel" href={r.link} target="_blank" rel="noopener noreferrer" aria-label={"Watch " + r.title + " on Instagram"}>
                {r.clip ? <video src={r.clip} poster={r.thumb} autoPlay muted loop playsInline /> : <img loading="lazy" src={r.thumb} alt={r.title} />}
                <span className="play">▶</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <footer id="enquiry" className="foot">
        <Reveal>
          <blockquote>“{c.footerQuote}”</blockquote>
          <div className="contact"><a href={"mailto:" + c.email}>{c.email}</a><a href={"tel:" + c.phone.replace(/\s/g, "")}>{c.phone}</a></div>
        </Reveal>
        <div className="bar">
          <span>© {new Date().getFullYear()} N17 Wedding Stories</span>
          <div className="soc">
            <span>{c.findUs}</span>
            {c.social.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                <svg viewBox="0 0 24 24">{icons[s.name]}</svg>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
