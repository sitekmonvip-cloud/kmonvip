"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { getAttribution } from "@/lib/tracking/attribution";
import { gtmEvent } from "@/lib/tracking/gtm";
import WhatsAppCTA from "@/components/page/WhatsAppCTA";
import {
  CITIES,
  CONTRACT_TYPES,
  HOURS_OPTIONS,
  LP_PATH,
  MIN_HOURS,
  PASSENGER_OPTIONS,
  VEHICLE_OPTIONS,
} from "./config";

type Fields = {
  contractType: string;
  city: string;
  startDate: string;
  endDate: string;
  hoursPerDay: string;
  passengers: string;
  vehicle: string;
  bilingual: boolean;
  agenda: string;
  company: string;
  taxId: string;
  noCnpj: boolean;
  fullName: string;
  position: string;
  email: string;
  phone: string;
  website: string; // honeypot
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  contractType: CONTRACT_TYPES[0].value,
  city: "",
  startDate: "",
  endDate: "",
  hoursPerDay: "",
  passengers: "",
  vehicle: VEHICLE_OPTIONS[2],
  bilingual: false,
  agenda: "",
  company: "",
  taxId: "",
  noCnpj: false,
  fullName: "",
  position: "",
  email: "",
  phone: "",
  website: "",
};

const WA_MESSAGE =
  "Olá! Vim pela página de diárias corporativas da KMON VIP e quero uma proposta de carro com motorista para a minha empresa.";

const digits = (s: string) => s.replace(/\D/g, "");

