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
import { services } from "@/lib/seo/constants";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicos" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/servicos",
    keywords: t.raw("meta.keywords") as string[],
  });
}

export default async function ServicosHub({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("servicos");
  const tp = await getTranslations("pageShared");

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/servicos" },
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
            {services.map((s) => {
              const name = t(`items.${s.slug}`);
              return (
                <Link
                  key={s.slug}
                  href={`/servicos/${s.slug}`}
                  className="group relative rounded-2xl overflow-hidden bg-ink-900 text-paper aspect-[3/4] block"
                >
                  <Image
                    src={s.image}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <h2 className="text-xl font-medium tracking-tight mb-1">{name}</h2>
                    <span className="inline-flex items-center gap-1 mt-2 text-sm text-brand-champagne">
                      {t("explore")}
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
