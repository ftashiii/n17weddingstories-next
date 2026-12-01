import { site } from "../lib/content";
const paths = ["/", "/portfolio", "/about", "/stories"];
export async function getServerSideProps({ res }) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join("")}</urlset>`;
  res.setHeader("Content-Type", "text/xml");
  res.write(xml);
  res.end();
  return { props: {} };
}
export default function Sitemap() { return null; }
