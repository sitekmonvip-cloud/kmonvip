// Locale-aware views over the Portuguese data in constants.ts.
//
// pt (the default locale) reads constants.ts directly, so that file stays the
// source of truth for the Portuguese copy. Every other locale reads the
// `servicePages` / `cityTexts` namespaces from messages/<locale>.json and falls
// back to the Portuguese entry when a key is missing, so a half-translated
// locale degrades to Portuguese instead of throwing.
//
// `cityTexts.<slug>.{shortName,hook}` is shared with the city pages; extend it
// there (meta, intro, highlights, faqs) rather than creating a second namespace.
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import {
  services,
  cities,
  crossPages,
  type Service,
  type City,
  type CrossPage,
} from "./constants";

export type ServiceView = Service & {
  /** Link-card title in the city list, with a {city} placeholder. */
  cityLinkTitle: string;
  /** Card description used on cross pages ("<service> across Brazil"). */
  allBrazil: string;
  ctaTitle: string;
  /** Closing CTA title on cross pages, with a {city} placeholder. */
  crossCtaTitle: string;
};

const isDefault = (locale: Locale) => locale === routing.defaultLocale;

export async function getServiceViews(locale: Locale): Promise<ServiceView[]> {
  const ts = await getTranslations({ locale, namespace: "servicePages" });
  const tn = await getTranslations({ locale, namespace: "servicos" });

  return services.map((base): ServiceView => {
    const key = `services.${base.slug}`;
    const short = base.shortName.toLowerCase();
    const ptView: ServiceView = {
      ...base,
      cityLinkTitle: `${base.shortName} em {city}`,
      allBrazil: `${base.shortName} em todo o Brasil`,
      ctaTitle: `Pronto para contratar ${short}?`,
      crossCtaTitle: `Solicite ${short} em {city}`,
    };
    if (isDefault(locale) || !ts.has(`${key}.hook`)) return ptView;

    return {
      ...base,
      name: tn.has(`items.${base.slug}`) ? tn(`items.${base.slug}`) : base.name,
      shortName: ts(`${key}.shortName`),
      hook: ts(`${key}.hook`),
      meta: {
        title: ts(`${key}.meta.title`),
        description: ts(`${key}.meta.description`),
        keywords: ts.raw(`${key}.meta.keywords`) as string[],
      },
      intro: ts(`${key}.intro`),
      features: ts.raw(`${key}.features`) as Service["features"],
      faqs: ts.raw(`${key}.faqs`) as Service["faqs"],
      // raw(): these keep a literal {city} that the components fill in themselves.
      cityLinkTitle: ts.raw(`${key}.cityLinkTitle`) as string,
      allBrazil: ts(`${key}.allBrazil`),
      ctaTitle: ts(`${key}.ctaTitle`),
      crossCtaTitle: ts.raw(`${key}.crossCtaTitle`) as string,
    };
  });
}

export async function getServiceView(locale: Locale, slug: string): Promise<ServiceView> {
  const all = await getServiceViews(locale);
  return all.find((s) => s.slug === slug)!;
}

export async function getCityViews(locale: Locale): Promise<City[]> {
  if (isDefault(locale)) return cities;
  const tc = await getTranslations({ locale, namespace: "atuacao" });
  const tt = await getTranslations({ locale, namespace: "cityTexts" });
  return cities.map((base) => ({
    ...base,
    name: tc.has(`cities.${base.slug}`) ? tc(`cities.${base.slug}`) : base.name,
    shortName: tt.has(`${base.slug}.shortName`) ? tt(`${base.slug}.shortName`) : base.shortName,
    hook: tt.has(`${base.slug}.hook`) ? tt(`${base.slug}.hook`) : base.hook,
  }));
}

export async function getCrossView(
  locale: Locale,
  serviceSlug: string,
  citySlug: string
): Promise<CrossPage> {
  const base = crossPages.find((c) => c.serviceSlug === serviceSlug && c.citySlug === citySlug)!;
  if (isDefault(locale)) return base;
  const ts = await getTranslations({ locale, namespace: "servicePages" });
  const key = `cross.${serviceSlug}.${citySlug}`;
  if (!ts.has(`${key}.hook`)) return base;
  return {
    ...base,
    hook: ts(`${key}.hook`),
    meta: {
      title: ts(`${key}.meta.title`),
      description: ts(`${key}.meta.description`),
      keywords: ts.raw(`${key}.meta.keywords`) as string[],
    },
    intro: ts(`${key}.intro`),
    bullets: ts.raw(`${key}.bullets`) as string[],
    faqs: ts.raw(`${key}.faqs`) as CrossPage["faqs"],
  };
}
