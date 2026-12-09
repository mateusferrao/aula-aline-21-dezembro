"use client";

import { useEffect, useRef, useState } from "react";
import { LeadForm } from "@/components/ui/LeadForm";
import { ABRIR_ESPERA } from "@/components/lp/Cta";
import { track } from "@/lib/aline";

// Lista de espera (fase "pre"): gaveta com nome + WhatsApp, aberta por qualquer Cta antes de 11/12.
export function ListaEspera() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [feito, setFeito] = useState<null | "ok" | "falha">(null);

  useEffect(() => {
    const abrir = (e: Event) => {
      const posicao = (e as CustomEvent).detail?.posicao ?? null;
      track.capture("lp_espera_aberta", { posicao, etapa: "intencao" });
      dialog.current?.showModal();
    };
    window.addEventListener(ABRIR_ESPERA, abrir);
    return () => window.removeEventListener(ABRIR_ESPERA, abrir);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="espera-titulo"
      className="m-auto w-[min(92vw,460px)] rounded-[8px] border border-line bg-bg-2 p-0 text-fg-soft backdrop:bg-black/70"
    >
      <div className="relative p-7">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Fechar"
          className="absolute top-3 right-4 cursor-pointer text-[22px] text-fg-faint hover:text-fg"
        >
          ×
        </button>
        {feito ? (
          <div className="py-4 text-center">
            <h2 id="espera-titulo" className="font-serif text-[1.6rem] text-fg">
              {feito === "ok" ? "Pronto, você está na lista." : "Recebemos seus dados."}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6]">
              {feito === "ok"
                ? "Quando as inscrições abrirem, em 11/12, a equipe da Dra. Aline te chama no WhatsApp com o link."
                : "A conexão oscilou, então vamos reenviar sozinhos assim que der. Se em 11/12 ninguém te chamar, fale com a gente pelo botão do WhatsApp."}
            </p>
          </div>
        ) : (
          <>
            <h2 id="espera-titulo" className="font-serif text-[1.6rem] leading-tight text-fg">
              As inscrições abrem em 11/12.
            </h2>
            <p className="mt-2 mb-6 text-[15px] leading-[1.6]">Deixe seu WhatsApp e a gente te avisa no minuto em que abrir.</p>
            <LeadForm origem="espera" botao="Me avise quando abrir" onConcluido={(r) => setFeito(r.ok ? "ok" : "falha")} />
          </>
        )}
      </div>
    </dialog>
  );
}
