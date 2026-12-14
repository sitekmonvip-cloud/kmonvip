import Image from "next/image";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/seo/JsonLd";
import WhatsAppCTA from "@/components/page/WhatsAppCTA";
import LpHeader from "@/components/diarias/LpHeader";
import LazyBackgroundVideos from "@/components/LazyBackgroundVideos";
import Authority from "@/components/Authority";
import ProposalButton from "@/components/diarias/ProposalButton";
import { LP_PATH, MIN_HOURS } from "@/components/diarias/config";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/components/seo/schemas";
import { BRAND_EMAIL, SITE_URL } from "@/lib/seo/constants";
import { localizedMetadata } from "@/lib/seo/metadata";
import s from "./lp.module.css";

const IMG = "/images/diarias";
const FLEET_IMG = "/images/fleet";

const WA_MESSAGE =
  "Olá! Vim pela página de diárias corporativas da KMON VIP e quero uma proposta de carro com motorista para a minha empresa.";

export const generateMetadata = localizedMetadata({
  title: "Carro com Motorista por Diária para Empresas",
  description: `Diárias, eventos e contratos mensais de transporte executivo para empresas, embaixadas e delegações. Sedans, SUVs blindados, vans e ônibus com motorista, a partir de ${MIN_HOURS} horas.`,
  path: LP_PATH,
  image: `${IMG}/hero-sao-paulo.webp`,
  keywords: [
    "carro com motorista por diária",
    "motorista executivo por diária",
    "transporte executivo para empresas",
    "locação de carro com motorista para empresas",
    "contrato mensal de motorista executivo",
    "carro com motorista para eventos corporativos",
  ],
});

const iconProps = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

// Diária: relógio. Evento: grupo de pessoas. Contrato mensal: calendário com confirmação.
const ICONS = {
  diaria: (
    <svg {...iconProps}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
  ),
  evento: (
    <svg {...iconProps}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14h1a4 4 0 0 1 4 4v2" /></svg>
  ),
  mensal: (
    <svg {...iconProps}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></svg>
  ),
};

const CONTRACTS = [
  {
    icon: ICONS.diaria,
    tag: `A partir de ${MIN_HOURS} horas`,
    title: "Diária com motorista",
    items: ["Mesmo motorista o dia todo", "Esperas e trechos da agenda incluídos"],
  },
  {
    icon: ICONS.evento,
    tag: "Vários veículos e dias",
    title: "Eventos e comitivas",
    items: ["Sedans, vans e ônibus na mesma operação", "Coordenação em campo"],
  },
  {
    icon: ICONS.mensal,
    tag: "Contrato mensal",
    title: "Motorista dedicado",
    items: ["Motorista titular e reserva", "Relatório mensal de uso"],
  },
];

const FLEET = [
  { name: "Sedan executivo", model: "Toyota Corolla ou similar", pax: "1 a 4 passageiros", image: `${FLEET_IMG}/corola-sedan-executivo.webp`, alt: "Sedan executivo Toyota Corolla" },
  { name: "Sedan blindado", model: "Mercedes-Benz Classe E Blindado ou similar", pax: "1 a 4 passageiros", image: `${FLEET_IMG}/classe-e.webp`, alt: "Mercedes-Benz Classe E blindado preto" },
  { name: "SUV blindado", model: "Jeep Commander Blindado ou similar", pax: "1 a 4 passageiros", image: `${FLEET_IMG}/suv-commander.webp`, alt: "Jeep Commander blindado" },
  { name: "Mini van executiva", model: "Mercedes-Benz Vito ou similar", pax: "Até 7 passageiros", image: `${FLEET_IMG}/mini-van-vito.webp`, alt: "Mini van executiva Mercedes-Benz Vito" },
  { name: "Van executiva", model: "Mercedes-Benz Sprinter ou similar", pax: "8 a 15 passageiros", image: `${FLEET_IMG}/sprinter.webp`, alt: "Van executiva Mercedes-Benz Sprinter" },
  { name: "Ônibus premium", model: "Marcopolo Paradiso ou similar", pax: "30 a 50 passageiros", image: `${FLEET_IMG}/onibus-executivo.webp`, alt: "Ônibus executivo premium" },
];

const STEPS = [
  { title: "Agenda", desc: "Você envia datas, cidades e passageiros." },
  { title: "Proposta", desc: "Montamos a operação e enviamos o valor fechado." },
  { title: "Operação", desc: "Motorista à disposição durante todo o período." },
  { title: "Faturamento", desc: "Nota fiscal para a empresa." },
];

