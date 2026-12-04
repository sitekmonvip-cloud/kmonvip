import { setRequestLocale } from "next-intl/server";
import CrossPageContent from "@/components/page/CrossPageContent";
import { crossMetadata } from "@/lib/seo/service-metadata";
import type { Locale } from "@/i18n/routing";

export const generateMetadata = crossMetadata("eventos-e-congressos", "brasilia");

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CrossPageContent serviceSlug="eventos-e-congressos" citySlug="brasilia" />;
}
