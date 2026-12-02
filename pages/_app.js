import "../styles/globals.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { content } from "../lib/content";
import { merge } from "../lib/supabase";

function apply(p) {
  if (!p) return;
  const m = merge(content, p);
  Object.keys(m).forEach((k) => { content[k] = m[k]; });
}
export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [, tick] = useState(0);
  apply(pageProps.published);
  useEffect(() => {
    if (!router.query.preview) return;
    try { apply(JSON.parse(sessionStorage.getItem("n17-preview"))); tick((n) => n + 1); } catch (e) {}
  }, [router.query.preview]);
  return (
    <>
      {router.query.preview && <div className="fixed bottom-4 left-4 z-50 bg-primary text-white px-4 py-2 text-xs uppercase tracking-widest">Preview, not published</div>}
      <Component {...pageProps} />
    </>
  );
}
