import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "./metadata";
import { getServiceView, getCrossView, getFleetView, getCityView } from "./localized";

type Params = { params: Promise<{ locale: string }> };

/** generateMetadata for /servicos/<slug>, reading the title/description of the requested locale. */
export function serviceMetadata(slug: string) {
  return async ({ params }: Params): Promise<Metadata> => {
    const locale = (await params).locale as Locale;
    const service = await getServiceView(locale, slug);
    return buildMetadata({
      locale,
      title: service.meta.title,
      description: service.meta.description,
      path: `/servicos/${slug}`,
      image: service.image,
      keywords: service.meta.keywords,
    });
  };
}

/** generateMetadata for /servicos/<service>/<city>. */
export function crossMetadata(serviceSlug: string, citySlug: string) {
  return async ({ params }: Params): Promise<Metadata> => {
    const locale = (await params).locale as Locale;
    const cross = await getCrossView(locale, serviceSlug, citySlug);
    return buildMetadata({
      locale,
      title: cross.meta.title,
      description: cross.meta.description,
      path: `/servicos/${serviceSlug}/${citySlug}`,
      keywords: cross.meta.keywords,
    });
  };
}

/** generateMetadata for /frota/<slug>. */
export function fleetMetadata(slug: string) {
  return async ({ params }: Params): Promise<Metadata> => {
    const locale = (await params).locale as Locale;
    const item = await getFleetView(locale, slug);
    return buildMetadata({
      locale,
      title: item.meta.title,
      description: item.meta.description,
      path: `/frota/${slug}`,
      image: item.image,
      keywords: item.meta.keywords,
    });
  };
}

/** generateMetadata for /atuacao/<slug>. */
export function cityMetadata(slug: string) {
  return async ({ params }: Params): Promise<Metadata> => {
    const locale = (await params).locale as Locale;
    const city = await getCityView(locale, slug);
    return buildMetadata({
      locale,
      title: city.meta.title,
      description: city.meta.description,
      path: `/atuacao/${slug}`,
      image: city.image,
      keywords: city.meta.keywords,
    });
  };
}
