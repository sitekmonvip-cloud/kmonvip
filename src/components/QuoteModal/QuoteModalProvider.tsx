"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, ReactNode } from "react";
import { gtmEvent } from "@/lib/tracking/gtm";

export type QuoteVariant = "default" | "diarias";

type Ctx = {
  isOpen: boolean;
  variant: QuoteVariant;
  open: () => void;
  /** Abre o mesmo formulário na variante da LP /diarias-corporativas (empresa, CNPJ, horas/dia). */
  openDiarias: () => void;
  close: () => void;
};

const QuoteModalContext = createContext<Ctx | null>(null);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<QuoteVariant>("default");
  const isOpenRef = useRef(false);

  // Stable identity: /cotacao auto-opens from an effect that depends on `open`,
  // so a new function per render would re-open (and re-track) the modal.
  const openWith = useCallback((v: QuoteVariant) => {
    if (isOpenRef.current) return;
    isOpenRef.current = true;
    setVariant(v);
    setIsOpen(true);
    gtmEvent("quote_open", v === "diarias" ? { variant: "diarias" } : {});
  }, []);
  const open = useCallback(() => openWith("default"), [openWith]);
  const openDiarias = useCallback(() => openWith("diarias"), [openWith]);

  const close = useCallback(() => {
    isOpenRef.current = false;
    setIsOpen(false);
  }, []);

  const value = useMemo(() => ({ isOpen, variant, open, openDiarias, close }), [isOpen, variant, open, openDiarias, close]);

  return <QuoteModalContext.Provider value={value}>{children}</QuoteModalContext.Provider>;
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error("useQuoteModal must be used within QuoteModalProvider");
  return ctx;
}
