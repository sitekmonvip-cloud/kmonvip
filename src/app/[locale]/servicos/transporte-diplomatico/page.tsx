import { setRequestLocale } from "next-intl/server";
import ServicePageContent from "@/components/page/ServicePageContent";
import { serviceMetadata } from "@/lib/seo/service-metadata";
import type { Locale } from "@/i18n/routing";

export const generateMetadata = serviceMetadata("transporte-diplomatico");

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicePageContent slug="transporte-diplomatico" />;
}
