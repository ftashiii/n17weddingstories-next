import Seo from "../components/Seo";
import Nav from "../components/Nav";
import Foot from "../components/Foot";
import Reveal from "../components/Reveal";
import { content as c } from "../lib/content";
export default function About() {
  const a = c.about;
  return (
    <>
      <Seo title="About Us | N17 Wedding Stories" description="Meet N17 Wedding Stories and our approach to capturing real wedding emotions with cinematic photography and storytelling." path="/about" />
      <Nav light />
      <main className="sec about">
        <Reveal><h1 className="pageTitle">{a.title}</h1></Reveal>
        <div className="aboutGrid">
          <Reveal>
            <figure className="frame polaroid" style={{ "--r": "-3deg" }}>
              <img loading="lazy" src={a.photo} alt="N17 Wedding Stories at work" /><figcaption>{a.caption}</figcaption>
            </figure>
          </Reveal>
          <div>
            {a.lines.map((t, k) => <Reveal key={k} delay={k * 80}><p className={k === 0 ? "lead" : ""}>{t}</p></Reveal>)}
          </div>
        </div>
      </main>
      <Foot />
    </>
  );
}

import { getPublished } from "../lib/supabase";
export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
