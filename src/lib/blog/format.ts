import type { Locale } from "@/i18n/routing";

// BCP 47 tag used to format dates in each site language. pt stays "pt-BR" (what the blog always used).
const DATE_LOCALES: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  ja: "ja-JP",
  zh: "zh-CN",
};

export function formatPostDate(iso: string | null, locale: Locale): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(DATE_LOCALES[locale] ?? DATE_LOCALES.pt, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

// Posts are written in Portuguese in the CRM. On the other language versions of the blog the page chrome is
// translated but the post text is not, so mark it as Portuguese for screen readers and browser translation.
export function postContentLang(locale: Locale): "pt-BR" | undefined {
  return locale === "pt" ? undefined : "pt-BR";
}
