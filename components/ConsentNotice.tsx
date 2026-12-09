"use client";

import { useSyncExternalStore } from "react";
import { withBasePath } from "@/lib/basePath";

const KEY = "al_aviso_cookies";

// Aviso de cookies (LGPD). Cita as ferramentas de medição usadas na página.
const ouvintes = new Set<() => void>();
function lerDispensado() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function ConsentNotice() {
  // No HTML estático o aviso não aparece (snapshot do servidor = dispensado); no navegador, lê o localStorage.
  const dispensado = useSyncExternalStore(
    (cb) => {
      ouvintes.add(cb);
      return () => ouvintes.delete(cb);
    },
    lerDispensado,
    () => true,
  );

  if (dispensado) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* aba anônima */
    }
    ouvintes.forEach((cb) => cb());
    window.dispatchEvent(new Event("consent-dismissed"));
  };

  return (
    <div data-fixed-bottom-bar="true" className="fixed inset-x-0 bottom-0 z-50">
      <div className="mx-auto max-w-[1060px] px-3 pb-3">
        <div className="flex flex-col gap-3 rounded-[6px] border border-line bg-bg/95 px-4 py-3 shadow-[0_6px_24px_rgba(0,0,0,0.4)] backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] leading-[1.5] text-fg-soft">
            Usamos cookies (Meta, PostHog e Microsoft Clarity) para medir e melhorar a página. Ao continuar, você concorda.{" "}
            <a href={withBasePath("/politica-de-privacidade/")} className="underline underline-offset-2 hover:text-wine-ink">
              Política de Privacidade
            </a>
            .
          </p>
          <button
            onClick={dismiss}
            className="shrink-0 cursor-pointer rounded-[3px] bg-wine px-5 py-2 text-[13px] font-semibold text-on-wine hover:bg-wine-hover"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
