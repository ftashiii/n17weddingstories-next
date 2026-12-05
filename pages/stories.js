import Stories from "../components/StoriesPage";
import { getPublished } from "../lib/supabase";

export default function Page() {
  return <Stories />;
}

export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
