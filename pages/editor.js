import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import { sb } from "../lib/supabase";
import Home from "../components/Home";
import { EditCtx, fontHref } from "../components/Editable";

const b0 = "px-3 py-1.5 text-xs uppercase tracking-widest border";
const bn = b0 + " border-white/30 text-ivory-linen hover:border-kasavu-gold disabled:opacity-40";
const bp = b0 + " border-kasavu-gold bg-kasavu-gold text-on-surface";
const inp = "w-full border border-outline-variant bg-white px-2 py-1.5 text-sm text-on-surface outline-none focus:border-kasavu-gold";

function parseFont(v) {
  v = (v || "").trim();
  const m = v.match(/family=([^:&"')]+)/);
  return (m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : v).replace(/^['"]|['"]$/g, "");
}

export default function Editor() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [cred, setCred] = useState({ email: "", password: "" });
  const [ov, setOv] = useState({ text: {}, style: {} });
  const [loaded, setLoaded] = useState(false);
  const [sel, setSel] = useState(null);
  const [msg, setMsg] = useState("");
  const past = useRef([]);
  const future = useRef([]);
  const first = useRef(true);
  const mainDraft = useRef({});
  const [, bump] = useState(0);

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    sb.auth.getSession().then(({ data }) => { setUser(data.session ? data.session.user : null); setReady(true); });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setUser(s ? s.user : null));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) { setLoaded(false); return; }
    (async () => {
      const m = await sb.from("site_draft").select("data").eq("id", "main").maybeSingle();
      if (m.error) { setMsg("Could not load: " + m.error.message); return; }
      mainDraft.current = (m.data && m.data.data) || {};
      let st = await sb.from("site_draft").select("data").eq("id", "style").maybeSingle();
      let base = st.data && st.data.data;
      if (!base) { const p = await sb.from("site_published").select("data").eq("id", "style").maybeSingle(); base = p.data && p.data.data; }
      base = base || {};
      setOv({ text: base.text || {}, style: base.style || {} });
      setLoaded(true);
    })();
  }, [user]);

  const commit = (next) => { past.current.push(ov); if (past.current.length > 100) past.current.shift(); future.current = []; setOv(next); };
  const undo = () => { if (!past.current.length) return; future.current.push(ov); setOv(past.current.pop()); bump((n) => n + 1); };
  const redo = () => { if (!future.current.length) return; past.current.push(ov); setOv(future.current.pop()); bump((n) => n + 1); };
  const setText = (id, v) => commit({ ...ov, text: { ...ov.text, [id]: v } });
  const setStyle = (id, patch) => {
    const cur = { ...(ov.style[id] || {}), ...patch };
    Object.keys(cur).forEach((k) => { if (cur[k] === "" || cur[k] === undefined || cur[k] === null) delete cur[k]; });
    commit({ ...ov, style: { ...ov.style, [id]: cur } });
  };
  const reset = (id) => {
    const t = { ...ov.text }, s = { ...ov.style };
    delete t[id]; delete s[id];
    commit({ text: t, style: s });
  };

  useEffect(() => {
    const k = (e) => {
      const a = document.activeElement;
      if (a && (a.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(a.tagName))) return;
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) { e.preventDefault(); undo(); }
      if (key === "y" || (key === "z" && e.shiftKey)) { e.preventDefault(); redo(); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const saveDraft = async () => {
    const { error } = await sb.from("site_draft").upsert({ id: "style", data: ov, updated_at: new Date().toISOString() });
    setMsg(error ? "Could not save: " + error.message : "Draft saved.");
    return !error;
  };
  useEffect(() => {
    if (!loaded) return;
    if (first.current) { first.current = false; return; }
    const t = setTimeout(saveDraft, 2500);
    return () => clearTimeout(t);
  }, [ov]);
  const publish = async () => {
    if (!(await saveDraft())) return;
    const now = new Date().toISOString();
    const md = mainDraft.current || {};
    const rows = [{ id: "style", data: ov, updated_at: now }];
    if (Object.keys(md).length) rows.push({ id: "main", data: md, updated_at: now });
    const a = await sb.from("site_published").upsert(rows);
    const b = await sb.from("site_versions").insert({ data: { ...md, ov } });
    setMsg(a.error || b.error ? "Publish failed: " + (a.error || b.error).message : "Published. The live site updates within about 30 seconds.");
  };
  const preview = () => { sessionStorage.setItem("n17-preview", JSON.stringify({ ...mainDraft.current, ov })); window.open("/?preview=1", "_blank"); };

  const fams = Array.from(new Set(Object.values(ov.style).map((s) => s.font).filter(Boolean)));
  const head = (
    <Head>
      <title>Visual editor | N17 Wedding Stories</title>
      <meta name="robots" content="noindex,nofollow" />
      {fams.map((f) => <link key={f} rel="stylesheet" href={fontHref(f)} />)}
    </Head>
  );
  if (!ready) return null;
  if (!user) return (
    <div className="min-h-screen grid place-items-center bg-surface font-body text-on-surface p-6">
      {head}
      <form onSubmit={async (e) => { e.preventDefault(); const { error } = await sb.auth.signInWithPassword(cred); setMsg(error ? "Wrong email or password." : ""); }} className="w-full max-w-sm bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-4">
        <h1 className="font-display text-2xl">N17 Visual Editor</h1>
        <input className={inp} type="email" placeholder="Email" value={cred.email} onChange={(e) => setCred({ ...cred, email: e.target.value })} />
        <input className={inp} type="password" placeholder="Password" value={cred.password} onChange={(e) => setCred({ ...cred, password: e.target.value })} />
        <button className={b0 + " border-primary bg-primary text-white"} type="submit">Sign in</button>
        {(msg || !sb) && <p className="text-sm text-primary">{sb ? msg : "The database connection is not set up."}</p>}
      </form>
    </div>
  );

  const s = (sel && ov.style[sel]) || {};
  const el = sel && typeof document !== "undefined" ? document.querySelector('[data-ed="' + sel + '"]') : null;
  const cs = el ? getComputedStyle(el) : null;
  const lab = "block text-xs uppercase tracking-widest mb-1 mt-4";
  return (
    <EditCtx.Provider value={{ edit: true, ov, sel, select: setSel, setText, setStyle }}>
      {head}
      <div className="fixed inset-x-0 top-0 h-12 z-[60] bg-on-surface text-ivory-linen flex items-center gap-2 px-3 text-sm">
        <span className="font-display text-lg mr-2">N17 Editor</span>
        <button className={bn} onClick={undo} disabled={!past.current.length}>Undo</button>
        <button className={bn} onClick={redo} disabled={!future.current.length}>Redo</button>
        <button className={bn} onClick={saveDraft}>Save draft</button>
        <button className={bn} onClick={preview}>Preview</button>
        <button className={bp} onClick={publish}>Publish</button>
        <span className="text-xs opacity-80 truncate">{loaded ? msg : msg || "Loading..."}</span>
        <a className={bn + " ml-auto"} href="/admin">Photos, reels, SEO, contact</a>
        <button className={bn} onClick={() => sb.auth.signOut()}>Sign out</button>
      </div>
      <div className="fixed left-0 top-12 bottom-0 right-72 overflow-y-auto" onClickCapture={(e) => { const a = e.target.closest && e.target.closest("a"); if (a) e.preventDefault(); }}>
        {loaded && <Home editMode />}
      </div>
      <aside className="fixed right-0 top-12 bottom-0 w-72 bg-ivory-linen border-l border-outline-variant overflow-y-auto p-4 text-on-surface font-body">
        {!sel ? (
          <div className="text-sm leading-relaxed">
            <h2 className="font-display text-xl mb-2">Click any text</h2>
            <p>Click a piece of text on the page to type in it, in English, Malayalam or any language. Then change its font, size, color and spacing here.</p>
            <p className="mt-3">Undo and Redo work with the buttons or Ctrl+Z and Ctrl+Y. Changes save as a draft automatically. Nothing goes live until you press Publish.</p>
          </div>
        ) : (
          <div>
            <h2 className="font-display text-xl">Text style</h2>
            <label className={lab}>Font</label>
            <input key={sel + "f"} className={inp} defaultValue={s.font || ""} placeholder="Paste a Google font name or link" onBlur={(e) => setStyle(sel, { font: parseFont(e.target.value) })} />
            <p className="text-xs mt-1 opacity-70">Find fonts on fonts.google.com, copy the name, paste here, then click outside the box.</p>
            <label className={lab}>Size (pixels on a laptop)</label>
            <input className={inp} type="number" min="8" max="200" value={s.size ?? ""} placeholder={cs ? String(Math.round(parseFloat(cs.fontSize))) : ""} onChange={(e) => setStyle(sel, { size: e.target.value === "" ? "" : Number(e.target.value) })} />
            <label className={lab}>Weight</label>
            <select className={inp} value={s.weight || ""} onChange={(e) => setStyle(sel, { weight: e.target.value })}>
              <option value="">Default</option>
              {[300, 400, 500, 600, 700].map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
            <label className={lab}>Color</label>
            <div className="flex gap-2 items-center">
              <input type="color" value={s.color || "#201b12"} onChange={(e) => setStyle(sel, { color: e.target.value })} className="h-9 w-14 border border-outline-variant" />
              <button className={b0 + " border-outline-variant"} onClick={() => setStyle(sel, { color: "" })}>Original color</button>
            </div>
            <label className={lab}>Letter spacing (pixels)</label>
            <input className={inp} type="number" step="0.5" value={s.ls ?? ""} onChange={(e) => setStyle(sel, { ls: e.target.value === "" ? "" : Number(e.target.value) })} />
            <label className={lab}>Line height (for example 1.5)</label>
            <input className={inp} type="number" step="0.1" min="0.8" max="3" value={s.lh ?? ""} onChange={(e) => setStyle(sel, { lh: e.target.value === "" ? "" : Number(e.target.value) })} />
            <button className={b0 + " border-primary text-primary mt-6 w-full"} onClick={() => reset(sel)}>Reset this text to original</button>
            <button className={b0 + " border-outline-variant mt-2 w-full"} onClick={() => setSel(null)}>Done</button>
          </div>
        )}
      </aside>
    </EditCtx.Provider>
  );
}
