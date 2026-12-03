import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import PageCTA from "@/components/page/PageCTA";
import ContactWhatsAppLink from "@/components/page/ContactWhatsAppLink";
import JsonLd from "@/components/seo/JsonLd";
import { contactPageSchema, hqLocalBusinessSchema } from "@/components/seo/schemas";
import { buildMetadata } from "@/lib/seo/metadata";
import { BRAND_EMAIL, BRAND_WHATSAPP } from "@/lib/seo/constants";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contato" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/contato",
    keywords: t.raw("meta.keywords") as string[],
  });
}

export default async function ContatoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contato");
  const tp = await getTranslations("pageShared");

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/contato" },
          ]}
        />

        <section className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl px-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-4 block">
              {t("eyebrow")}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-6">
              {t("title")}
            </h1>
            <p className="text-base md:text-lg text-ink-500 leading-relaxed mb-10">{t("subtitle")}</p>

            <dl className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-ink-100 bg-white p-6">
                <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-2">
                  {t("whatsapp")}
                </dt>
                <dd>
                  <ContactWhatsAppLink
                    whatsappNumber={BRAND_WHATSAPP}
                    className="text-lg font-medium text-ink-900 hover:text-brand-champagne-dark transition-colors"
                  >
                    +55 (61) 99863-0303
                  </ContactWhatsAppLink>
                </dd>
              </div>
              <div className="rounded-xl border border-ink-100 bg-white p-6">
                <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-2">
                  {t("email")}
                </dt>
                <dd>
                  <a
                    href={`mailto:${BRAND_EMAIL}`}
                    className="text-lg font-medium text-ink-900 hover:text-brand-champagne-dark transition-colors"
                  >
                    {BRAND_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="rounded-xl border border-ink-100 bg-white p-6">
                <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-2">
                  {t("hq")}
                </dt>
                <dd className="text-lg font-medium text-ink-900">{t("hqValue")}</dd>
              </div>
              <div className="rounded-xl border border-ink-100 bg-white p-6">
                <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-2">
                  {t("service")}
                </dt>
                <dd className="text-lg font-medium text-ink-900">{t("serviceValue")}</dd>
              </div>
            </dl>
          </div>
        </section>

        <PageCTA title={t("ctaTitle")} subtitle={t("ctaSubtitle")} />

        <JsonLd data={[contactPageSchema(), hqLocalBusinessSchema()]} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