function formatCnpj(raw: string) {
  const d = digits(raw).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function isValidCnpj(raw: string) {
  const d = digits(raw);
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false;
  const check = (len: number) => {
    let sum = 0;
    let weight = len - 7;
    for (let i = 0; i < len; i++) {
      sum += Number(d[i]) * weight--;
      if (weight < 2) weight = 9;
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return check(12) === Number(d[12]) && check(13) === Number(d[13]);
}

function todayLocal() {
  const n = new Date();
  const p = (v: number) => String(v).padStart(2, "0");
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
}

const br = (iso: string) => (iso ? iso.split("-").reverse().join("/") : "—");

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function buildMessage(f: Fields): [string, string] {
  const rows: [string, string][] = [
    ["Tipo de contratação", f.contractType],
    ["Empresa", f.company.trim()],
    [f.noCnpj ? "Documento da instituição" : "CNPJ", f.taxId.trim()],
    ["Nome", f.fullName.trim()],
    ["Cargo", f.position.trim()],
    ["E-mail", f.email.trim()],
    ["Telefone / WhatsApp", f.phone.trim()],
    ["Cidade", f.city.trim()],
    ["Início", br(f.startDate)],
    ["Término", br(f.endDate)],
    ["Horas por dia", f.hoursPerDay],
    ["Passageiros", f.passengers],
    ["Veículo", f.vehicle],
    ["Motorista bilíngue", f.bilingual ? "Sim" : "Não"],
    ["Agenda", f.agenda.trim()],
  ];
  const text = `Cotação — Diárias corporativas (página de anúncios)\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#1c1b19">
<h2 style="font-size:18px;margin:0 0 16px">Cotação — Diárias corporativas</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#6b6b66;vertical-align:top">${escapeHtml(k)}</td><td><strong>${escapeHtml(v).replace(/\n/g, "<br>")}</strong></td></tr>`)
    .join("")}</table>
<p style="color:#b0aea5;font-size:12px;margin-top:20px">Lead recebido pela página ${LP_PATH}</p></div>`;
  return [html, text];
}

const inputCls =
  "w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-[15px] text-[#F3F1EC] placeholder:text-[#7d786f] outline-none transition-colors focus:border-[#BFB08A] focus:bg-white/[0.06]";
const labelCls = "block text-[11px] font-medium uppercase tracking-[0.14em] text-[#A7A29A] mb-2";
const borderOf = (err?: string) => (err ? "border-[#E0786B]/70" : "border-white/10");

function Field({ id, label, error, hint, children, className = "" }: { id: string; label: React.ReactNode; error?: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelCls}>{label}</label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-[#7d786f]">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-[#E0786B]">{error}</p>}
    </div>
  );
}

export default function DiariasQuoteForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    rootRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [step, status]);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function onStartDate(v: string) {
    setF((prev) => ({ ...prev, startDate: v, endDate: !prev.endDate || prev.endDate < v ? v : prev.endDate }));
    setErrors((e) => ({ ...e, startDate: undefined, endDate: undefined }));
  }

  function validate(s: 1 | 2): Errors {
    const e: Errors = {};
    if (s === 1) {
      if (f.city.trim().length < 2) e.city = "Informe a cidade do atendimento.";
      if (!f.startDate) e.startDate = "Informe a data de início.";
      else if (f.startDate < todayLocal()) e.startDate = "A data de início já passou.";
      if (!f.endDate) e.endDate = "Informe a data de término.";
      else if (f.startDate && f.endDate < f.startDate) e.endDate = "O término não pode ser antes do início.";
      if (!f.hoursPerDay) e.hoursPerDay = `Informe as horas por dia (mínimo ${MIN_HOURS}).`;
      if (!f.passengers) e.passengers = "Informe o número de passageiros.";
      if (f.agenda.trim().length < 10) e.agenda = "Descreva a agenda em poucas linhas (locais, horários, passageiros).";
    } else {
      if (f.company.trim().length < 2) e.company = "Informe o nome da empresa.";
      if (f.noCnpj) {
        if (f.taxId.trim().length < 3) e.taxId = "Informe a instituição ou o documento.";
      } else if (!isValidCnpj(f.taxId)) {
        e.taxId = "Informe um CNPJ válido.";
      }
      if (f.fullName.trim().length < 2) e.fullName = "Informe seu nome.";
      if (f.position.trim().length < 2) e.position = "Informe seu cargo.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Informe um e-mail válido.";
      if (digits(f.phone).length < 10) e.phone = "Informe um telefone com DDD.";
    }
    return e;
  }

  function focusFirst(e: Errors, ids: Record<string, string>) {
    const key = Object.keys(e)[0];
    if (key) document.getElementById(ids[key])?.focus();
  }

  const IDS: Record<string, string> = {
    city: "dc-city", startDate: "dc-start", endDate: "dc-end", hoursPerDay: "dc-hours", passengers: "dc-pax", agenda: "dc-agenda",
    company: "dc-company", taxId: "dc-taxid", fullName: "dc-name", position: "dc-position", email: "dc-email", phone: "dc-phone",
  };

  function next() {
    const e = validate(1);
    setErrors(e);
    if (Object.keys(e).length) return focusFirst(e, IDS);
    setStep(2);
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step === 1) return next();

    const e = validate(2);
    setErrors(e);
    if (Object.keys(e).length) return focusFirst(e, IDS);

    if (f.website) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    const [html, text] = buildMessage(f);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          html,
          text,
          fullName: f.fullName.trim(),
          email: f.email.trim(),
          phone: f.phone.trim(),
          countryCode: "55",
          company: f.company.trim(),
          position: f.position.trim(),
          purpose: "diarias-corporativas",
          serviceType: f.contractType,
          city: f.city.trim(),
          vehicleProtection: f.vehicle,
          ...getAttribution(),
          landingPage: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      gtmEvent("quote_submitted", {
        purpose: "diarias-corporativas",
        service_type: f.contractType,
        city: f.city.trim(),
        hours_per_day: f.hoursPerDay,
        passengers: f.passengers,
        vehicle: f.vehicle,
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={rootRef} className="rounded-2xl border border-white/10 bg-[#141416]/90 p-8 backdrop-blur md:p-10" role="status">
        <span className="mb-4 block h-px w-12 bg-[#BFB08A]" />
        <h3 className="text-2xl font-medium tracking-tight text-[#F3F1EC]">Pedido recebido</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#A7A29A]">
          Nossa equipe vai analisar a agenda e retornar com a proposta pelo e-mail ou telefone informados. Se preferir adiantar, fale agora com um consultor.
        </p>
        <WhatsAppCTA
          message={WA_MESSAGE}
          buttonId="diarias-form-success-whatsapp"
          buttonLocation="diarias-form-success"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#BFB08A] px-6 py-3 text-sm font-medium text-[#0B0B0C] transition-transform hover:-translate-y-0.5"
        >
          Falar no WhatsApp
        </WhatsAppCTA>
      </div>
    );
  }

  const err = (k: keyof Fields) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${IDS[k]}-err` : undefined });

  return (
    <div ref={rootRef}>
      <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-white/10 bg-[#121214]/90 p-5 backdrop-blur-md sm:p-7">
        <div className="mb-6">
          <div className="mb-3 flex gap-2" aria-hidden="true">
            {[1, 2].map((s) => (
              <span key={s} className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? "bg-[#BFB08A]" : "bg-white/10"}`} />
            ))}
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A7A29A]">Passo {step} de 2 · {step === 1 ? "A operação" : "Empresa e contato"}</p>
          <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#F3F1EC]">{step === 1 ? "Solicite uma proposta" : "Para quem é a proposta"}</h2>
          <p className="mt-1.5 text-sm text-[#A7A29A]">
            {step === 1 ? `Envie a agenda e devolvemos uma proposta montada para ela. Atendemos empresas, a partir de ${MIN_HOURS} horas.` : "Atendemos somente empresas e instituições, com faturamento e nota fiscal."}
          </p>
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Site<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></label>
        </div>

        {step === 1 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="sm:col-span-2">
              <legend className={labelCls}>Tipo de contratação</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {CONTRACT_TYPES.map((c) => {
                  const on = f.contractType === c.value;
                  return (
                    <label key={c.value} className={`relative cursor-pointer rounded-xl border px-4 py-3 transition-colors focus-within:ring-2 focus-within:ring-[#BFB08A] ${on ? "border-[#BFB08A] bg-[#BFB08A] text-[#0B0B0C]" : "border-white/15 text-[#E6E2D8] hover:border-white/35"}`}>
                      <input type="radio" name="contractType" value={c.value} checked={on} onChange={() => set("contractType", c.value)} className="sr-only" />
                      <span className="block text-sm font-medium">{c.value}</span>
                      <span className={`block text-xs ${on ? "text-[#0B0B0C]/70" : "text-[#8d8a84]"}`}>{c.hint}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <Field id="dc-city" label="Cidade" error={errors.city}>
              <input id="dc-city" list="dc-cities" className={`${inputCls} ${borderOf(errors.city)}`} value={f.city} onChange={(e) => set("city", e.target.value)} placeholder="São Paulo" autoComplete="off" {...err("city")} />
              <datalist id="dc-cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
            </Field>
            <Field id="dc-pax" label="Passageiros" error={errors.passengers}>
              <select id="dc-pax" className={`${inputCls} ${borderOf(errors.passengers)}`} value={f.passengers} onChange={(e) => set("passengers", e.target.value)} {...err("passengers")}>
                <option value="" className="bg-[#141416]">Selecione</option>
                {PASSENGER_OPTIONS.map((p) => <option key={p} value={p} className="bg-[#141416]">{p}</option>)}
              </select>
            </Field>

            <Field id="dc-start" label="Início" error={errors.startDate}>
              <input id="dc-start" type="date" className={`${inputCls} ${borderOf(errors.startDate)}`} value={f.startDate} onChange={(e) => onStartDate(e.target.value)} {...err("startDate")} />
            </Field>
            <Field id="dc-end" label="Término" error={errors.endDate}>
              <input id="dc-end" type="date" min={f.startDate || undefined} className={`${inputCls} ${borderOf(errors.endDate)}`} value={f.endDate} onChange={(e) => set("endDate", e.target.value)} {...err("endDate")} />
            </Field>

            <Field id="dc-hours" label="Horas por dia" error={errors.hoursPerDay} hint={`Mínimo de ${MIN_HOURS} horas por diária.`}>
              <select id="dc-hours" className={`${inputCls} ${borderOf(errors.hoursPerDay)}`} value={f.hoursPerDay} onChange={(e) => set("hoursPerDay", e.target.value)} {...err("hoursPerDay")}>
                <option value="" className="bg-[#141416]">Selecione</option>
                {HOURS_OPTIONS.map((h) => <option key={h} value={h} className="bg-[#141416]">{h}</option>)}
              </select>
            </Field>
            <fieldset>
              <legend className={labelCls}>Veículo</legend>
              <div className="flex flex-wrap gap-2">
                {VEHICLE_OPTIONS.map((v) => {
                  const on = f.vehicle === v;
                  return (
                    <label key={v} className={`relative cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors focus-within:ring-2 focus-within:ring-[#BFB08A] ${on ? "border-[#BFB08A] bg-[#BFB08A] text-[#0B0B0C]" : "border-white/15 text-[#D9D5CD] hover:border-white/35"}`}>
                      <input type="radio" name="vehicle" value={v} checked={on} onChange={() => set("vehicle", v)} className="sr-only" />
                      {v}
                    </label>
                  );
                })}
              </div>
              <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm text-[#D9D5CD]">
                <input type="checkbox" checked={f.bilingual} onChange={(e) => set("bilingual", e.target.checked)} className="h-4 w-4 accent-[#BFB08A]" />
                Motorista bilíngue
              </label>
            </fieldset>

            <Field id="dc-agenda" label={<>Agenda <span className="normal-case tracking-normal text-[#7d786f]">(passageiros, locais e horários)</span></>} error={errors.agenda} className="sm:col-span-2">
              <textarea id="dc-agenda" rows={3} className={`${inputCls} ${borderOf(errors.agenda)}`} value={f.agenda} onChange={(e) => set("agenda", e.target.value)} placeholder="Ex.: diretoria de 3 pessoas, reuniões na Faria Lima e visita a Barueri, jantar à noite." {...err("agenda")} />
            </Field>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="dc-company" label="Empresa ou instituição" error={errors.company}>
              <input id="dc-company" className={`${inputCls} ${borderOf(errors.company)}`} value={f.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" {...err("company")} />
            </Field>
            <Field id="dc-taxid" label={f.noCnpj ? "Documento da instituição" : "CNPJ"} error={errors.taxId}>
              <input
                id="dc-taxid"
                inputMode={f.noCnpj ? "text" : "numeric"}
                className={`${inputCls} ${borderOf(errors.taxId)}`}
                value={f.taxId}
                placeholder={f.noCnpj ? "Ex.: embaixada, órgão público" : "00.000.000/0000-00"}
                onChange={(e) => set("taxId", f.noCnpj ? e.target.value : formatCnpj(e.target.value))}
                {...err("taxId")}
              />
              <button
                type="button"
                onClick={() => { setF((p) => ({ ...p, noCnpj: !p.noCnpj, taxId: "" })); setErrors((e) => ({ ...e, taxId: undefined })); }}
                className="mt-1.5 text-xs text-[#BFB08A] underline-offset-2 hover:underline"
              >
                {f.noCnpj ? "Tenho CNPJ" : "Não tenho CNPJ (embaixada ou órgão público)"}
              </button>
            </Field>
            <Field id="dc-name" label="Nome completo" error={errors.fullName}>
              <input id="dc-name" className={`${inputCls} ${borderOf(errors.fullName)}`} value={f.fullName} onChange={(e) => set("fullName", e.target.value)} autoComplete="name" {...err("fullName")} />
            </Field>
            <Field id="dc-position" label="Cargo" error={errors.position}>
              <input id="dc-position" className={`${inputCls} ${borderOf(errors.position)}`} value={f.position} onChange={(e) => set("position", e.target.value)} autoComplete="organization-title" {...err("position")} />
            </Field>
            <Field id="dc-email" label="E-mail corporativo" error={errors.email}>
              <input id="dc-email" type="email" className={`${inputCls} ${borderOf(errors.email)}`} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" {...err("email")} />
            </Field>
            <Field id="dc-phone" label="Telefone / WhatsApp" error={errors.phone}>
              <input id="dc-phone" type="tel" inputMode="tel" className={`${inputCls} ${borderOf(errors.phone)}`} value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(11) 90000-0000" autoComplete="tel" {...err("phone")} />
            </Field>
          </div>
        )}

        {status === "error" && (
          <p role="alert" className="mt-5 rounded-lg border border-[#E0786B]/30 bg-[#E0786B]/10 px-4 py-3 text-sm text-[#F0B4AA]">
            Não conseguimos enviar agora. Tente de novo ou fale direto pelo WhatsApp.
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {step === 2 ? (
            <button type="button" onClick={() => setStep(1)} className="rounded-full border border-white/15 px-6 py-3.5 text-sm text-[#F3F1EC] transition-colors hover:border-white/40">
              Voltar
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#BFB08A] px-7 py-3.5 text-sm font-medium text-[#0B0B0C] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {step === 1 ? "Continuar" : status === "sending" ? "Enviando…" : "Enviar pedido de proposta"}
            {step === 1 && <span aria-hidden="true">&rarr;</span>}
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-[#7d786f]">
          Atendemos somente empresas, com contratação a partir de {MIN_HOURS} horas. Seus dados são usados só para responder a esta proposta.{" "}
          <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-[#A7A29A]">Política de privacidade</Link>
        </p>
      </form>
    </div>
  );
}