const YES = [
  "Diárias para diretoria e visitantes",
  "Eventos, congressos e comitivas",
  "Contratos mensais com motorista dedicado",
  "Embaixadas, órgãos públicos e delegações",
];
const NO = ["Corridas avulsas", "Deslocamentos de um único trecho", "Pessoa física"];

const CLIENTS = [
  { name: "ESPN", src: "/images/logos/espn.svg" },
  { name: "Google", src: "/images/logos/google.webp" },
  { name: "Live ABA", src: "/images/logos/live-aba.webp" },
  { name: "Microsoft", src: "/images/logos/microsoft.webp" },
  { name: "Shell", src: "/images/logos/shell-.webp" },
  { name: "XP Investimentos", src: "/images/logos/xp.webp" },
];

const FAQS = [
  { q: `Como funciona a diária de ${MIN_HOURS} horas?`, a: `Você contrata no mínimo ${MIN_HOURS} horas com carro e motorista exclusivos. As esperas e os trajetos da agenda, dentro desse período, estão incluídos. Para jornadas maiores, a proposta considera as horas da sua agenda. Eventos e contratos mensais são avaliados conforme a operação.` },
  { q: "Quem pode contratar?", a: "Empresas, embaixadas, órgãos públicos e delegações, com nota fiscal. Não atendemos pessoa física." },
  { q: "Vocês fazem corridas avulsas?", a: "Não. Trabalhamos com operações planejadas: diária, evento ou contrato." },
  { q: "O que está incluído na diária?", a: "Veículo, motorista treinado em protocolo executivo, combustível, esperas e os trajetos da agenda na cidade contratada." },
  { q: "Há veículos blindados e motorista bilíngue?", a: "Sim. Informe a preferência no formulário e confirmamos na proposta." },
  { q: "Com quanto tempo de antecedência devo solicitar?", a: "Para uma diária com um veículo, 48 horas costuma ser suficiente. Para eventos e comitivas, recomendamos duas semanas." },
  { q: "Em quais cidades vocês atendem?", a: "Brasília, São Paulo, Rio de Janeiro, Belo Horizonte, Manaus e Belém. Outras cidades sob consulta." },
];

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.2em]";
const h2 = "mt-4 text-3xl font-medium tracking-tight md:text-5xl";
const h2Style = { letterSpacing: "-0.03em" } as const;
const pill = "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-sm font-medium transition-transform hover:-translate-y-0.5";

