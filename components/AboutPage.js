import Seo from "./Seo";
import Nav from "./Nav";
import Foot from "./Foot";
import Reveal from "./Reveal";
import { content as c } from "../lib/content";
import { T } from "./Editable";
export default function About() {
  const a = c.about;
  return (
    <>
      <Seo title="About Us | N17 Wedding Stories" description="Meet N17 Wedding Stories and our approach to capturing real wedding emotions with cinematic photography and storytelling." path="/about" />
      <Nav light />
      <main className="sec about">
        <Reveal><T as="h1" id="about.title" className="pageTitle">{a.title}</T></Reveal>
        <div className="aboutGrid">
          <Reveal>
            <figure className="frame polaroid" style={{ "--r": "-3deg" }}>
              <img loading="lazy" src={a.photo} alt="N17 Wedding Stories at work" /><T as="figcaption" id="about.caption">{a.caption}</T>
            </figure>
          </Reveal>
          <div>
            {a.lines.map((t, k) => <Reveal key={k} delay={k * 80}><T as="p" id={"about.line" + k} className={k === 0 ? "lead" : ""}>{t}</T></Reveal>)}
          </div>
        </div>
      </main>
      <Foot />
    </>
  );
}
