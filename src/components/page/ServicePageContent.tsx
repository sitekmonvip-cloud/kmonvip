// Renderiza estrutura completa de uma página de serviço a partir do slug do serviço.
// Server Component — usa client subcomponents quando necessário (FAQ).
// O texto vem de lib/seo/localized.ts (pt = constants.ts; outros idiomas = messages).

import { getLocale, getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageHero from "./PageHero";
import BreadcrumbsNav from "./BreadcrumbsNav";
import FeatureList from "./FeatureList";
import FAQ from "./FAQ";
import RelatedLinks from "./RelatedLinks";
import PageCTA from "./PageCTA";
import JsonLd from "@/components/seo/JsonLd";
import { serviceSchema } from "@/components/seo/schemas";
import { serviceCityHref } from "@/lib/seo/constants";
import { getCityViews, getServiceViews } from "@/lib/seo/localized";
import type { Locale } from "@/i18n/routing";

type Props = { slug: string };

export default async function ServicePageContent({ slug }: Props) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("servicePages.labels");
  const tp = await getTranslations("pageShared");
  const ts = await getTranslations("servicos");
  const [allServices, allCities] = await Promise.all([getServiceViews(locale), getCityViews(locale)]);
  const service = allServices.find((s) => s.slug === slug)!;

  const related = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3)
    .map((s) => ({
      href: `/servicos/${s.slug}`,
      title: s.name,
      desc: s.hook,
      image: s.image,
    }));

  const cityLinks = allCities.slice(0, 3).map((c) => ({
    href: serviceCityHref(service.slug, c.slug, `/atuacao/${c.slug}`),
    title: service.cityLinkTitle.replace("{city}", c.name),
    desc: c.hook,
    image: c.image,
  }));

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: ts("crumb"), path: "/servicos" },
            { name: service.name, path: `/servicos/${service.slug}` },
          ]}
        />

        <PageHero
          eyebrow={service.name}
          title={service.hook}
          subtitle={service.meta.description}
          image={service.image}
          imageAlt={service.name}
        />

        {/* Intro */}
        <section className="py-12 md:py-16" style={{ background: "var(--c-paper)" }}>
          <div className="mx-auto max-w-3xl px-5">
            <p className="text-base md:text-lg text-ink-700 leading-relaxed">
              {service.intro}
            </p>
          </div>
        </section>

        <FeatureList features={service.features} heading={t("standard")} />

        <RelatedLinks heading={t("citiesHeading")} links={cityLinks} />

        <FAQ faqs={service.faqs} />

        <RelatedLinks heading={t("otherSolutions")} links={related} />

        <PageCTA title={service.ctaTitle} subtitle={t("ctaSubtitle")} />

        {/* JSON-LD Schema */}
        <JsonLd data={serviceSchema(service)} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
