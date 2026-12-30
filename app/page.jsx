import PageView from "../components/PageView";
import { getPage } from "../lib/content";

const page = getPage("trang-chu");

export const metadata = { title: page.title, alternates: { canonical: "/" } };

export default function Home() {
  return <PageView page={page} />;
}
