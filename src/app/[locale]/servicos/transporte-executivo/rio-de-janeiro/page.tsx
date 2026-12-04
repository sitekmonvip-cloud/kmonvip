import { setRequestLocale } from "next-intl/server";
import CrossPageContent from "@/components/page/CrossPageContent";
import { crossMetadata } from "@/lib/seo/service-metadata";
import type { Locale } from "@/i18n/routing";

export const generateMetadata = crossMetadata("transporte-executivo", "rio-de-janeiro");

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CrossPageContent serviceSlug="transporte-executivo" citySlug="rio-de-janeiro" />;
}
