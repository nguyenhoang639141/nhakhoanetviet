import { notFound } from "next/navigation";
import PageView from "../../components/PageView";
import { getPage, slugs } from "../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  return page ? { title: page.title, alternates: { canonical: `/${slug}` } } : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <PageView page={page} />;
}
