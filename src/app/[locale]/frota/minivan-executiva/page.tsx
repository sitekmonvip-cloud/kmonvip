import { setRequestLocale } from "next-intl/server";
import FleetPageContent from "@/components/page/FleetPageContent";
import { fleetMetadata } from "@/lib/seo/service-metadata";
import type { Locale } from "@/i18n/routing";

export const generateMetadata = fleetMetadata("minivan-executiva");

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <FleetPageContent slug="minivan-executiva" />;
}
