import { setRequestLocale } from "next-intl/server";
import CityPageContent from "@/components/page/CityPageContent";
import { cityMetadata } from "@/lib/seo/service-metadata";
import type { Locale } from "@/i18n/routing";

export const generateMetadata = cityMetadata("sao-paulo");

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CityPageContent slug="sao-paulo" />;
}
