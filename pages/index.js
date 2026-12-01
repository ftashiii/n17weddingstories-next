import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import Nav from "../components/Nav";
import Reveal from "../components/Reveal";
import { content as c, site } from "../lib/content";

const L = "font-label text-label-sm uppercase tracking-widest";
const W = "max-w-7xl mx-auto px-gutter-lg md:px-page-margin";
const M = "font-mono text-mono-sm tabular-nums";
const icons = {
  WhatsApp: <path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.6L3 21z" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>,
  Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
};
const Leaf = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="text-primary">
    <path d="M32 52C32 38 32 24 32 14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M32 34C22 34 15 26 16 16C26 16 32 23 32 34Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    <path d="M32 28C41 28 48 21 47 12C38 12 32 19 32 28Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    <path d="M32 42C25 42 20 38 20 32" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <circle cx="32" cy="11" r="1.5" stroke="currentColor" strokeWidth="1" />
  </svg>
);
const Field = ({ label, ph, icon, type = "text", area, wide, list }) => (
  <label className={"flex flex-col gap-gutter-sm" + (area || wide ? " nv:col-span-2" : "")}>
    <span className={L + " text-on-surface"}>{label}</span>
    <span className="flex items-start gap-3 nv:gap-gutter-md border border-outline-variant bg-surface-container-lowest px-3 nv:px-gutter-md focus-within:border-kasavu-gold transition-colors duration-state-change">
      {icon && <span className="material-symbols-outlined text-title-md text-primary py-3 nv:py-gutter-md">{icon}</span>}
      {area ? <textarea rows={5} placeholder={ph} className="w-full bg-transparent py-3 nv:py-gutter-md font-body text-base nv:text-body-md outline-none resize-y" />
        : <input type={type} list={list} placeholder={ph} className="w-full bg-transparent py-3 nv:py-gutter-md font-body text-base nv:text-body-md outline-none" />}
    </span>
  </label>
);

