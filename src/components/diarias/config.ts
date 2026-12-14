// Regras comerciais da LP /diarias-corporativas, num só lugar. Mudou o mínimo ou uma opção: troque aqui.

/** Horas mínimas por diária. Aparece no hero, no formulário, nos cards e no FAQ. */
export const MIN_HOURS = 6;

export const CONTRACT_TYPES = [
  { value: "Diária com motorista", short: "Diária", hint: `A partir de ${MIN_HOURS} horas` },
  { value: "Evento ou comitiva", short: "Evento", hint: "Vários veículos ou dias" },
  { value: "Contrato mensal", short: "Mensal", hint: "Motorista dedicado" },
] as const;

export const HOURS_OPTIONS = ["6 a 8 horas", "8 a 10 horas", "10 a 12 horas", "Mais de 12 horas"] as const;

export const PASSENGER_OPTIONS = [
  "1 a 4 passageiros",
  "5 a 7 passageiros",
  "8 a 15 passageiros",
  "16 a 50 passageiros",
  "Mais de 50 (vários veículos)",
] as const;

export const VEHICLE_OPTIONS = ["Executivo", "Blindado", "Indiquem o melhor"] as const;

/** Cidades atendidas, usadas como sugestão no campo de cidade (o campo continua livre). */
export const CITIES = ["Brasília", "São Paulo", "Rio de Janeiro", "Belo Horizonte", "Manaus", "Belém"] as const;

export const LP_PATH = "/diarias-corporativas";
