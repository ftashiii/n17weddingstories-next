import { createClient } from "@supabase/supabase-js";
// Public values (safe in the browser). They can be overridden with environment variables in Vercel.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tnsssthnjlbuqhtivkog.supabase.co";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_2EL_N3jZEjBdk2e90z2q0A_S2Phlnie";
export const sb = url && key ? createClient(url, key) : null;

export function merge(a, b) {
  if (Array.isArray(b)) return b;
  if (b && typeof b === "object") { const o = { ...(a || {}) }; for (const k in b) o[k] = merge(a ? a[k] : undefined, b[k]); return o; }
  return b === undefined ? a : b;
}
export const getPath = (o, p) => p.split(".").reduce((x, k) => (x == null ? x : x[k]), o);
export function setPath(o, p, v) {
  const ks = p.split(".");
  let x = o;
  ks.forEach((k, i) => {
    if (i === ks.length - 1) x[k] = v;
    else { if (x[k] == null) x[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; x = x[k]; }
  });
}
export async function getPublished() {
  if (!sb) return null;
  try {
    const { data } = await sb.from("site_published").select("id,data").in("id", ["main", "style"]);
    const m = (data || []).find((r) => r.id === "main");
    const st = (data || []).find((r) => r.id === "style");
    const out = { ...((m && m.data) || {}) };
    if (st && st.data && Object.keys(st.data).length) out.ov = st.data;
    return Object.keys(out).length ? out : null;
  } catch (e) { return null; }
}
