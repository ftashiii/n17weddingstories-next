import Home from "../components/Home";
import { getPublished } from "../lib/supabase";

export default function Index() {
  return <Home />;
}

export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
