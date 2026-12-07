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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "lgpd" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/lgpd",
    keywords: t.raw("meta.keywords") as string[],
  });
}

export default async function LGPDPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("lgpd");
  const tp = await getTranslations("pageShared");
  const rights = t.raw("rights.items") as string[];

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/lgpd" },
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

            <div className="flex flex-col gap-8 text-base text-ink-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-medium text-ink-900 mb-3">{t("commitment.title")}</h2>
                <p>{t("commitment.text")}</p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink-900 mb-3">{t("rights.title")}</h2>
                <p>{t("rights.intro")}</p>
                <ul className="mt-3 flex flex-col gap-2 list-disc list-inside text-ink-700">
                  {rights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink-900 mb-3">{t("dpo.title")}</h2>
                <p>{t("dpo.intro")}</p>
                <p className="mt-3">
                  {t("dpo.emailLabel")}{" "}
                  <a href={`mailto:${BRAND_EMAIL}`} className="text-ink-900 underline hover:text-brand-champagne-dark">{BRAND_EMAIL}</a>
                </p>
                <p className="mt-1 text-sm text-ink-500">
                  {t("dpo.response")}
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink-900 mb-3">{t("legalBasis.title")}</h2>
                <p>{t("legalBasis.text")}</p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink-900 mb-3">{t("security.title")}</h2>
                <p>{t("security.text")}</p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
