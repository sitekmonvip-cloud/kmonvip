import Image from "next/image";
import { getTranslations } from "next-intl/server";
import ProposalButton from "./ProposalButton";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const LINKS = [
  ["contract", "#formas"],
  ["fleet", "#frota"],
  ["how", "#como"],
  ["faq", "#perguntas"],
] as const;

// Cabeçalho enxuto de página de anúncio: sem links para o resto do site, só âncoras e o CTA.
export default async function LpHeader() {
  const t = await getTranslations("diarias.nav");
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
      <nav
        aria-label={t("aria")}
        className="mx-auto flex max-w-7xl items-center gap-6 rounded-2xl bg-[#E4E4E2]/95 py-2.5 pl-5 pr-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur"
      >
        <a href="#topo" aria-label={t("home")} className="shrink-0">
          <Image src="/images/logos/logo SVG KMON preta.svg" alt="KMON VIP" width={90} height={30} priority className="h-7 w-auto" />
        </a>
        <ul className="mx-auto hidden gap-8 md:flex">
          {LINKS.map(([key, href]) => (
            <li key={href}>
              <a href={href} className="text-sm text-[#222] transition-colors hover:text-black">{t(key)}</a>
            </li>
          ))}
        </ul>
        {/* Desktop: seletor no cabeçalho (como na home). No celular o botão flutuante de idioma assume. */}
        <div className="hidden md:block">
          <LanguageSwitcher />
        </div>
        <ProposalButton
          className="ml-auto inline-flex min-h-11 items-center rounded-full bg-[#111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2a2a2a] md:ml-0"
        >
          {t("cta")}
        </ProposalButton>
      </nav>
    </header>
  );
}
