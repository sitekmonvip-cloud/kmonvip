import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import WhatsAppButton from "@/components/WhatsAppButton";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cotacao" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/cotacao",
    keywords: t.raw("meta.keywords") as string[],
  });
}

// WhatsAppButton reads its toggle from the DB, so it must render here (server), not in the client page.
export default function CotacaoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <WhatsAppButton />
    </>
  );
}
