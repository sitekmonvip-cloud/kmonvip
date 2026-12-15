// Regras comerciais da LP /diarias-corporativas, num só lugar. Mudou o mínimo ou uma opção: troque aqui.

/** Horas mínimas por diária. Aparece no hero, no formulário, nos cards e no FAQ. */
export const MIN_HOURS = 6;

export const CONTRACT_TYPES = [
  { value: "Diária com motorista", short: "Diária", hint: `A partir de ${MIN_HOURS} horas` },
  { value: "Evento ou comitiva", short: "Evento", hint: "Vários veículos ou dias" },
  { value: "Contrato mensal", short: "Mensal", hint: "Motorista dedicado" },
] as const;

export const HOURS_OPTIONS = ["6 a 8 horas", "8 a 10 horas", "10 a 12 horas", "Mais de 12 horas"] as const;

export const LP_PATH = "/diarias-corporativas";

/** Tipo de organização pedido no formulário da LP (no lugar do CNPJ, para reduzir atrito). */
export const ORG_TYPES = ["Empresa", "Órgão público", "Embaixada ou organismo internacional"] as const;
