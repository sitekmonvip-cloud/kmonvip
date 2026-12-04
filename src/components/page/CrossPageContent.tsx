import { getLocale, getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageHero from "./PageHero";
import BreadcrumbsNav from "./BreadcrumbsNav";
import FAQ from "./FAQ";
import RelatedLinks from "./RelatedLinks";
import PageCTA from "./PageCTA";
import JsonLd from "@/components/seo/JsonLd";
import { serviceSchema } from "@/components/seo/schemas";
import { getCityViews, getCrossView, getServiceViews } from "@/lib/seo/localized";
import type { Locale } from "@/i18n/routing";

type Props = { serviceSlug: string; citySlug: string };

export default async function CrossPageContent({ serviceSlug, citySlug }: Props) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("servicePages.labels");
  const tp = await getTranslations("pageShared");
  const ts = await getTranslations("servicos");
  const [allServices, allCities, cross] = await Promise.all([
    getServiceViews(locale),
    getCityViews(locale),
    getCrossView(locale, serviceSlug, citySlug),
  ]);
  const service = allServices.find((s) => s.slug === serviceSlug)!;
  const city = allCities.find((c) => c.slug === citySlug)!;

  const otherServiceInCity = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3)
    .map((s) => ({
      href: `/servicos/${s.slug}`,
      title: s.name,
      desc: s.allBrazil,
      image: s.image,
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
            { name: city.name, path: `/servicos/${service.slug}/${city.slug}` },
          ]}
        />

        <PageHero
          eyebrow={`${service.name} · ${city.name}`}
          title={cross.hook}
          subtitle={cross.meta.description}
          image={service.image}
          imageAlt={t("imageAltCity", { service: service.name, city: city.name })}
        />

        <section className="py-12 md:py-16" style={{ background: "var(--c-paper)" }}>
          <div className="mx-auto max-w-3xl px-5">
            <p className="text-base md:text-lg text-ink-700 leading-relaxed mb-8">
              {cross.intro}
            </p>
            <ul className="flex flex-col gap-3">
              {cross.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-base text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-champagne shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FAQ faqs={cross.faqs} />

        <RelatedLinks
          heading={t("otherServicesIn", { city: city.shortName })}
          links={otherServiceInCity}
        />

        <PageCTA
          title={service.crossCtaTitle.replace("{city}", city.shortName)}
          subtitle={t("crossCtaSubtitle")}
        />

        <JsonLd data={serviceSchema(service, { areaCity: city })} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
