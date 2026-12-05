import "../styles/globals.css";
import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { content } from "../lib/content";
import { merge } from "../lib/supabase";
import { fontHref } from "../components/Editable";

function apply(p) {
  if (!p) return;
  const m = merge(content, p);
  Object.keys(m).forEach((k) => { content[k] = m[k]; });
  if (p.ov) content.ov = p.ov;
}
export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [pv, setPv] = useState(null);
  apply(pv || pageProps.published);
  useEffect(() => {
    if (!router.query.preview) return;
    try { setPv(JSON.parse(sessionStorage.getItem("n17-preview"))); } catch (e) {}
  }, [router.query.preview]);
  const fams = Array.from(new Set(Object.values((content.ov && content.ov.style) || {}).map((s) => s.font).filter(Boolean)));
  return (
    <>
      <Head>{fams.map((f) => <link key={f} rel="stylesheet" href={fontHref(f)} />)}</Head>
      {router.query.preview && <div className="fixed bottom-4 left-4 z-50 bg-primary text-white px-4 py-2 text-xs uppercase tracking-widest">Preview, not published</div>}
      <Component {...pageProps} />
    </>
  );
}
