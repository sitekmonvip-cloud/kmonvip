import Image from "next/image";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/seo/JsonLd";
import WhatsAppCTA from "@/components/page/WhatsAppCTA";
import LpHeader from "@/components/diarias/LpHeader";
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

const CONTRACTS = [
  {
    tag: `A partir de ${MIN_HOURS} horas`,
    title: "Diária com motorista",
    desc: "Carro e motorista exclusivos para um executivo ou uma diretoria durante o dia.",
    items: ["Mesmo motorista o dia todo", "Esperas e trechos da agenda incluídos", "Roteiro revisado antes da operação"],
  },
  {
    tag: "Vários veículos e dias",
    title: "Eventos e comitivas",
    desc: "Congressos, lançamentos, roadshows e delegações com coordenação única.",
    items: ["Sedans, vans e ônibus na mesma operação", "Coordenação da operação em campo", "Receptivo dos convidados"],
  },
  {
    tag: "Contrato mensal",
    title: "Motorista dedicado",
    desc: "Transporte contínuo para a diretoria, com frota e motorista fixos.",
    items: ["Motorista titular e reserva", "Relatório mensal de uso", "Faturamento com nota fiscal"],
  },
];

const FLEET = [
  { name: "Sedan executivo", model: "Toyota Corolla ou similar", pax: "1 a 4 passageiros", image: `${FLEET_IMG}/corola-sedan-executivo.webp`, alt: "Sedan executivo Toyota Corolla", desc: "Diária para a agenda de executivos e visitantes." },
  { name: "Sedan blindado", model: "Mercedes-Benz Classe E Blindado ou similar", pax: "1 a 4 passageiros", image: `${FLEET_IMG}/classe-e.webp`, alt: "Mercedes-Benz Classe E blindado preto", desc: "Diretoria e autoridades que pedem proteção com discrição." },
  { name: "SUV blindado", model: "Jeep Commander Blindado ou similar", pax: "1 a 4 passageiros", image: `${FLEET_IMG}/suv-commander.webp`, alt: "Jeep Commander blindado", desc: "Agendas de segurança elevada com mais espaço a bordo." },
  { name: "Mini van executiva", model: "Mercedes-Benz Vito ou similar", pax: "Até 7 passageiros", image: `${FLEET_IMG}/mini-van-vito.webp`, alt: "Mini van executiva Mercedes-Benz Vito", desc: "Pequenas comitivas e equipes em roadshow." },
  { name: "Van executiva", model: "Mercedes-Benz Sprinter ou similar", pax: "8 a 15 passageiros", image: `${FLEET_IMG}/sprinter.webp`, alt: "Van executiva Mercedes-Benz Sprinter", desc: "Grupos de convidados em eventos corporativos." },
  { name: "Ônibus premium", model: "Marcopolo Paradiso ou similar", pax: "30 a 50 passageiros", image: `${FLEET_IMG}/onibus-executivo.webp`, alt: "Ônibus executivo premium", desc: "Delegações e deslocamentos de congresso." },
];

const STEPS = [
  { title: "Agenda", desc: "Você informa os dias, as cidades, os passageiros e os compromissos." },
  { title: "Proposta", desc: "Montamos a operação com veículos e motoristas e enviamos o valor fechado." },
  { title: "Na diária", desc: "Motorista treinado em protocolo executivo, à disposição durante todo o período." },
  { title: "Faturamento", desc: "Nota fiscal para a empresa, por diária, evento ou mês." },
];

const DAY = [
  { part: "Manhã", who: "Diretoria", items: [["Retirada no hotel", "07h30"], ["Reunião na Faria Lima", "09h"]] },
  { part: "Tarde", who: "Clientes", items: [["Almoço nos Jardins", "12h30"], ["Visita em Barueri", "15h"]] },
  { part: "Noite", who: "Evento", items: [["Lançamento", "18h"], ["Jantar e retorno", "21h"]] },
];

const YES = [
  "Empresas que precisam de carro e motorista por diária",
  "Agendas de diretoria, conselho e visitantes internacionais",
  "Eventos, congressos, roadshows e comitivas",
  "Contratos mensais com motorista dedicado",
  "Embaixadas, órgãos públicos e delegações",
];
const NO = ["Corridas avulsas e chamadas de última hora", "Deslocamentos de um único trecho", "Pessoa física", "Festas e cerimônias particulares"];

