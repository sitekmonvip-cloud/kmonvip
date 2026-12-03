import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import Authority from "@/components/Authority";
import PageCTA from "@/components/page/PageCTA";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "historia" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/sobre/historia",
    keywords: t.raw("meta.keywords") as string[],
  });
}

export default async function HistoriaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("historia");
  const ts = await getTranslations("sobre");
  const tp = await getTranslations("pageShared");

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: ts("crumb"), path: "/sobre" },
            { name: t("crumb"), path: "/sobre/historia" },
          ]}
        />

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-4 block">
              {t("eyebrow")}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-5 max-w-3xl">
              {t("title")}
            </h1>
            <p className="text-base md:text-lg text-ink-500 leading-relaxed max-w-2xl">{t("subtitle")}</p>
          </div>
        </section>

        {/* Reusa o componente Authority com a timeline interativa */}
        <Authority />

        <PageCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