export default function DiariasCorporativasPage() {
  return (
    <>
      <LpHeader />
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Diárias corporativas", path: LP_PATH },
          ]),
          faqSchema(FAQS),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE_URL}${LP_PATH}#service`,
            name: "Carro com motorista por diária para empresas",
            serviceType: "Transporte executivo com motorista por diária, evento ou contrato mensal",
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "Country", name: "Brasil" },
            url: `${SITE_URL}${LP_PATH}`,
          },
        ]}
      />

      <main className="flex-1 bg-[#0A0A0A] text-white">
        {/* ─── Hero ─── */}
        <section id="topo" className="relative isolate flex min-h-[88svh] items-center overflow-hidden">
          <div className="absolute inset-0 -z-20">
            {/* Mesmo vídeo da seção Diferenciais da home: poster imediato, vídeo carregado perto da viewport */}
            <LazyBackgroundVideos
              sources={[
                { src: "/videos/diferenciais-desktop.mp4", poster: "/images/diferenciais-bg-desktop.webp", className: "hidden md:block absolute inset-0 h-full w-full object-cover pointer-events-none" },
                { src: "/videos/diferenciais-mobile.mp4", poster: "/images/diferenciais-bg-mobile.webp", className: "md:hidden absolute inset-0 h-full w-full object-cover pointer-events-none" },
              ]}
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,9,0.7)_0%,rgba(10,10,9,0.55)_50%,rgba(10,10,9,0.85)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent" />

          <div className="mx-auto max-w-4xl px-5 pb-20 pt-32 text-center">
            <h1 className={`${s.rise} ${s.d1} text-4xl font-semibold leading-[1.06] sm:text-5xl md:text-[68px]`} style={h2Style}>
              Carro e motorista <em className="whitespace-nowrap text-[#BFB08A]">por diária</em> para a sua empresa
            </h1>
            <p className={`${s.rise} ${s.d2} mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl`}>
              Veículo executivo ou blindado com motorista exclusivo, à disposição da agenda da sua diretoria durante todo o dia.
            </p>
            <div className={`${s.rise} ${s.d3} mt-9 flex justify-center`}>
              <ProposalButton className={`${pill} bg-[#BFB08A] text-[#0A0A0A]`}>
                Solicitar proposta <span aria-hidden="true">&rarr;</span>
              </ProposalButton>
            </div>
            <div className={`${s.rise} ${s.d4} mx-auto mt-10 w-full max-w-lg`} role="img" aria-label={`Diária a partir de ${MIN_HOURS} horas, com mais horas conforme a agenda`}>
              <div className="relative h-2 rounded-full bg-white/15">
                {/* trecho mínimo: 6 de 8 horas da escala */}
                <div className="absolute inset-y-0 left-0 w-3/4 overflow-hidden rounded-full">
                  <div className={`${s.hoursFill} h-full origin-left rounded-full bg-[#BFB08A]`} />
                </div>
                {/* horas adicionais, conforme a agenda */}
                <div className={`${s.hoursExtra} absolute inset-y-0 right-0 w-1/4 rounded-r-full border-y border-r border-dashed border-[#BFB08A]/70`} />
                {Array.from({ length: MIN_HOURS }, (_, i) => (
                  <span
                    key={i}
                    style={{ left: `${((i + 1) / 8) * 100}%`, ["--i" as string]: i }}
                    className={`${s.hoursTick} absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#BFB08A]`}
                  />
                ))}
              </div>
              <div className="relative mt-3 h-10 text-xs text-white/65">
                <span className="absolute left-0">Início</span>
                <span className="absolute right-1/4 pr-2 text-right">
                  <strong className="block text-sm font-semibold text-[#BFB08A]">{MIN_HOURS} horas</strong>
                  mínimo
                </span>
                <span className="absolute right-0 w-1/4 pl-2 text-left leading-tight">+ horas da agenda</span>
              </div>
            </div>
            <p className={`${s.rise} ${s.d4} mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/65`}>
              <strong className="font-semibold text-white/85">Diária a partir de {MIN_HOURS} horas</strong>, com esperas e trechos da agenda incluídos.
              Atendemos somente empresas.
            </p>
          </div>
        </section>

        {/* ─── Clientes ─── */}
        <section aria-label="Empresas atendidas" className="overflow-hidden border-b border-[#E4E1DA] bg-[#FAF9F5] py-8">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#6d6a64]">Empresas que confiam na KMON VIP</p>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#FAF9F5] to-transparent md:w-40" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#FAF9F5] to-transparent md:w-40" />
            <ul className="flex w-max animate-marquee items-center">
              {[...CLIENTS, ...CLIENTS].map((c, i) => (
                <li key={`${c.name}-${i}`} aria-hidden={i >= CLIENTS.length ? true : undefined} className="mx-7 flex h-14 w-[140px] shrink-0 items-center justify-center md:mx-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.src} alt={i < CLIENTS.length ? c.name : ""} className="max-h-10 w-auto max-w-[130px] object-contain opacity-60 grayscale" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── Formas de contratar ─── */}
        <section id="formas" className="scroll-mt-20 bg-[#FAF9F5] py-20 text-[#111] md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className={`${s.reveal} max-w-2xl`}>
              <p className={`${eyebrow} text-[#7D6E49]`}>Contratação</p>
              <h2 className={h2} style={h2Style}>Três formas de contratar</h2>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {CONTRACTS.map((c) => (
                <article key={c.title} className={`${s.reveal} flex flex-col gap-3 rounded-2xl border border-[#E4E1DA] bg-white p-7`}>
                  <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EDE2] text-[#7D6E49]">{c.icon}</span>
                  <p className="text-sm font-medium text-[#7D6E49]">{c.tag}</p>
                  <h3 className="text-xl font-medium tracking-tight">{c.title}</h3>
                  <ul className="mt-1 space-y-2 border-t border-[#ECE9E2] pt-4 text-[15px] text-[#333]">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-2"><span className="text-[#7D6E49]" aria-hidden="true">—</span>{it}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="mt-10">
              <ProposalButton className={`${pill} bg-[#111] text-white`}>Solicitar proposta <span aria-hidden="true">&rarr;</span></ProposalButton>
            </div>
          </div>
        </section>

        {/* ─── Frota ─── */}
        <section id="frota" className="scroll-mt-20 border-t border-white/10 bg-[#161616] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className={`${s.reveal} max-w-2xl`}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Frota</p>
              <h2 className={h2} style={h2Style}>Um veículo para cada tipo de agenda</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FLEET.map((v) => (
                <article key={v.name} className={`${s.reveal} group relative flex flex-col overflow-hidden rounded-2xl bg-[#0A0A0A]`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-white">
                    <Image src={v.image} alt={v.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-medium tracking-tight">{v.name}</h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                      <li className="flex items-center gap-2.5"><span className="h-px w-4 bg-[#BFB08A]" aria-hidden="true" />{v.pax}</li>
                      <li className="flex items-center gap-2.5"><span className="h-px w-4 bg-[#BFB08A]" aria-hidden="true" />{v.model}</li>
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Como funciona ─── */}
        <section id="como" className="relative isolate scroll-mt-20 overflow-hidden bg-[#0A0A0A] py-20 md:py-28">
          <div className="absolute inset-0 -z-10">
            <Image src={`${IMG}/hero-sao-paulo.webp`} alt="" fill sizes="100vw" className="object-cover opacity-40 grayscale" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#0A0A0A_0%,rgba(10,10,10,0.55)_40%,#0A0A0A_100%)]" />
          </div>
          <div className="mx-auto max-w-7xl px-5">
            <div className={`${s.reveal} max-w-2xl`}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Como funciona</p>
              <h2 className={h2} style={h2Style}>Tudo combinado antes da operação</h2>
            </div>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {STEPS.map((st, i) => (
                <li key={st.title} className={`${s.reveal} border-t border-white/20 pt-6`}>
                  <span className="text-sm tabular-nums text-[#BFB08A]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-medium">{st.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── Para quem é ─── */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className={s.reveal}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Para quem é</p>
              <h2 className={h2} style={h2Style}>Feito para empresas</h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <div className={`${s.reveal} rounded-2xl border border-white/10 bg-[#161616] p-8`}>
                <h3 className="text-xl font-medium">Atendemos</h3>
                <ul className="mt-5 space-y-3 text-[15px]">
                  {YES.map((t) => <li key={t} className="relative pl-7"><span className="absolute left-0 text-[#BFB08A]" aria-hidden="true">✓</span>{t}</li>)}
                </ul>
              </div>
              <div className={`${s.reveal} rounded-2xl border border-white/10 p-8 text-white/60`}>
                <h3 className="text-xl font-medium">Não atendemos</h3>
                <ul className="mt-5 space-y-3 text-[15px]">
                  {NO.map((t) => <li key={t} className="relative pl-7"><span className="absolute left-0" aria-hidden="true">✕</span>{t}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Grandes marcos (mesma seção da home) ─── */}
        <div className="bg-[#FAF9F5] text-[#111]">
          <Authority timelineOnly />
        </div>

        {/* ─── CTA final ─── */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_0.8fr] lg:gap-14">
            <div className={s.reveal}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Proposta</p>
              <h2 className={h2} style={h2Style}>Peça a proposta para a sua agenda</h2>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ProposalButton className={`${pill} bg-white text-[#0A0A0A]`}>Solicitar proposta <span aria-hidden="true">&rarr;</span></ProposalButton>
                <WhatsAppCTA message={WA_MESSAGE} buttonId="diarias-final-whatsapp" buttonLocation="diarias-final" className={`${pill} border border-white/30 text-white hover:border-white/70`}>
                  Falar com um consultor
                </WhatsAppCTA>
              </div>
            </div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] justify-self-end overflow-hidden rounded-2xl max-lg:aspect-[16/10] max-lg:max-w-none">
              <Image src={`${IMG}/motorista-suv.webp`} alt="Motorista abrindo a porta traseira de um SUV preto" fill sizes="(max-width: 1024px) 100vw, 440px" className="object-cover" />
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section id="perguntas" className="scroll-mt-20 bg-[#FAF9F5] py-20 text-[#111] md:py-28">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className={h2} style={h2Style}>Perguntas frequentes</h2>
            <div className="mt-10 divide-y divide-[#D9D5CC] border-y border-[#D9D5CC]">
              {FAQS.map((f, i) => (
                <details key={f.q} open={i === 0} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="shrink-0 text-xl text-[#7D6E49] transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-[#5f5c56]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0A0A0A] text-sm text-white/55">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-12 gap-y-5 px-5 py-10">
          <Image src="/images/logos/logo SVG KMON preta.svg" alt="KMON VIP" width={90} height={30} className="h-8 w-auto invert" />
          <a href={`mailto:${BRAND_EMAIL}`} className="text-white/80 hover:text-white">{BRAND_EMAIL}</a>
          <nav aria-label="Legal" className="flex gap-5 text-xs text-white/40">
            <Link href="/politica-de-privacidade" className="hover:text-white/70">Política de privacidade</Link>
            <Link href="/lgpd" className="hover:text-white/70">LGPD</Link>
          </nav>
        </div>
        <p className="border-t border-white/[0.08] px-5 py-5 text-center text-xs text-white/30">
          &copy; {new Date().getFullYear()} KMON VIP.
        </p>
      </footer>
    </>
  );
}
