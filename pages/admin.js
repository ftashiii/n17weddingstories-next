import { useEffect, useState } from "react";
import Head from "next/head";
import { sb, merge, getPath, setPath } from "../lib/supabase";
import { content } from "../lib/content";

const TABS = ["Hero", "Photos", "Reels", "Video", "Contact", "SEO", "Enquiries", "History"];
const FIELDS = {
  Hero: [["hero.title", "Hero title"], ["hero.cta", "Hero button text"], ["hero.fog", "Fog over the hero bottom, 0 (none) to 1 (strong)", "number"]],
  Contact: [["email", "Email"], ["phone", "Phone"], ["home.address", "Address"], ["social.0.href", "WhatsApp link (https://wa.me/91...)"], ["social.1.href", "Instagram link"], ["social.2.href", "Facebook link"]],
  SEO: [["seo.title", "Home page title"], ["seo.description", "Home page description", "area"]],
};
const ALL = Object.values(FIELDS).flat().map((f) => f[0]).concat(["hero.photos", "hero.focus", "hero.alts", "home.reels", "home.video"]);
const OK = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"];
const base = "px-4 py-2 text-xs uppercase tracking-widest border transition-colors";
const btn = base + " border-outline-variant bg-surface-container-lowest hover:border-kasavu-gold";
const btnP = base + " border-primary bg-primary text-white hover:bg-primary-container";
const inp = "w-full border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm outline-none focus:border-kasavu-gold";
const card = "bg-surface-container-lowest border border-outline-variant p-4 mb-4";
const swap = (n, i, j) => { [n.hero.photos[i], n.hero.photos[j]] = [n.hero.photos[j], n.hero.photos[i]]; [n.hero.focus[i], n.hero.focus[j]] = [n.hero.focus[j], n.hero.focus[i]]; [n.hero.alts[i], n.hero.alts[j]] = [n.hero.alts[j], n.hero.alts[i]]; };
const prep = (n) => { n.hero.alts = n.hero.alts || []; while (n.hero.alts.length < n.hero.photos.length) n.hero.alts.push(""); while (n.hero.focus.length < n.hero.photos.length) n.hero.focus.push(["50% 50%", "50% 50%"]); return n; };

