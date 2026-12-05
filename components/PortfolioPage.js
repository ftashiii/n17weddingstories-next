import { useState } from "react";
import Seo from "./Seo";
import Nav from "./Nav";
import Foot from "./Foot";
import Reveal from "./Reveal";
import { content as c } from "../lib/content";
import { T } from "./Editable";
const frames = ["polaroid", "outline", "plain", "film"];
const spans = ["1 / 6", "7 / 12", "3 / 8"];
const tops = [0, 90, 0];
export default function Portfolio() {
  const [open, setOpen] = useState(null);
  const a = open === null ? null : c.portfolio[open];
  return (
    <>
      <Seo title="Portfolio | N17 Wedding Stories" description="Explore wedding collections by N17 Wedding Stories, photographed with natural light, candid emotion and cinematic composition." path="/portfolio" />
      <Nav light />
      <main className="sec">
        {!a ? (
          <>
            <Reveal><T as="h1" id="portfolio.title" className="pageTitle">Portfolio</T></Reveal>
            <div className="covers">
              {c.portfolio.map((p, k) => (
                <Reveal key={k} delay={k * 100} style={{ gridColumn: spans[k % 3], marginTop: tops[k % 3] }}>
                  <button className="cover" onClick={() => setOpen(k)}>
                    <figure className={"frame " + frames[k % 4]} style={{ "--r": (k % 2 ? 2 : -2) + "deg" }}>
                      <img loading="lazy" src={p.cover} alt={p.title + ", " + p.place} />
                      <figcaption>{p.title}, {p.place}</figcaption>
                    </figure>
                  </button>
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <>
            <button className="back" onClick={() => setOpen(null)}>← All collections</button>
            <T as="h1" id={"album" + open + ".title"} className="pageTitle">{a.title}</T>
            <div className="album">
              {a.photos.map((p, k) => (
                <Reveal key={k}>
                  <figure className={"frame " + frames[k % 4]} style={{ "--r": ((k % 3) - 1) * 2 + "deg" }}>
                    <img loading="lazy" src={p.src} alt={a.title + ", photo " + (k + 1)} />
                  </figure>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </main>
      <Foot />
    </>
  );
}
