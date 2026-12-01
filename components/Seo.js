import Head from "next/head";
import { site, content as c } from "../lib/content";
export default function Seo({ title, description, path = "/", ld }) {
  const url = site.url + path;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={c.hero.photos[0]} />
      <meta name="twitter:card" content="summary_large_image" />
      <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Playfair+Display:ital,wght@0,500;1,400&family=Raleway:wght@400;500&display=swap" rel="stylesheet" />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
    </Head>
  );
}
