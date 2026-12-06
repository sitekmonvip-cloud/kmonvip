import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import FAQ from "@/components/page/FAQ";
import WhatsAppCTA from "@/components/page/WhatsAppCTA";
import { QuoteButton } from "@/components/QuoteModal";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/routing";

const IMG = "/images/parcerias/pousada-inacia";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pousadaInacia" });
  return buildMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/parcerias/pousada-inacia",
    image: `${IMG}/hero-desktop.webp`,
    keywords: t.raw("meta.keywords") as string[],
  });
}

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

// Images stay here (not translated); the texts of each card come from messages in the same order.
const PAISAGEM_IMAGES = [`${IMG}/salto-rio-preto.webp`, `${IMG}/santa-barbara.webp`, `${IMG}/mirante-janela.webp`];

type Landscape = { alt: string; title: string; caption: string };
type Card = { title: string; desc: string };
type Departure = { origin: string; time: string; desc: string };
type Faq = { q: string; a: string };

export default async function PousadaInaciaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pousadaInacia");
  const tp = await getTranslations("pageShared");
  // Pre-filled so every lead from this page self-identifies in the WhatsApp inbox.
  const waMessage = t("whatsappMessage");
  const landscape = t.raw("landscape.items") as Landscape[];
  const experience = t.raw("experience.items") as Card[];
  const offroad = t.raw("offroad.bullets") as string[];
  const departures = t.raw("departures.items") as Departure[];
  const faqs = t.raw("faq.items") as Faq[];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* ─── HERO ─────────────────────────────────────────────── */}
        {/* svh (not vh) so mobile browser chrome doesn't push the CTAs off-screen */}
        <section className="relative min-h-[92svh] md:min-h-[88vh] flex items-end overflow-hidden">
          {/* Art direction: portrait crop on phones, wide shot on desktop.
           * Plain <picture> so only ONE file downloads — two <Image fill>
           * siblings would preload both. Sources are already optimized webp. */}
          <picture>
            <source media="(min-width: 768px)" srcSet={`${IMG}/hero-desktop.webp`} />
            <img
              src={`${IMG}/hero-mobile.webp`}
              alt={t("hero.imgAlt")}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(10,10,10,0.93) 0%, rgba(10,10,10,0.78) 30%, rgba(10,10,10,0.22) 60%, rgba(10,10,10,0.35) 100%)",
            }}
          />

          {/* pb clears the site's fixed mobile language button (bottom-24 right-6,
           * 56px tall) so it never sits on top of the primary CTA. */}
          <div className="relative z-10 w-full mx-auto max-w-7xl px-5 pb-40 md:pb-20 pt-28">
            <div className="max-w-3xl">
              <span
                className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] mb-5 md:mb-6"
                style={{ color: "var(--brand-champagne)" }}
              >
                <span className="h-px w-6 sm:w-8" style={{ background: "var(--brand-champagne)" }} />
                {t("hero.eyebrow")}
              </span>

              <h1
                className="text-[2.3rem] leading-[1.04] sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-paper mb-5 md:mb-6"
                style={{ letterSpacing: "-0.03em" }}
              >
                {t("hero.h1a")}
                <br className="hidden sm:block" />{" "}{t("hero.h1b")}
              </h1>

              <p className="text-[15px] sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl mb-7 md:mb-9">
                {t("hero.lead")}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <WhatsAppCTA
                  message={waMessage}
                  buttonId="pousada-inacia-hero-whatsapp"
                  buttonLocation="pousada-inacia-hero"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-[15px] sm:text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-2xl active:scale-[0.97]"
                  style={{ background: "var(--brand-champagne)", color: "var(--c-ink-900)" }}
                >
                  <WhatsAppIcon />
                  {t("ctaWhatsApp")}
                </WhatsAppCTA>

                <QuoteButton
                  className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[15px] sm:text-sm font-medium border transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                  style={{ borderColor: "rgba(255,255,255,0.32)", color: "var(--c-paper)" }}
                >
                  {t("ctaQuote")}
                  <span style={{ color: "var(--brand-champagne)" }}>&rarr;</span>
                </QuoteButton>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FAIXA DE PARCERIA ────────────────────────────────── */}
        <section className="border-b border-ink-100" style={{ background: "var(--c-ink-50)" }}>
          <div className="mx-auto max-w-7xl px-5 py-5 md:py-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center sm:text-left">
            <Image
              src={`${IMG}/logo-pousada-inacia.webp`}
              alt={t("band.logoAlt")}
              width={110}
              height={80}
              className="h-11 md:h-12 w-auto object-contain shrink-0"
            />
            <div className="hidden sm:block h-10 w-px bg-ink-200" />
            <p className="text-[13px] sm:text-sm text-ink-500 leading-relaxed max-w-xl">
              {t.rich("band.text", { b: (chunks) => <strong className="font-medium text-ink-900">{chunks}</strong> })}
            </p>
          </div>
        </section>

        {/* No "/parcerias" crumb yet — the hub page doesn't exist until the event
         * landings land, and a crumb linking to a 404 is worse than no crumb. */}
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/parcerias/pousada-inacia" },
          ]}
        />

        {/* ─── A PAISAGEM ───────────────────────────────────────── */}
        <section className="pt-10 pb-14 md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="max-w-3xl mb-8 md:mb-14">
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-3 md:mb-4 block">
                {t("landscape.eyebrow")}
              </span>
              <h2
                className="text-[1.9rem] leading-[1.12] sm:text-4xl md:text-5xl font-medium tracking-tight mb-5"
                style={{ letterSpacing: "-0.025em" }}
              >
                {t("landscape.title")}
              </h2>
              <p className="text-[15px] md:text-lg text-ink-500 leading-relaxed">
                {t("landscape.lead")}
              </p>
            </div>

            {/* Horizontal snap-scroll on phones (the majority here), grid on desktop */}
            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {landscape.map((p, i) => (
                <figure key={PAISAGEM_IMAGES[i]} className="snap-center shrink-0 w-[78vw] sm:w-[55vw] md:w-auto">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-ink-100">
                    <Image
                      src={PAISAGEM_IMAGES[i]}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 768px) 78vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3.5">
                    <h3 className="text-base font-medium tracking-tight text-ink-900">{p.title}</h3>
                    <p className="text-[13px] sm:text-sm text-ink-500 leading-relaxed mt-1">{p.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ─── A EXPERIÊNCIA ────────────────────────────────────── */}
        <section className="py-14 md:py-24 bg-white border-y border-ink-100">
          <div className="mx-auto max-w-7xl px-5">
            <div className="max-w-2xl mb-9 md:mb-14">
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-3 md:mb-4 block">
                {t("experience.eyebrow")}
              </span>
              <h2
                className="text-[1.9rem] leading-[1.12] sm:text-4xl md:text-5xl font-medium tracking-tight"
                style={{ letterSpacing: "-0.025em" }}
              >
                {t("experience.title")}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-ink-100 rounded-2xl overflow-hidden border border-ink-100">
              {experience.map((d, i) => (
                <div key={i} className="bg-white p-7 md:p-10">
                  <span
                    className="block text-xs font-medium tracking-[0.1em] mb-4 md:mb-6"
                    style={{ color: "var(--brand-champagne-ink)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-medium tracking-tight text-ink-900 mb-2.5 leading-snug">
                    {d.title}
                  </h3>
                  <p className="text-[15px] sm:text-sm text-ink-500 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── O DESTINO ────────────────────────────────────────── */}
        <section className="py-14 md:py-24">
          <div className="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-ink-100 order-2 lg:order-1">
              <Image
                src={`${IMG}/pousada-piscina.webp`}
                alt={t("destination.imgAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-3 md:mb-4 block">
                {t("destination.eyebrow")}
              </span>
              <h2
                className="text-[1.9rem] leading-[1.12] sm:text-4xl font-medium tracking-tight mb-5"
                style={{ letterSpacing: "-0.025em" }}
              >
                {t("destination.title")}
              </h2>
              <div className="space-y-4 text-[15px] md:text-lg text-ink-500 leading-relaxed">
                <p>{t("destination.p1")}</p>
                <p>{t("destination.p2")}</p>
                <p className="text-ink-900">
                  {t("destination.p3a")}{" "}
                  <span className="font-medium">{t("destination.p3b")}</span>
                </p>
              </div>

              <a
                href="https://pousadainacia.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 text-sm font-medium text-ink-900 border-b border-ink-300 pb-1 hover:border-ink-900 transition-colors"
              >
                {t("destination.link")}
                <span style={{ color: "var(--brand-champagne-ink)" }}>&rarr;</span>
              </a>
            </div>
          </div>
        </section>

        {/* ─── 4X4 ──────────────────────────────────────────────── */}
        <section className="py-14 md:py-28" style={{ background: "var(--c-ink-900)" }}>
          <div className="mx-auto max-w-7xl px-5">
            <div className="max-w-3xl mb-9 md:mb-16">
              <span
                className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] mb-3 md:mb-4 block"
                style={{ color: "var(--brand-champagne)" }}
              >
                {t("offroad.eyebrow")}
              </span>
              <h2
                className="text-[1.9rem] leading-[1.1] sm:text-4xl md:text-5xl font-medium tracking-tight text-paper mb-5 md:mb-7"
                style={{ letterSpacing: "-0.03em" }}
              >
                {t("offroad.title")}
              </h2>
              <div className="space-y-4 text-[15px] md:text-lg text-white/65 leading-relaxed">
                <p>{t("offroad.p1")}</p>
                <p className="text-paper font-medium text-base md:text-xl">
                  {t("offroad.p2")}
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-4 md:gap-5">
              <div className="lg:col-span-8 relative aspect-[16/10] lg:aspect-[16/9] rounded-2xl overflow-hidden bg-ink-800">
                <Image
                  src={`${IMG}/hilux-trilha.webp`}
                  alt={t("offroad.img1Alt")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-4 relative aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden bg-ink-800">
                <Image
                  src={`${IMG}/hilux-mirante.webp`}
                  alt={t("offroad.img2Alt")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3.5 mt-9 md:mt-12 max-w-4xl">
              {offroad.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] md:text-base text-white/70">
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ background: "var(--brand-champagne)" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── SAÍDAS ───────────────────────────────────────────── */}
        <section className="py-14 md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="max-w-2xl mb-8 md:mb-12">
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-3 md:mb-4 block">
                {t("departures.eyebrow")}
              </span>
              <h2
                className="text-[1.9rem] leading-[1.12] sm:text-4xl font-medium tracking-tight mb-4"
                style={{ letterSpacing: "-0.025em" }}
              >
                {t("departures.title")}
              </h2>
              <p className="text-[15px] md:text-lg text-ink-500 leading-relaxed">
                {t("departures.lead")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-5">
              {departures.map((r) => (
                <article
                  key={r.origin}
                  className="rounded-2xl border border-ink-100 bg-white p-7 md:p-10 hover:border-ink-300 transition-colors"
                >
                  {/* Stacked on phones — side by side the time gets clipped at 390px */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-5 pb-5 border-b border-ink-100">
                    <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-ink-900">
                      {r.origin}
                    </h3>
                    <span className="text-sm text-ink-500 sm:shrink-0">{r.time}</span>
                  </div>
                  <p className="text-[15px] sm:text-sm text-ink-500 leading-relaxed">{r.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── WHATSAPP INLINE ──────────────────────────────────── */}
        <section className="pb-14 md:pb-24">
          <div className="mx-auto max-w-7xl px-5">
            <div
              className="rounded-3xl px-6 py-10 md:px-16 md:py-16 flex flex-col lg:flex-row lg:items-center gap-7 lg:gap-12"
              style={{ background: "var(--c-ink-50)", border: "1px solid var(--c-ink-100)" }}
            >
              <div className="flex-1">
                <h2
                  className="text-[1.6rem] leading-tight md:text-3xl font-medium tracking-tight mb-3"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {t("band2.title")}
                </h2>
                <p className="text-[15px] md:text-base text-ink-500 leading-relaxed max-w-xl">
                  {t("band2.lead")}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <WhatsAppCTA
                  message={waMessage}
                  buttonId="pousada-inacia-band-whatsapp"
                  buttonLocation="pousada-inacia-band"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-[15px] sm:text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.97]"
                  style={{ background: "var(--c-ink-900)", color: "var(--c-paper)" }}
                >
                  <WhatsAppIcon />
                  {t("ctaWhatsApp")}
                </WhatsAppCTA>

                <QuoteButton className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[15px] sm:text-sm font-medium border border-ink-200 bg-white text-ink-700 transition-all hover:border-ink-900 hover:text-ink-900 active:scale-[0.97]">
                  {t("ctaQuote")}
                </QuoteButton>
              </div>
            </div>
          </div>
        </section>

        <FAQ faqs={faqs} heading={t("faq.heading")} />

        {/* ─── CTA FINAL ────────────────────────────────────────── */}
        <section className="py-16 md:py-28" style={{ background: "var(--c-ink-900)" }}>
          <div className="mx-auto max-w-3xl px-5 text-center">
            <span
              className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] mb-4 md:mb-5 block"
              style={{ color: "var(--brand-champagne)" }}
            >
              {t("final.eyebrow")}
            </span>
            <h2
              className="text-[2rem] leading-[1.08] md:text-5xl font-medium tracking-tight text-paper mb-4 md:mb-5"
              style={{ letterSpacing: "-0.03em" }}
            >
              {t("final.title1")}
              <br />{t("final.title2")}
            </h2>
            <p className="text-[15px] md:text-lg text-white/60 mb-8 md:mb-10 max-w-xl mx-auto leading-relaxed">
              {t("final.lead")}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:justify-center">
              <WhatsAppCTA
                message={waMessage}
                buttonId="pousada-inacia-final-whatsapp"
                buttonLocation="pousada-inacia-final"
                className="inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-[15px] sm:text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-2xl active:scale-[0.97]"
                style={{ background: "var(--brand-champagne)", color: "var(--c-ink-900)" }}
              >
                <WhatsAppIcon />
                {t("ctaWhatsApp")}
              </WhatsAppCTA>

              <QuoteButton
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[15px] sm:text-sm font-medium border transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                style={{ borderColor: "rgba(255,255,255,0.32)", color: "var(--c-paper)" }}
              >
                {t("ctaQuote")}
                <span style={{ color: "var(--brand-champagne)" }}>&rarr;</span>
              </QuoteButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
