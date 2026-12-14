"use client";

import type { ReactNode } from "react";
import { useQuoteModal } from "@/components/QuoteModal/QuoteModalProvider";

// Abre o formulário de cotação do site (QuoteModal) na variante da LP de diárias.
export default function ProposalButton({ className, children }: { className?: string; children: ReactNode }) {
  const { openDiarias } = useQuoteModal();
  return (
    <button type="button" onClick={openDiarias} className={className}>
      {children}
    </button>
  );
}
