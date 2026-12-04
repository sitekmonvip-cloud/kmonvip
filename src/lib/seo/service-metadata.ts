import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "./metadata";
import { getServiceView, getCrossView } from "./localized";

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
