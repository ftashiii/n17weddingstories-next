import Portfolio from "../components/PortfolioPage";
import { getPublished } from "../lib/supabase";

export default function Page() {
  return <Portfolio />;
}

export async function getStaticProps() {
  return { props: { published: await getPublished() }, revalidate: 30 };
}
