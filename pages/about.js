import About from "../components/AboutPage";
import { getPublished } from "../lib/supabase";

export default function Page() {
  return <About />;
}

export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
