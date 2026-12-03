import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import PageHero from "@/components/page/PageHero";
import FeatureList from "@/components/page/FeatureList";
import PageCTA from "@/components/page/PageCTA";
import JsonLd from "@/components/seo/JsonLd";
import { hqLocalBusinessSchema } from "@/components/seo/schemas";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sobre" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/sobre",
    keywords: t.raw("meta.keywords") as string[],
    image: "/images/timeline/2024 g20.webp",
  });
}

export default async function SobrePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sobre");
  const tp = await getTranslations("pageShared");

  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd data={hqLocalBusinessSchema()} />
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/sobre" },
          ]}
        />

        <PageHero
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          image="/images/timeline/2024 g20.webp"
          imageAlt={t("imageAlt")}
        />

        <section className="py-12 md:py-16" style={{ background: "var(--c-paper)" }}>
          <div className="mx-auto max-w-3xl px-5">
            <p className="text-base md:text-lg text-ink-700 leading-relaxed mb-6">{t("p1")}</p>
            <p className="text-base md:text-lg text-ink-700 leading-relaxed mb-6">{t("p2")}</p>
            <p className="text-base md:text-lg text-ink-700 leading-relaxed">{t("p3")}</p>

            <div className="mt-10">
              <Link
                href="/sobre/historia"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-brand-champagne-dark transition-colors"
              >
                {t("historyLink")} &rarr;
              </Link>
            </div>
          </div>
        </section>

        <FeatureList heading={t("pillarsHeading")} features={t.raw("pillars") as { title: string; desc: string }[]} />

        <PageCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
