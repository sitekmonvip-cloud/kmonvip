import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import PageCTA from "@/components/page/PageCTA";
import { buildMetadata } from "@/lib/seo/metadata";
import { fleet } from "@/lib/seo/constants";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "frota" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/frota",
    keywords: t.raw("meta.keywords") as string[],
  });
}

export default async function FrotaHub({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("frota");
  const tp = await getTranslations("pageShared");

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/frota" },
          ]}
        />

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-4 block">
              {t("eyebrow")}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-5 max-w-3xl">
              {t("title")}
            </h1>
            <p className="text-base md:text-lg text-ink-500 leading-relaxed max-w-2xl">{t("subtitle")}</p>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {fleet.map((f) => {
              const name = t(`items.${f.slug}.name`);
              return (
                <Link
                  key={f.slug}
                  href={`/frota/${f.slug}`}
                  className="group relative rounded-2xl overflow-hidden bg-ink-800 block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={f.image}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 text-paper">
                    <h2 className="text-lg font-medium tracking-tight mb-2">{name}</h2>
                    <p className="text-sm text-white/60 mb-3 line-clamp-2">{t(`items.${f.slug}.model`)}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-brand-champagne">
                      {t("viewCategory")}
                      <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <PageCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
