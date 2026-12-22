import { setRequestLocale } from "next-intl/server";
import { getNewsPage } from "@/lib/sanity-queries";
import Nouveautes from "@/components/news/Nouveautes";

export default async function NouveautesPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const data = await getNewsPage(locale);
  return <Nouveautes data={data} />;
}
