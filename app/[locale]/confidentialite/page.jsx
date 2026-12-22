import { setRequestLocale } from "next-intl/server";
import { getPrivacyPage } from "@/lib/sanity-queries";
import Confidentialite from "@/components/Confidentialite";

export default async function ConfidentialitePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const data = await getPrivacyPage(locale);
  return <Confidentialite data={data} />;
}
