// Regras comerciais da LP /diarias-corporativas, num só lugar. Mudou o mínimo ou uma opção: troque aqui.

/** Horas mínimas por diária. Aparece no hero, no formulário, nos cards e no FAQ. */
export const MIN_HOURS = 6;

// `value` é o texto canônico em português que vai para o CRM e para o e-mail da equipe; o rótulo exibido
// vem de messages (diarias.modal.contract.<key> / hours.<índice> / org.<key>).
export const CONTRACT_TYPES = [
  { key: "diaria", value: "Diária com motorista" },
  { key: "evento", value: "Evento ou comitiva" },
  { key: "mensal", value: "Contrato mensal" },
] as const;

export const HOURS_OPTIONS = ["6 a 8 horas", "8 a 10 horas", "10 a 12 horas", "Mais de 12 horas"] as const;

export const LP_PATH = "/diarias-corporativas";

/** Tipo de organização pedido no formulário da LP (no lugar do CNPJ, para reduzir atrito). */
export const ORG_TYPES = [
  { key: "company", value: "Empresa" },
  { key: "public", value: "Órgão público" },
  { key: "embassy", value: "Embaixada ou organismo internacional" },
] as const;
