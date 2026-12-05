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
  fleet,
  type Service,
  type City,
  type CrossPage,
  type FleetCategory,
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
  return cities.map((base) => {
    const k = base.slug;
    const text = (field: "shortName" | "hook" | "intro", fallback: string) =>
      tt.has(`${k}.${field}`) ? tt(`${k}.${field}`) : fallback;
    return {
      ...base,
      name: tc.has(`cities.${k}`) ? tc(`cities.${k}`) : base.name,
      shortName: text("shortName", base.shortName),
      hook: text("hook", base.hook),
      intro: text("intro", base.intro),
      meta: tt.has(`${k}.meta.title`)
        ? {
            title: tt(`${k}.meta.title`),
            description: tt(`${k}.meta.description`),
            keywords: tt.raw(`${k}.meta.keywords`) as string[],
          }
        : base.meta,
      highlights: tt.has(`${k}.highlights`) ? (tt.raw(`${k}.highlights`) as string[]) : base.highlights,
      faqs: tt.has(`${k}.faqs`) ? (tt.raw(`${k}.faqs`) as City["faqs"]) : base.faqs,
    };
  });
}

export async function getCityView(locale: Locale, slug: string): Promise<City> {
  const all = await getCityViews(locale);
  return all.find((c) => c.slug === slug)!;
}

/** Fleet categories: name and model come from frota.items (shared with the fleet hub); the rest from fleetPages. */
export async function getFleetViews(locale: Locale): Promise<FleetCategory[]> {
  if (isDefault(locale)) return fleet;
  const tf = await getTranslations({ locale, namespace: "frota" });
  const tp = await getTranslations({ locale, namespace: "fleetPages" });
  return fleet.map((base) => {
    const k = `items.${base.slug}`;
    if (!tp.has(`${k}.hook`)) return base;
    return {
      ...base,
      name: tf.has(`items.${base.slug}.name`) ? tf(`items.${base.slug}.name`) : base.name,
      hook: tp(`${k}.hook`),
      meta: {
        title: tp(`${k}.meta.title`),
        description: tp(`${k}.meta.description`),
        keywords: tp.raw(`${k}.meta.keywords`) as string[],
      },
      intro: tp(`${k}.intro`),
      specs: {
        passengers: tp(`${k}.passengers`),
        model: tf.has(`items.${base.slug}.model`) ? tf(`items.${base.slug}.model`) : base.specs.model,
      },
      features: tp.raw(`${k}.features`) as string[],
    };
  });
}

export async function getFleetView(locale: Locale, slug: string): Promise<FleetCategory> {
  const all = await getFleetViews(locale);
  return all.find((f) => f.slug === slug)!;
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
