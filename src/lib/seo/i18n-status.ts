import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

// Locales whose translations were verified by rendered-HTML inspection (ja/zh are translated but await human review).
const VERIFIED_LOCALES: readonly Locale[] = ["pt", "en", "es", "de", "fr"];
const MENU_PAGE_PATHS = ["/sobre", "/sobre/historia", "/clientes", "/contato", "/cotacao", "/servicos", "/frota", "/atuacao"];
const SERVICE_PAGE_PATHS = [
  "/servicos/transporte-executivo",
  "/servicos/transporte-blindado",
  "/servicos/transporte-diplomatico",
  "/servicos/eventos-e-congressos",
  "/servicos/transfers-executivos",
  "/servicos/vans-e-onibus",
  "/servicos/transporte-executivo/brasilia",
  "/servicos/transporte-executivo/sao-paulo",
  "/servicos/transporte-executivo/rio-de-janeiro",
  "/servicos/transporte-blindado/brasilia",
  "/servicos/transporte-blindado/sao-paulo",
  "/servicos/transporte-blindado/rio-de-janeiro",
  "/servicos/transporte-diplomatico/brasilia",
  "/servicos/eventos-e-congressos/brasilia",
];
const EVENT_PARTNER_PAGE_PATHS = ["/eventos/gp-sao-paulo", "/parcerias/pousada-inacia"];
const FLEET_PAGE_PATHS = [
  "/frota/sedan-executivo",
  "/frota/sedan-blindado",
  "/frota/suv-blindado",
  "/frota/minivan-executiva",
  "/frota/van-executiva",
  "/frota/onibus-premium",
];
const CITY_PAGE_PATHS = [
  "/atuacao/brasilia",
  "/atuacao/sao-paulo",
  "/atuacao/rio-de-janeiro",
  "/atuacao/belo-horizonte",
  "/atuacao/manaus",
  "/atuacao/belem",
];

// Single source of truth for which locales have real, reviewed translated
// content per path. Absence of a path here means only the default locale
// (pt) is indexable — every other locale variant of that path renders
// identical Portuguese content today and must stay noindex until translated.
//
// Do not add a path here just because translation *keys* exist — confirm
// the rendered content is actually localized (see plan's quality-gate
// checklist) before marking a path as indexable in additional locales.
export const INDEXABLE_LOCALES_BY_PATH: Record<string, readonly Locale[]> = {
  "/diplomatic-transport-brazil": routing.locales,
  // Home: pt/en/es/de/fr verified by rendered-HTML inspection (real H1,
  // title, description — no PT residue; StatsBar was translated too but is
  // dead code, never mounted in page.tsx, so it wasn't part of what needed
  // verifying). ja/zh intentionally excluded: translations were written but
  // not yet human-reviewed for quality — see plan's quality-gate rule. Add
  // them here only after that review, not just because the JSON keys exist.
  "": ["pt", "en", "es", "de", "fr"],
  // Menu pages (Sobre, História, Clientes, Contato, Cotação, Soluções, Frota, Atuação): same rule as the
  // home. pt/en/es/de/fr verified by rendered-HTML inspection (every page in every locale returns 200
  // with no Portuguese left in the visible text). ja/zh are translated but stay noindex until a human
  // reviews them.
  ...Object.fromEntries(MENU_PAGE_PATHS.map((path) => [path, VERIFIED_LOCALES])),
  // Service pages (6 services + 8 service-in-city pages): same rule. Verified in pt/en/es/de/fr
  // (all 98 page/locale combinations return 200 with no Portuguese left in the visible text);
  // ja/zh stay noindex until a human reviews them.
  ...Object.fromEntries(SERVICE_PAGE_PATHS.map((path) => [path, VERIFIED_LOCALES])),
  // Fleet pages (6) and city pages (6): same rule. Verified in pt/en/es/de/fr (all 84 page/locale
  // combinations return 200 with no Portuguese left in the visible text, meta description included);
  // ja/zh stay noindex until a human reviews them.
  ...Object.fromEntries([...FLEET_PAGE_PATHS, ...CITY_PAGE_PATHS].map((path) => [path, VERIFIED_LOCALES])),
  // Event page (GP São Paulo, with the quote form) and partner page (Pousada Inácia): same rule.
  // Verified in pt/en/es/de/fr (all 14 page/locale combinations return 200 with no Portuguese left
  // in the visible text, alts, meta description or WhatsApp prefill; the form's option values sent
  // to the backend stay Portuguese on purpose). ja/zh stay noindex until a human reviews them.
  ...Object.fromEntries(EVENT_PARTNER_PAGE_PATHS.map((path) => [path, VERIFIED_LOCALES])),
};

export function getIndexableLocales(path: string): readonly Locale[] {
  return INDEXABLE_LOCALES_BY_PATH[path] ?? [routing.defaultLocale];
}
