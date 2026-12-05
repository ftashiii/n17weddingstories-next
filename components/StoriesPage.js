import Seo from "./Seo";
import Nav from "./Nav";
import Foot from "./Foot";
import Reveal from "./Reveal";
import { content as c } from "../lib/content";
import { T } from "./Editable";
export default function Stories() {
  return (
    <>
      <Seo title="Stories | N17 Wedding Stories" description="Read wedding stories told through candid photographs, rituals, family moments and cinematic frames." path="/stories" />
      <Nav light />
      <main className="sec">
        <Reveal><T as="h1" id="stories.title" className="pageTitle">Stories</T></Reveal>
        {c.storiesList.map((s, i) => (
          <article key={i} className="story">
            <Reveal><T as="h2" id={"st" + i + ".title"}>{s.title}</T><T as="p" id={"st" + i + ".place"} className="meta">{s.place}</T><T as="p" id={"st" + i + ".intro"} className="storyIntro">{s.intro}</T></Reveal>
            {s.blocks.map((b, k) => (
              <Reveal key={k}>
                <div className={"beat" + (k % 2 ? " flip" : "")}>
                  <figure className={"frame " + (k % 2 ? "outline" : "polaroid")} style={{ "--r": (k % 2 ? 2 : -2) + "deg" }}>
                    <img loading="lazy" src={b.src} alt={b.label} /><T as="figcaption" id={"st" + i + ".b" + k + ".label"}>{b.label}</T>
                  </figure>
                  <T as="p" id={"st" + i + ".b" + k + ".text"}>{b.text}</T>
                </div>
              </Reveal>
            ))}
            <Reveal><T as="p" id={"st" + i + ".closing"} className="closing">{"“" + s.closing + "”"}</T></Reveal>
          </article>
        ))}
      </main>
      <Foot />
    </>
  );
}