const OPS = [
  { year: "2024", title: "Visita do Presidente Biden", desc: "Receptivo executivo e blindado para a comitiva presidencial dos Estados Unidos." },
  { year: "2024", title: "NFL Brasil", desc: "Operação para a primeira partida oficial da NFL sediada no Brasil." },
  { year: "2025", title: "COP 30, Belém", desc: "Frota executiva para delegações em missão na Amazônia." },
  { year: "2026", title: "Lançamento Nike", desc: "Receptivo executivo para o evento de apresentação da nova camisa oficial da Seleção." },
];

const CLIENTS = [
  { name: "Google", src: "/images/logos/google.webp" },
  { name: "Microsoft", src: "/images/logos/microsoft.webp" },
  { name: "Shell", src: "/images/logos/shell-.webp" },
  { name: "XP Investimentos", src: "/images/logos/xp.webp" },
];

const FAQS = [
  { q: "Como funciona a contratação?", a: `Atendemos por diária, a partir de ${MIN_HOURS} horas, por evento ou em contrato mensal. A proposta é montada a partir da agenda que você envia.` },
  { q: "Qual é o mínimo de contratação?", a: `A diária começa em ${MIN_HOURS} horas. Eventos e contratos mensais são avaliados conforme a operação: número de veículos, dias e período. Envie a agenda e indicamos o formato ideal.` },
  { q: "Quem pode contratar?", a: "Empresas, embaixadas, órgãos públicos e delegações, com faturamento e nota fiscal. Não atendemos pessoa física." },
  { q: "Vocês fazem corridas avulsas?", a: "Não. Trabalhamos com operações planejadas para empresas. Traslados entram quando fazem parte de uma diária, evento ou contrato." },
  { q: "O que está incluído na diária?", a: "Veículo, motorista treinado em protocolo executivo, combustível, esperas e os trajetos da agenda dentro da cidade contratada." },
  { q: "Há veículos blindados e motorista bilíngue?", a: "Sim. Operamos sedans e SUVs blindados e contamos com motoristas bilíngues. Informe a preferência no formulário e confirmamos na proposta." },
  { q: "Com quanto tempo de antecedência devo solicitar?", a: "Para uma diária com um veículo, 48 horas costuma ser suficiente. Para eventos, comitivas e operações com mais de dois veículos, recomendamos pelo menos duas semanas." },
  { q: "Há suporte durante a operação?", a: "Sim. Durante o contrato, uma central acompanha a operação 24 horas e ajusta mudanças de agenda com o motorista." },
  { q: "Em quais cidades vocês atendem?", a: "Brasília, São Paulo, Rio de Janeiro, Belo Horizonte, Manaus e Belém. Outras cidades sob consulta." },
  { q: "Como é feito o faturamento?", a: "Por proposta aprovada, com nota fiscal para a empresa contratante." },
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
        {/* ─── Hero + formulário ─── */}
        <section id="topo" className="relative isolate overflow-hidden">
          <div className={`absolute inset-0 -z-20 ${s.heroImage}`}>
            <Image src={`${IMG}/hero-sao-paulo.webp`} alt="" fill priority sizes="100vw" className="object-cover object-[50%_40%] saturate-75 brightness-75" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,0.94)_0%,rgba(10,10,10,0.78)_42%,rgba(10,10,10,0.4)_72%,rgba(10,10,10,0.6)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#0A0A0A] to-transparent" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-32 md:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24">
            <div>
              <div className={`${s.rise} ${s.d1} mb-7 flex items-center gap-4`}>
                <span className="text-[22px] font-bold italic" style={{ letterSpacing: "-0.03em" }}>KMON</span>
                <span className={`${eyebrow} border-l border-white/35 pl-4 leading-relaxed text-white/80`}>
                  Transporte executivo
                  <br />
                  para empresas
                </span>
              </div>
              <h1 className={`${s.rise} ${s.d2} text-4xl font-bold italic leading-[1.03] sm:text-5xl md:text-[64px]`} style={h2Style}>
                Carro e motorista <em className="text-[#BFB08A]">por diária</em> para a sua empresa
              </h1>
              <p className={`${s.rise} ${s.d3} mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg`}>
                Sedans executivos e blindados, SUVs, vans e ônibus com motorista à disposição da diretoria, dos convidados e das comitivas. A agenda é planejada antes, não na hora.
              </p>
              <div className={`${s.rise} ${s.d4} mt-8 flex flex-col gap-3 sm:flex-row`}>
                <ProposalButton className={`${pill} bg-white text-[#0A0A0A]`}>
                  Solicitar proposta <span aria-hidden="true">&rarr;</span>
                </ProposalButton>
                <a href="#formas" className={`${pill} border border-white/40 text-white hover:border-white`}>Formas de contratação</a>
              </div>
              <p className={`${s.rise} ${s.d4} mt-8 text-sm text-white/60`}>
                Diárias a partir de {MIN_HOURS} horas · eventos · contratos mensais · somente empresas
              </p>
              <ul className={`${s.rise} ${s.d4} mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm text-white/70`}>
                <li><strong className="font-semibold text-white">35+ anos</strong> de operação</li>
                <li>Frota executiva e blindada</li>
                <li>Motoristas bilíngues</li>
              </ul>
            </div>
            <aside id="proposta" className={`${s.rise} ${s.d4} rounded-3xl border border-white/15 bg-[#0A0A0A]/75 p-7 backdrop-blur sm:p-9`}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Como pedir uma proposta</p>
              <h2 className="mt-3 text-2xl font-bold italic leading-tight sm:text-3xl" style={h2Style}>
                Envie a agenda e devolvemos uma proposta montada para ela
              </h2>
              <ol className="mt-6 space-y-4 text-sm leading-relaxed text-white/75">
                <li className="flex gap-4"><span className="font-semibold text-[#BFB08A]">1</span><span>Informe a operação: tipo de contratação, cidade, datas, horas por dia e veículo.</span></li>
                <li className="flex gap-4"><span className="font-semibold text-[#BFB08A]">2</span><span>Identifique a empresa: nome, CNPJ e seus dados de contato.</span></li>
                <li className="flex gap-4"><span className="font-semibold text-[#BFB08A]">3</span><span>Nossa equipe retorna com a proposta e confirma os detalhes da operação.</span></li>
              </ol>
              <ProposalButton className={`${pill} mt-8 w-full bg-[#BFB08A] text-[#0A0A0A]`}>
                Solicitar proposta <span aria-hidden="true">&rarr;</span>
              </ProposalButton>
              <p className="mt-4 text-center text-xs text-white/50">
                Atendemos somente empresas e instituições, com diárias a partir de {MIN_HOURS} horas.
              </p>
            </aside>
          </div>
        </section>

        {/* ─── Diferenciais ─── */}
        <section aria-label="Diferenciais" className="border-y border-white/10 bg-[#161616]">
          <div className="mx-auto grid max-w-7xl sm:grid-cols-3">
            {[
              ["Somente empresas", "Diárias, eventos e contratos faturados para a empresa contratante."],
              [`A partir de ${MIN_HOURS} horas`, "Carro e motorista exclusivos durante todo o período contratado."],
              ["Agenda planejada", "Trajetos, esperas e horários definidos com a sua equipe antes da operação."],
            ].map(([t, d], i) => (
              <div key={t} className={`px-5 py-8 md:px-8 ${i > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}>
                <p className="text-sm tabular-nums text-[#BFB08A]">0{i + 1}</p>
                <p className="mt-2 text-base font-medium">{t}</p>
                <p className="mt-1 text-sm text-white/55">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Formas de contratar ─── */}
        <section id="formas" className="scroll-mt-20 bg-[#FAF9F5] py-20 text-[#111] md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className={`${s.reveal} max-w-2xl`}>
              <p className={`${eyebrow} text-[#7D6E49]`}>Contratação</p>
              <h2 className={h2} style={h2Style}>Três formas de contratar</h2>
              <p className="mt-4 text-[#5f5c56]">
                Toda contratação começa pela agenda: datas, cidades, passageiros e horários. A partir dela montamos a operação e enviamos uma proposta fechada.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {CONTRACTS.map((c) => (
                <article key={c.title} className={`${s.reveal} flex flex-col gap-3 rounded-2xl border border-[#E4E1DA] bg-white p-7`}>
                  <p className="text-sm font-medium text-[#7D6E49]">{c.tag}</p>
                  <h3 className="text-xl font-medium tracking-tight">{c.title}</h3>
                  <p className="text-[15px] text-[#5f5c56]">{c.desc}</p>
                  <ul className="mt-2 space-y-2 border-t border-[#ECE9E2] pt-4 text-[15px] text-[#333]">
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
              <p className="mt-4 text-white/60">Escolha o veículo na proposta ou peça nossa indicação conforme o número de passageiros e a operação.</p>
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
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{v.desc}</p>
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
              <h2 className={h2} style={h2Style}>Em uma agenda corporativa, nada é decidido na hora</h2>
              <p className="mt-4 text-white/60">Por isso combinamos tudo antes: horários, trajetos, esperas e pontos de encontro.</p>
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

        {/* ─── Exemplo de agenda ─── */}
        <section className="bg-[#E8E6E1] py-20 text-[#111] md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className={s.reveal}>
                <p className={`${eyebrow} text-[#7D6E49]`}>Exemplo de agenda</p>
                <h2 className={h2} style={h2Style}>Um dia de diária em São Paulo</h2>
              </div>
              <div className="mt-10 grid gap-3.5 sm:grid-cols-3">
                {DAY.map((d) => (
                  <div key={d.part} className={`${s.reveal} rounded-2xl bg-white p-6`}>
                    <p className="text-sm text-[#7D6E49]">{d.part}</p>
                    <p className="mb-4 text-2xl font-medium tracking-tight">{d.who}</p>
                    <ul className="space-y-2.5 border-t border-[#EBE8E1] pt-4 text-sm text-[#333]">
                      {d.items.map(([name, time]) => (
                        <li key={name} className="flex justify-between gap-3">
                          <span>{name}</span>
                          <span className="whitespace-nowrap font-semibold text-[#111]">{time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-[#6d6a64]">
                Exemplo ilustrativo: 1 sedan executivo e 1 motorista bilíngue, 13h30 à disposição. A operação real é montada conforme a sua agenda.
              </p>
            </div>
            <figure className="mx-auto w-full max-w-[340px]">
              <svg viewBox="0 0 360 420" role="img" aria-label="Rota ilustrativa de uma diária com seis paradas" className="block h-auto w-full">
                <path d="M40 380 C40 330 70 320 110 318 L170 316 C205 315 215 290 214 260 L212 200 C211 165 235 150 268 150 C300 150 320 130 320 98 L318 40" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path className={s.routeDot} pathLength={100} strokeDasharray="5 95" d="M40 380 C40 330 70 320 110 318 L170 316 C205 315 215 290 214 260 L212 200 C211 165 235 150 268 150 C300 150 320 130 320 98 L318 40" fill="none" stroke="#BFB08A" strokeWidth="5" strokeLinecap="round" />
                <g fill="#111" stroke="#E8E6E1" strokeWidth="4">
                  <circle cx="40" cy="380" r="8" /><circle cx="110" cy="318" r="8" /><circle cx="214" cy="262" r="8" /><circle cx="240" cy="156" r="8" /><circle cx="318" cy="112" r="8" /><circle cx="318" cy="40" r="8" />
                </g>
                <g fontFamily="Inter, sans-serif" fontSize="13" fill="#333">
                  <text x="58" y="398">07h30</text><text x="96" y="300">09h</text><text x="228" y="276">12h30</text><text x="176" y="140">15h</text><text x="262" y="122" textAnchor="end">18h</text><text x="300" y="34" textAnchor="end">21h</text>
                </g>
              </svg>
              <figcaption className="mt-3 text-center text-sm uppercase tracking-[0.2em]">
                São Paulo
                <span className="block text-[11px] tracking-[0.16em] text-[#6d6a64]">Rota de uma diária</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ─── Para quem é ─── */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className={s.reveal}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Para quem é</p>
              <h2 className={h2} style={h2Style}>Operações planejadas para empresas</h2>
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

        {/* ─── Operações e clientes ─── */}
        <section className="bg-[#FAF9F5] py-20 text-[#111] md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className={s.reveal}>
              <p className={`${eyebrow} text-[#7D6E49]`}>Operações</p>
              <h2 className={h2} style={h2Style}>Mais de 35 anos em agendas que não podem falhar</h2>
            </div>
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {OPS.map((o) => (
                <div key={o.title} className={`${s.reveal} border-t border-[#D9D5CC] pt-5`}>
                  <p className="text-sm tabular-nums text-[#7D6E49]">{o.year}</p>
                  <h3 className="mt-2 text-lg font-medium">{o.title}</h3>
                  <p className="mt-2 text-[15px] text-[#5f5c56]">{o.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 border-t border-[#D9D5CC] pt-10">
              <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-[#6d6a64]">Empresas que já confiaram suas agendas à KMON VIP</p>
              <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                {CLIENTS.map((c) => (
                  <li key={c.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.src} alt={c.name} loading="lazy" className="max-h-10 w-auto max-w-[140px] object-contain opacity-60 grayscale" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── CTA final ─── */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_0.8fr] lg:gap-14">
            <div className={s.reveal}>
              <p className={`${eyebrow} text-[#BFB08A]`}>Proposta</p>
              <h2 className={h2} style={h2Style}>Planeje a próxima agenda da sua diretoria</h2>
              <p className="mt-4 max-w-lg text-white/65">Envie datas, cidades e passageiros. Devolvemos uma proposta fechada, por diária, evento ou contrato mensal.</p>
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
            <p className={`${eyebrow} text-[#7D6E49]`}>Perguntas frequentes</p>
            <h2 className={h2} style={h2Style}>Antes de contratar</h2>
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
          <span>Sede em Brasília · atendimento nacional</span>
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
