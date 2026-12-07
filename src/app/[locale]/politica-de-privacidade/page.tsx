import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import { buildMetadata } from "@/lib/seo/metadata";
import { BRAND_EMAIL } from "@/lib/seo/constants";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

const SECTIONS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/politica-de-privacidade",
    keywords: t.raw("meta.keywords") as string[],
  });
}

export default async function PoliticaPrivacidadePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const tp = await getTranslations("pageShared");

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/politica-de-privacidade" },
          ]}
        />

        <article className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-5">
            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] mb-3">
              {t("h1")}
            </h1>
            <p className="text-sm text-ink-500 mb-10">
              {t("updated")}
            </p>

            <div className="prose-policy flex flex-col gap-8 text-base text-ink-700 leading-relaxed">
              {SECTIONS.map((id) => (
                <section key={id}>
                  <h2 className="text-xl font-medium text-ink-900 mb-3">{t(`${id}.title`)}</h2>
                  <p>
                    {t.rich(`${id}.text`, {
                      email: BRAND_EMAIL,
                      mail: (chunks) => (
                        <a href={`mailto:${BRAND_EMAIL}`} className="text-ink-900 underline hover:text-brand-champagne-dark">{chunks}</a>
                      ),
                    })}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
