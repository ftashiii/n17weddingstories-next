import Seo from "../components/Seo";
import Nav from "../components/Nav";
import Foot from "../components/Foot";
import Reveal from "../components/Reveal";
import { content as c } from "../lib/content";
export default function Stories() {
  return (
    <>
      <Seo title="Stories | N17 Wedding Stories" description="Read wedding stories told through candid photographs, rituals, family moments and cinematic frames." path="/stories" />
      <Nav light />
      <main className="sec">
        <Reveal><h1 className="pageTitle">Stories</h1></Reveal>
        {c.storiesList.map((s, i) => (
          <article key={i} className="story">
            <Reveal><h2>{s.title}</h2><p className="meta">{s.place}</p><p className="storyIntro">{s.intro}</p></Reveal>
            {s.blocks.map((b, k) => (
              <Reveal key={k}>
                <div className={"beat" + (k % 2 ? " flip" : "")}>
                  <figure className={"frame " + (k % 2 ? "outline" : "polaroid")} style={{ "--r": (k % 2 ? 2 : -2) + "deg" }}>
                    <img loading="lazy" src={b.src} alt={b.label} /><figcaption>{b.label}</figcaption>
                  </figure>
                  <p>{b.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal><p className="closing">“{s.closing}”</p></Reveal>
          </article>
        ))}
      </main>
      <Foot />
    </>
  );
}

import { getPublished } from "../lib/supabase";
export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