export default function Admin() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [d, setD] = useState(null);
  const [tab, setTab] = useState("Hero");
  const [embed, setEmbed] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("embed")) { setEmbed(true); if (q.get("tab")) setTab(q.get("tab")); }
    else if (!q.get("classic")) window.location.replace("/editor");
  }, []);
  const [msg, setMsg] = useState("");
  const [rows, setRows] = useState([]);
  const [cred, setCred] = useState({ email: "", password: "" });

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    sb.auth.getSession().then(({ data }) => { setUser(data.session ? data.session.user : null); setReady(true); });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setUser(s ? s.user : null));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!user) { setD(null); return; }
    sb.from("site_draft").select("data").eq("id", "main").single().then(({ data, error }) => {
      if (error) { setMsg("Could not load the site data (" + (error.message || error.code) + "). Either this account is not an owner, or the database permissions are missing."); return; }
      setD(prep(merge(structuredClone(content), (data && data.data) || {})));
    });
  }, [user]);
  useEffect(() => {
    if (!user || !d) return;
    if (tab === "Enquiries") sb.from("enquiries").select("*").order("created_at", { ascending: false }).limit(50).then(({ data }) => setRows(data || []));
    if (tab === "History") sb.from("site_versions").select("*").order("created_at", { ascending: false }).limit(10).then(({ data }) => setRows(data || []));
  }, [tab, user, !!d]);

  const edit = (fn) => { const n = structuredClone(d); fn(n); setD(n); };
  const pick = () => {
    const o = {};
    ALL.forEach((p) => { if (/\.\d+(\.|$)/.test(p)) o[p.split(".")[0]] = d[p.split(".")[0]]; else setPath(o, p, getPath(d, p)); });
    return o;
  };
  const saveDraft = async () => {
    const { error } = await sb.from("site_draft").upsert({ id: "main", data: pick(), updated_at: new Date().toISOString() });
    setMsg(error ? "Could not save: " + error.message : "Draft saved.");
    return !error;
  };
  const publish = async () => {
    if (!(await saveDraft())) return;
    const data = pick();
    const a = await sb.from("site_published").upsert({ id: "main", data, updated_at: new Date().toISOString() });
    const b = await sb.from("site_versions").insert({ data });
    setMsg(a.error || b.error ? "Publish failed: " + (a.error || b.error).message : "Published. The live site updates within about 30 seconds.");
  };
  const preview = () => { localStorage.setItem("n17-preview", JSON.stringify(pick())); window.open("/?preview=1", "_blank"); };
  const upload = async (file) => {
    if (!file) return null;
    if (!OK.includes(file.type) || file.size > 52428800) { setMsg("Use a JPG, PNG, WebP, MP4 or WebM file under 50 MB."); return null; }
    const name = Date.now() + "-" + file.name.replace(/[^a-z0-9.]/gi, "-");
    const { error } = await sb.storage.from("media").upload(name, file, { contentType: file.type });
    if (error) { setMsg("Upload failed: " + error.message); return null; }
    setMsg("Uploaded.");
    return sb.storage.from("media").getPublicUrl(name).data.publicUrl;
  };
  const File = ({ label, accept, onFile }) => (
    <label className={btn + " cursor-pointer"}>{label}<input type="file" accept={accept} hidden onChange={async (e) => { const u = await upload(e.target.files[0]); e.target.value = ""; if (u) onFile(u); }} /></label>
  );

  const head = (
    <Head>
      <title>Admin | N17 Wedding Stories</title>
      <meta name="robots" content="noindex,nofollow" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500&family=Raleway:wght@400;500;600&display=swap" rel="stylesheet" />
    </Head>
  );
  if (!ready) return null;
  if (!user) return (
    <div className="min-h-screen grid place-items-center bg-surface font-body text-on-surface p-6">
      {head}
      <form onSubmit={async (e) => { e.preventDefault(); const { error } = await sb.auth.signInWithPassword(cred); setMsg(error ? "Wrong email or password." : ""); }} className="w-full max-w-sm bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-4">
        <h1 className="font-display text-2xl">N17 Admin</h1>
        <input className={inp} type="email" placeholder="Email" value={cred.email} onChange={(e) => setCred({ ...cred, email: e.target.value })} />
        <input className={inp} type="password" placeholder="Password" value={cred.password} onChange={(e) => setCred({ ...cred, password: e.target.value })} />
        <button className={btnP} type="submit">Sign in</button>
        {(msg || !sb) && <p className="text-sm text-primary">{sb ? msg : "The database connection is not set up."}</p>}
      </form>
    </div>
  );

  const reels = d ? d.home.reels : [];
  return (
    <div className="min-h-screen flex flex-col nv:flex-row bg-surface-container-low font-body text-on-surface">
      {head}
      <aside className={(embed ? "hidden " : "") + "nv:w-52 shrink-0 bg-on-surface text-ivory-linen p-4 nv:p-6 flex flex-row nv:flex-col flex-wrap gap-1"}>
        <div className="font-display text-xl w-full">N17 Studio</div>
        <div className="text-xs opacity-70 w-full break-all nv:mb-6">{user.email}</div>
        {TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={"text-left px-3 py-2 text-sm " + (tab === t ? "bg-kasavu-gold text-on-surface" : "hover:bg-white/10")}>{t}</button>)}
        <button onClick={() => sb.auth.signOut()} className="text-left px-3 py-2 text-sm hover:bg-white/10 nv:mt-auto">Sign out</button>
      </aside>
      <main className="flex-1 p-5 nv:p-8 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <h1 className="font-display text-3xl mr-auto">{tab}</h1>
          <button className={btn} onClick={saveDraft}>Save draft</button>
          {!embed && <button className={btn} onClick={preview}>Preview</button>}
          {!embed && <button className={btnP} onClick={publish}>Publish</button>}
        </div>
        {msg && <p className="mb-4 text-sm text-primary">{msg}</p>}
        {!d ? (msg.startsWith("Could not load") ? null : <p>Loading...</p>) : (
          <>
            {(FIELDS[tab] || []).map(([p, label, kind]) => (
              <label key={p} className="block mb-5">
                <span className="block text-xs uppercase tracking-widest mb-1">{label}</span>
                {kind === "area"
                  ? <textarea rows={4} className={inp} value={getPath(d, p) || ""} onChange={(e) => edit((n) => setPath(n, p, e.target.value))} />
                  : <input className={inp} type={kind === "number" ? "number" : "text"} step="0.05" min="0" max={kind === "number" ? 1 : undefined} value={getPath(d, p) ?? ""} onChange={(e) => edit((n) => setPath(n, p, kind === "number" ? Number(e.target.value) : e.target.value))} />}
              </label>
            ))}

            {tab === "Photos" && (
              <div>
                <p className="text-sm mb-4">These are the hero photos that change slowly on the home page. Positions look like "50% 0%".</p>
                {d.hero.photos.map((src, i) => (
                  <div key={src + i} className={card + " flex flex-wrap gap-4 items-center"}>
                    <img src={src} alt="" className="w-28 h-20 object-cover" />
                    <div className="flex-1 grid grid-cols-2 gap-2 min-w-[200px]">
                      <label className="text-xs">Desktop position<input className={inp} value={d.hero.focus[i][0]} onChange={(e) => edit((n) => { n.hero.focus[i][0] = e.target.value; })} /></label>
                      <label className="text-xs">Phone position<input className={inp} value={d.hero.focus[i][1]} onChange={(e) => edit((n) => { n.hero.focus[i][1] = e.target.value; })} /></label>
                      <label className="text-xs col-span-2">Photo description (for Google and screen readers)<input className={inp} value={d.hero.alts[i] || ""} onChange={(e) => edit((n) => { n.hero.alts[i] = e.target.value; })} /></label>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button className={btn} onClick={() => i > 0 && edit((n) => swap(n, i, i - 1))}>Up</button>
                      <button className={btn} onClick={() => i < d.hero.photos.length - 1 && edit((n) => swap(n, i, i + 1))}>Down</button>
                      <File label="Replace" accept="image/*" onFile={(u) => edit((n) => { n.hero.photos[i] = u; })} />
                      <button className={btn} onClick={() => d.hero.photos.length > 1 && confirm("Remove this photo?") && edit((n) => { n.hero.photos.splice(i, 1); n.hero.focus.splice(i, 1); n.hero.alts.splice(i, 1); })}>Delete</button>
                    </div>
                  </div>
                ))}
                <File label="Add photo" accept="image/*" onFile={(u) => edit((n) => { n.hero.photos.push(u); n.hero.focus.push(["50% 50%", "50% 50%"]); n.hero.alts.push(""); })} />
              </div>
            )}

            {tab === "Reels" && (
              <div>
                <p className="text-sm mb-4">Paste the exact Instagram link of each reel. Add a thumbnail, and optionally a 2 second muted clip that plays on the site.</p>
                {reels.map((r, i) => (
                  <div key={i} className={card}>
                    <div className="flex gap-4 mb-3">
                      {r.src ? <img src={r.src} alt="" className="w-16 h-28 object-cover" /> : <div className="w-16 h-28 bg-surface-container" />}
                      <div className="flex-1 grid gap-2 content-start">
                        <input className={inp} placeholder="Reel title" value={r.title} onChange={(e) => edit((n) => { n.home.reels[i].title = e.target.value; })} />
                        <input className={inp} placeholder="Exact Instagram reel link" value={r.link} onChange={(e) => edit((n) => { n.home.reels[i].link = e.target.value; })} />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <File label="Thumbnail" accept="image/*" onFile={(u) => edit((n) => { n.home.reels[i].src = u; })} />
                      <File label="2 second clip" accept="video/mp4,video/webm" onFile={(u) => edit((n) => { n.home.reels[i].clip = u; })} />
                      {r.clip && <button className={btn} onClick={() => edit((n) => { n.home.reels[i].clip = ""; })}>Remove clip</button>}
                      <button className={btn + " ml-auto"} onClick={() => confirm("Delete this reel?") && edit((n) => { n.home.reels.splice(i, 1); })}>Delete reel</button>
                    </div>
                  </div>
                ))}
                <button className={btn} onClick={() => edit((n) => { n.home.reels.push({ title: "New reel", t: "", clip: "", link: "", src: "" }); })}>Add reel</button>
              </div>
            )}

            {tab === "Video" && (
              <div>
                <p className="text-sm mb-4">Upload a short clip of 8 to 10 seconds. It plays muted in a loop with no play button or time. Only the first 10 seconds play, even if the file is longer.</p>
                <div className={card}>
                  {d.home.video.src ? <video src={d.home.video.src} autoPlay muted loop playsInline className="w-full max-w-md mb-3" /> : <p className="text-sm mb-3">No video yet. The site shows a slowly moving photo instead.</p>}
                  <div className="flex flex-wrap gap-2">
                    <File label={d.home.video.src ? "Replace video" : "Upload video"} accept="video/mp4,video/webm" onFile={(u) => edit((n) => { n.home.video.src = u; })} />
                    <File label="Cover photo" accept="image/*" onFile={(u) => edit((n) => { n.home.video.poster = u; })} />
                    {d.home.video.src && <button className={btn} onClick={() => edit((n) => { n.home.video.src = ""; })}>Remove video</button>}
                  </div>
                </div>
              </div>
            )}

            {tab === "Enquiries" && (rows.length === 0 ? <p>No enquiries yet.</p> : rows.map((r) => (
              <div key={r.id} className={card + " text-sm"}>
                <div className="flex gap-3"><b>{r.names}</b>{r.handled && <span className="text-primary">handled</span>}<span className="ml-auto text-xs">{new Date(r.created_at).toLocaleString()}</span></div>
                <p>{r.occasion} · {r.dates} · {r.venue}</p>
                <p><a className="underline" href={"mailto:" + r.email}>{r.email}</a></p>
                <p className="mt-2 whitespace-pre-wrap">{r.story}</p>
                <div className="mt-3 flex gap-2">
                  <button className={btn} onClick={async () => { await sb.from("enquiries").update({ handled: !r.handled }).eq("id", r.id); setRows(rows.map((x) => x.id === r.id ? { ...x, handled: !x.handled } : x)); }}>{r.handled ? "Mark as new" : "Mark as handled"}</button>
                  <button className={btn} onClick={async () => { if (confirm("Delete this enquiry?")) { await sb.from("enquiries").delete().eq("id", r.id); setRows(rows.filter((x) => x.id !== r.id)); } }}>Delete</button>
                </div>
              </div>
            )))}

            {tab === "History" && (rows.length === 0 ? <p>Nothing published yet.</p> : rows.map((r) => (
              <div key={r.id} className={card + " flex items-center gap-3 text-sm"}>
                <span>{new Date(r.created_at).toLocaleString()}</span>
                <button className={btn + " ml-auto"} onClick={() => { setD(prep(merge(structuredClone(content), r.data))); setMsg("Loaded into the draft. Check it, then press Publish."); setTab("Hero"); }}>Restore to draft</button>
              </div>
            )))}
          </>
        )}
      </main>
    </div>
  );
}
