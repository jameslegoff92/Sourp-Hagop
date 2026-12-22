import { cache } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getArticle } from "@/lib/sanity-queries";
import Article from "@/components/news/Article";

// Rendered per request. Not on-demand ISR: the root layout's generateMetadata
// reads headers(), which Next forbids in a runtime static render ("Page
// changed from static to dynamic" → 500 for any slug not built ahead of
// time). Sanity cost stays bounded: getArticle's fetch is cached for 60s
// (lib/sanity-queries.js), so repeat visits don't re-query the API.
export const dynamic = "force-dynamic";

// cache(): generateMetadata and the page share ONE Sanity request per render.
const loadArticle = cache(getArticle);

// An unknown slug renders Next's 404 page, but the HTTP status stays 200
// (the response is already streaming - see the implementation report). So
// the page is at least marked noindex, keeping it out of search results.
export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  return (await loadArticle(slug, locale)) ? {} : { robots: { index: false, follow: false } };
}

export default async function ArticlePage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = await loadArticle(slug, locale);
  if (!article) notFound();
  return <Article article={article} />;
}