export default function Home() {
  const [i, setI] = useState(0);
  const [sent, setSent] = useState(false);
  const h = c.home;
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % c.hero.photos.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="bg-surface text-on-surface font-body antialiased selection:bg-kasavu-mist selection:text-on-surface">
      <Seo title="N17 Wedding Stories | Cinematic Wedding Photography" description="N17 Wedding Stories captures weddings through cinematic photography and heartfelt storytelling, preserving genuine emotions and timeless memories." path="/"
        ld={{ "@context": "https://schema.org", "@type": "Photographer", name: "N17 Wedding Stories", url: site.url, email: c.email, telephone: c.phone, sameAs: c.social.filter((x) => x.name !== "WhatsApp").map((x) => x.href) }} />
      <Nav />
      <main>
        <section id="hero" className="relative hero-full flex items-end overflow-hidden bg-surface">
          {c.hero.photos.map((s, k) => (
            <picture key={k}>
              {c.hero.mobile[k] && <source media="(max-width:800px)" srcSet={c.hero.mobile[k]} />}
              <img src={s} alt="Kerala bride and groom in traditional wedding attire" className={"slide" + (k === i ? " on" : "")} style={{ "--pd": c.hero.focus[k][0], "--pm": c.hero.focus[k][1] }} />
            </picture>
          ))}
          <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-surface via-surface/85 to-transparent pointer-events-none" />
          <div className="relative z-10 w-full pb-8 nv:pb-gutter-xl pt-32 nv:pt-section-lg max-w-7xl mx-auto px-6 nv:px-page-margin">
            <div className="flex flex-col nv:flex-row nv:items-end justify-between gap-6 nv:gap-gutter-xl border-b border-kasavu-pale pb-6 nv:pb-gutter-xl animate-hero-in">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <div className="flex items-center gap-gutter-md"><span className="h-px w-8 bg-kasavu-gold inline-block" /><span className={M + " uppercase tracking-widest text-primary"}>FRAME 01 · KOCHI &amp; BEYOND</span></div>
                <h1 className="font-display text-display-lg-mobile nv:text-display-lg text-on-surface text-balance">{c.hero.title}</h1>
              </div>
              <a href="#stories" className={"inline-flex items-center gap-gutter-sm " + L + " text-primary border-b border-kasavu-gold pb-gutter-xs hover:text-primary-container transition-colors duration-state-change shrink-0 self-start nv:self-auto"}>
                <span>{c.hero.cta}</span><span className="material-symbols-outlined text-title-md">arrow_downward</span>
              </a>
            </div>
          </div>
        </section>

        <section id="stories" className="py-section md:py-section-lg bg-surface">
          <div className={W}>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-section-sm">
              <div className="flex flex-col gap-gutter-sm max-w-xl">
                <span className={L + " text-primary"}>01 · Wedding Stories</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">Heirloom Celebrations</h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">Unhurried stories told through natural light, architectural stillness, and quiet human connection.</p>
            </Reveal>
            <div className="grid grid-cols-12 gap-gutter-md md:gap-gutter-xl items-start">
              {h.stories.map((s) => (
                <Reveal key={s.name} className={s.span + " " + s.mt + " group flex flex-col gap-gutter-md"}>
                  <div className={"overflow-hidden rounded-xs border border-outline-variant p-gutter-sm bg-surface-container-lowest " + s.ratio}>
                    <img loading="lazy" src={s.src} alt={s.name + ", " + s.loc} className="w-full h-full object-cover rounded-xs group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom" />
                  </div>
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-gutter-xs md:gap-gutter-md px-gutter-xs">
                    <h3 className="font-title text-body-lg md:text-title-lg text-on-surface">{s.name}</h3><span className={M + " text-primary"}>{s.loc}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="editorial" className="py-section md:py-section-lg bg-ivory-linen border-y border-outline-variant overflow-hidden">
          <div className={W}>
            <Reveal className="flex flex-col gap-gutter-sm max-w-xl mb-section-sm">
              <span className={L + " text-primary"}>02 · Editorial Compositions</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">Tactile Frames &amp; Film Studies</h2>
            </Reveal>
            <div className="grid grid-cols-12 gap-gutter-md lg:gap-section-sm items-center">
              <Reveal className="col-span-6 relative pb-gutter-xl pr-gutter-sm md:pb-section-sm md:pr-gutter-lg">
                <div className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs shadow-sm">
                  <div className="overflow-hidden aspect-[3/4] bg-surface-container-low"><img loading="lazy" src={h.ed.matted} alt="Morning wedding procession in a sunlit Palakkad agraharam veranda" className="w-full h-full object-cover" /></div>
                  <div className="pt-gutter-md flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs"><span className={M + " text-on-surface-variant"}>NO. 14 · PALAKKAD</span><span className={L + " text-primary"}>35mm Print</span></div>
                </div>
                <div className="w-[clamp(110px,25vw,256px)] bg-surface-container-lowest border border-kasavu-pale p-gutter-sm pb-gutter-lg rounded-xs shadow-md absolute right-0 bottom-0 rotate-2">
                  <div className="overflow-hidden aspect-square bg-surface-container-low mb-gutter-sm"><img loading="lazy" src={h.ed.polaroid} alt="Close-up polaroid frame of jasmine garlands and brass lamp" className="w-full h-full object-cover" /></div>
                  <p className="font-display italic text-body-md text-on-surface text-center">Jasmine &amp; brass glow, Thrissur</p>
                </div>
              </Reveal>
              <div className="col-span-6 flex flex-col gap-gutter-md md:gap-gutter-xl">
                <Reveal className="bg-surface-container-lowest border border-kasavu-pale p-gutter-md rounded-xs">
                  <div className="flex flex-wrap items-center justify-between gap-x-gutter-sm pb-gutter-sm"><span className={M + " text-on-surface-variant"}>KODAK PORTRA 400 · 24FPS</span><span className={M + " text-primary"}>EXP. 036</span></div>
                  <div className="overflow-hidden aspect-[16/9] bg-surface-container-low"><img loading="lazy" src={h.ed.film} alt="Widescreen 35mm film still of a sunlit Kerala courtyard wedding" className="w-full h-full object-cover" /></div>
                </Reveal>
                <Reveal className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center">
                  <div className="sm:col-span-5 bg-surface-container-lowest border border-outline-variant p-gutter-sm rounded-xs -rotate-1">
                    <div className="overflow-hidden aspect-[3/4] bg-surface-container-low"><img loading="lazy" src={h.ed.curate} alt="Photographers curating archival wedding prints in warm window light" className="w-full h-full object-cover" /></div>
                  </div>
                  <div className="sm:col-span-7 flex flex-col gap-gutter-md pl-gutter-sm">
                    <span className="h-px w-10 bg-kasavu-gold inline-block" />
                    <blockquote className="font-display italic text-body-md sm:text-headline-md text-on-surface text-pretty">“We photograph the quiet breaths between the vows—the folds of handloom silk, the warmth of a glance.”</blockquote>
                    <span className={L + " text-on-surface-variant"}>N17 Archival Monograph</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="pause" className="py-section-sm md:py-section bg-surface">
          <Reveal className="max-w-6xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-3 divide-x divide-outline-variant items-center">
            <div className="py-gutter-md pr-gutter-sm md:pr-gutter-xl flex items-center text-center justify-center">
              <blockquote className="font-display text-body-md md:text-title-lg text-on-surface tracking-wide leading-relaxed text-balance">“Somewhere between the chaos and the quiet, we found each other.”</blockquote>
            </div>
            <div className="py-gutter-md px-gutter-sm md:px-gutter-xl flex items-center justify-center"><Leaf /></div>
            <div className="py-gutter-md pl-gutter-sm md:pl-gutter-xl flex flex-col items-center text-center justify-center gap-gutter-sm">
              <span className={L + " text-primary"}>Memory Keepers</span>
              <p className="font-display italic text-body-md md:text-title-lg text-on-surface-variant text-pretty max-w-xs">Honest frames crafted to hold the warmth of your vows forever.</p>
              <span className="h-px w-6 bg-kasavu-gold inline-block mt-gutter-xs" />
            </div>
          </Reveal>
        </section>

        <section id="motion" className="py-section md:py-section-lg bg-surface-container-low border-t border-outline-variant">
          <div className={W}>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-section-sm">
              <div className="flex flex-col gap-gutter-sm"><span className={L + " text-primary"}>03 · Motion Stories</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">Short Wedding Reels</h2></div>
              <a href="https://www.instagram.com/n17weddingstories/" target="_blank" rel="noopener noreferrer" className={"inline-flex items-center gap-gutter-sm " + L + " text-on-surface-variant hover:text-primary transition-colors duration-state-change"}>
                <span className="material-symbols-outlined text-title-md text-primary">photo_camera</span><span>Instagram · @n17weddingstories</span>
              </a>
            </Reveal>
            <div className="grid grid-cols-4 gap-gutter-sm md:gap-gutter-xl">
              {h.reels.map((r, k) => (
                <Reveal key={r.title} delay={k * 100}>
                  <a href={r.link} target="_blank" rel="noopener noreferrer" aria-label={"Watch " + r.title + " on Instagram"} className="group flex flex-col gap-gutter-md">
                    <div className="relative overflow-hidden rounded-xs aspect-[9/16] bg-surface-container border border-outline-variant group-hover:border-kasavu-gold transition-colors duration-state-change">
                      {r.clip ? <video src={r.clip} poster={r.src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                        : <img loading="lazy" src={r.src} alt={r.title + " wedding reel preview"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom" />}
                      <div className="absolute top-gutter-sm right-gutter-sm md:top-gutter-md md:right-gutter-md w-[clamp(18px,3.5vw,36px)] h-[clamp(18px,3.5vw,36px)] rounded-full bg-surface/90 border border-kasavu-pale flex items-center justify-center text-primary"><span className="material-symbols-outlined text-body-md md:text-title-md">play_arrow</span></div>
                      <div className="absolute bottom-gutter-sm left-gutter-sm md:bottom-gutter-md md:left-gutter-md bg-surface/90 px-gutter-xs md:px-gutter-sm py-gutter-xs rounded-xs"><span className={M + " text-on-surface"}>{r.t}</span></div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-gutter-xs"><h3 className="font-title text-body-md md:text-title-md text-on-surface">{r.title}</h3><span className={"hidden nv:inline " + L + " text-primary"}>Reel</span></div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="enquiry" className="bg-ivory-linen border-t border-outline-variant pt-section pb-gutter-xl">
        <div className={W + " grid grid-cols-1 nv:grid-cols-2 gap-section-sm"}>
          <Reveal className="flex flex-col gap-gutter-lg">
            <span className={L + " text-primary"}>2026 &amp; 2027 Commissions</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Begin a Conversation</h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-lg">Tell us about your celebration, the rituals that matter most to your families, and the light you envision. We respond personally to every enquiry within forty-eight hours.</p>
            <div className="flex items-center gap-gutter-lg text-on-surface py-gutter-md">
              {c.social.map((s, k) => (
                <span key={s.name} className="flex items-center gap-gutter-lg">
                  {k > 0 && <span className="w-px h-8 bg-outline-variant" />}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="hover:text-primary transition-colors duration-state-change"><svg viewBox="0 0 24 24" className="w-8 h-8 fill-none stroke-current" strokeWidth="1.6">{icons[s.name]}</svg></a>
                </span>
              ))}
            </div>
            <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md">
              <div><span className={L + " text-on-surface block"}>Atelier</span><p className="font-body text-body-lg text-on-surface-variant">{h.address}</p></div>
              <div><span className={L + " text-on-surface block"}>Direct Correspondence</span>
                <p className="font-body text-body-lg text-on-surface-variant"><a href={"mailto:" + c.email} className="hover:text-primary">{c.email}</a> · <a href={"tel:" + c.phone.replace(/\s/g, "")} className="hover:text-primary">{c.phone}</a></p></div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="border border-kasavu-gold bg-surface p-5 nv:p-gutter-xl grid grid-cols-1 nv:grid-cols-2 gap-4 nv:gap-gutter-lg">
              <Field wide label="Occasion of the Shoot" ph="Wedding, baby shower, save the date... or type your own" icon="celebration" list="occasions" />
              <datalist id="occasions"><option value="Wedding" /><option value="Engagement" /><option value="Save the Date" /><option value="Pre-Wedding Shoot" /><option value="Baby Shower" /><option value="Maternity Shoot" /><option value="Birthday" /><option value="Family Portraits" /></datalist>
              <Field label="Couple Names" ph="e.g. Meera & Karthik" />
              <Field label="Email Address" ph="you@example.com" icon="mail" type="email" />
              <Field label="Celebration Dates" ph="e.g. December 24–26, 2026" icon="calendar_month" />
              <Field label="Location / Venue" ph="e.g. Kumarakom or Fort Kochi" icon="location_on" />
              <Field label="Your Story & Vision" ph="Share a little about how you met and what you are planning..." area />
              <div className="nv:col-span-2 flex items-center gap-gutter-lg flex-wrap">
                <button type="submit" className={"inline-flex items-center gap-gutter-md bg-primary text-white px-6 py-3 nv:px-gutter-xl nv:py-gutter-md hover:bg-primary-container transition-colors duration-state-change " + L}>Send Inquiry<span className="material-symbols-outlined text-title-md">arrow_right_alt</span></button>
                {sent && <span className="font-display italic text-body-lg text-primary">Thank you. We will reply within forty-eight hours.</span>}
              </div>
            </form>
          </Reveal>
        </div>
        <Reveal className={W + " mt-section flex flex-col items-center text-center gap-gutter-lg border-t border-outline-variant pt-section-sm"}>
          <Leaf />
          <blockquote className="font-display italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">“Tell us where the light will find you.”</blockquote>
          <span className="h-px w-8 bg-kasavu-gold inline-block" />
          <p className={L + " text-on-surface-variant"}>Now booking 2026 &amp; 2027 weddings</p>
        </Reveal>
        <div className={W + " mt-section-sm border-t border-outline-variant pt-gutter-xl flex flex-col sm:flex-row items-center sm:items-baseline gap-gutter-sm sm:gap-gutter-md"}>
          <span className="font-display text-title-lg text-on-surface">N17 Wedding Stories</span>
          <span className="font-body text-body-md text-on-surface-variant">© {new Date().getFullYear()} N17 Wedding Stories</span>
        </div>
      </footer>
    </div>
  );
}
