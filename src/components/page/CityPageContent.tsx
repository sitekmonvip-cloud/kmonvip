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
import { citySchema } from "@/components/seo/schemas";
import { serviceCityHref } from "@/lib/seo/constants";
import { getCityViews, getServiceViews } from "@/lib/seo/localized";
import type { Locale } from "@/i18n/routing";

type Props = { slug: string };

export default async function CityPageContent({ slug }: Props) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("cityPages.labels");
  const tp = await getTranslations("pageShared");
  const ta = await getTranslations("atuacao");
  const [allServices, allCities] = await Promise.all([getServiceViews(locale), getCityViews(locale)]);
  const city = allCities.find((c) => c.slug === slug)!;

  const serviceLinks = allServices.map((s) => ({
    href: serviceCityHref(s.slug, city.slug, `/servicos/${s.slug}`),
    title: s.name,
    desc: s.hook,
    image: s.image,
  }));

  const otherCities = allCities
    .filter((c) => c.slug !== city.slug)
    .slice(0, 3)
    .map((c) => ({
      href: `/atuacao/${c.slug}`,
      title: c.name,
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
            { name: ta("crumb"), path: "/atuacao" },
            { name: city.name, path: `/atuacao/${city.slug}` },
          ]}
        />

        <PageHero
          eyebrow={`${t("eyebrow", { region: city.region })}${city.isHQ ? ` · ${tp("hq")}` : ""}`}
          title={city.hook}
          subtitle={city.meta.description}
          image={city.image}
          imageAlt={city.name}
        />

        {/* Intro */}
        <section className="py-12 md:py-16" style={{ background: "var(--c-paper)" }}>
          <div className="mx-auto max-w-3xl px-5">
            <p className="text-base md:text-lg text-ink-700 leading-relaxed">
              {city.intro}
            </p>
          </div>
        </section>

        {/* Highlights */}
        <section className="pb-12" style={{ background: "var(--c-paper)" }}>
          <div className="mx-auto max-w-3xl px-5">
            <ul className="flex flex-col gap-3">
              {city.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-base text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-champagne shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <RelatedLinks heading={t("solutionsIn", { city: city.shortName })} links={serviceLinks} />

        <FAQ faqs={city.faqs} />

        <RelatedLinks heading={t("otherCities")} links={otherCities} />

        <PageCTA
          title={t("ctaTitle", { city: city.shortName })}
          subtitle={t("ctaSubtitle")}
        />

        {/* JSON-LD LocalBusiness */}
        <JsonLd data={citySchema(city)} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
