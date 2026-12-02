import { useState } from "react";
import Seo from "../components/Seo";
import Nav from "../components/Nav";
import Foot from "../components/Foot";
import Reveal from "../components/Reveal";
import { content as c } from "../lib/content";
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
            <Reveal><h1 className="pageTitle">Portfolio</h1></Reveal>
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
            <h1 className="pageTitle">{a.title}</h1>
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

import { getPublished } from "../lib/supabase";
export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
