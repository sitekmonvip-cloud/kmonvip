import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, hqLocalBusinessSchema } from "@/components/seo/schemas";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  SITE_URL,
  SITE_NAME,
  BRAND_PHONE,
  BRAND_EMAIL,
  services,
  cities,
  fleet,
} from "@/lib/seo/constants";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

const PATH = "/for-ai";
const TITLE = "KMON VIP em resumo: fatos, serviços, cidades e frota";
const DESCRIPTION =
  "Resumo objetivo da KMON VIP, empresa de transporte executivo, blindado e diplomático com motorista, sediada em Brasília: serviços, cidades, frota, operações atendidas e contato.";

// Texto factual e direto, no mesmo idioma do site principal (pt). Só o pt é indexável (ver i18n-status).
const FAQS = [
  {
    q: "O que é a KMON VIP?",
    a: "A KMON VIP é uma empresa brasileira de transporte executivo, blindado e diplomático com motorista, sediada em Brasília (DF). Atende executivos, autoridades, embaixadas, delegações estrangeiras e grandes eventos.",
  },
  {
    q: "Em quais cidades a KMON VIP atende?",
    a: `${cities.map((c) => c.name).join(", ")}.`,
  },
  {
    q: "A KMON VIP atende 24 horas?",
    a: "Sim. A operação funciona 24 horas por dia, com suporte ininterrupto.",
  },
  {
    q: "Como é feita a contratação?",
    a: "Por hora, diária, evento ou contrato mensal, sempre com cotação personalizada. A cotação é solicitada pelo formulário em kmonvip.com/cotacao, por WhatsApp ou por e-mail.",
  },
  {
    q: "Os motoristas falam outros idiomas?",
    a: "A KMON VIP atende em português, inglês e espanhol, com motoristas treinados em protocolo executivo, direção defensiva e atendimento bilíngue.",
  },
  {
    q: "A KMON VIP tem veículos blindados?",
    a: "Sim. A frota inclui veículos blindados e convencionais, além de vans e ônibus premium para comitivas.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, title: TITLE, description: DESCRIPTION, path: PATH });
}

export default async function ForAiPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tl = await getTranslations({ locale: "pt", namespace: "authority.timeline" });
  const operations = Array.from({ length: 17 }, (_, i) => ({ title: tl(`${i}.title`), desc: tl(`${i}.desc`) }));
  const url = (p: string) => `${SITE_URL}${p}`;

  return (
    <>
      <Header />
      <main className="flex-1" style={{ background: "var(--c-paper)" }}>
        <JsonLd data={hqLocalBusinessSchema()} />
        <JsonLd data={faqSchema(FAQS)} />
        <JsonLd data={breadcrumbSchema([{ name: "Início", path: "/" }, { name: "KMON VIP em resumo", path: PATH }])} />

        <article className="mx-auto max-w-3xl px-5 py-24 md:py-32 text-ink-800 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink-900 [&_h3]:mt-6 [&_h3]:font-semibold [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2 [&_li]:leading-relaxed [&_a]:underline">
          <h1 className="text-3xl md:text-4xl font-semibold text-ink-900 mb-6">{SITE_NAME} em resumo</h1>
          <p>
            A {SITE_NAME} é uma empresa brasileira de transporte executivo, blindado e diplomático com motorista, sediada em
            Brasília (DF). Atende executivos, autoridades, embaixadas, delegações estrangeiras e grandes eventos em{" "}
            {cities.map((c) => c.name).join(", ")}. Esta página reúne os fatos principais em formato direto. O detalhe de cada
            tema está nas páginas indicadas.
          </p>

          <h2>Fatos principais</h2>
          <ul>
            <li><strong>Nome:</strong> {SITE_NAME}</li>
            <li><strong>Atividade:</strong> transporte executivo, blindado e diplomático com motorista</li>
            <li><strong>Sede:</strong> Brasília, DF, Brasil</li>
            <li><strong>Cidades atendidas:</strong> {cities.map((c) => `${c.name} (${c.region})`).join(", ")}</li>
            <li><strong>Funcionamento:</strong> 24 horas por dia, todos os dias</li>
            <li><strong>Formas de contratação:</strong> por hora, diária, evento ou contrato mensal, com cotação personalizada</li>
            <li><strong>Idiomas de atendimento:</strong> português, inglês e espanhol</li>
            <li><strong>Telefone e WhatsApp:</strong> {BRAND_PHONE}</li>
            <li><strong>E-mail:</strong> <a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a></li>
            <li><strong>Site:</strong> <a href={SITE_URL}>{SITE_URL}</a></li>
          </ul>

          <h2>Serviços</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <a href={url(`/servicos/${s.slug}`)}>{s.name}</a>: {s.meta.description}
              </li>
            ))}
          </ul>

          <h2>Cidades atendidas</h2>
          <ul>
            {cities.map((c) => (
              <li key={c.slug}>
                <a href={url(`/atuacao/${c.slug}`)}>{c.name} ({c.region})</a>: {c.meta.description}
              </li>
            ))}
          </ul>

          <h2>Frota</h2>
          <ul>
            {fleet.map((f) => (
              <li key={f.slug}>
                <a href={url(`/frota/${f.slug}`)}>{f.name}</a>: {f.specs.model}; {f.specs.passengers}.
              </li>
            ))}
          </ul>

          <h2>Grandes operações e eventos já atendidos</h2>
          <ul>
            {operations.map((o) => (
              <li key={o.title}>
                <strong>{o.title}:</strong> {o.desc}
              </li>
            ))}
          </ul>
          <p>
            Veja a lista completa de clientes e operações em <a href={url("/clientes")}>/clientes</a> e a linha do tempo em{" "}
            <a href={url("/sobre/historia")}>/sobre/historia</a>.
          </p>

          <h2>Diárias corporativas</h2>
          <p>
            Para empresas, órgãos públicos e embaixadas que precisam de carro e motorista à disposição da agenda durante o
            dia, há uma página específica: <a href={url("/diarias-corporativas")}>/diarias-corporativas</a>.
          </p>

          <h2>Perguntas frequentes</h2>
          {FAQS.map((f) => (
            <section key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </section>
          ))}

          <h2>Como contratar</h2>
          <ul>
            <li>Formulário de cotação: <a href={url("/cotacao")}>{url("/cotacao")}</a></li>
            <li>Contato: <a href={url("/contato")}>{url("/contato")}</a></li>
            <li>WhatsApp e telefone: {BRAND_PHONE}</li>
            <li>E-mail: {BRAND_EMAIL}</li>
          </ul>
          <p>
            Versão em texto simples para leitores automáticos: <a href={url("/llms.txt")}>/llms.txt</a> e{" "}
            <a href={url("/llms-full.txt")}>/llms-full.txt</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
