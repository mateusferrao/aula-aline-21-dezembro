"use client";

import { useEffect, useState } from "react";
import { AULA, agora } from "@/lib/evento";
import { useFase } from "@/lib/useFase";

type Restante = { dias: number; horas: number; min: number; seg: number };

function restante(alvoIso: string): Restante {
  const s = Math.max(0, Math.floor((Date.parse(alvoIso) - agora()) / 1000));
  return { dias: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), min: Math.floor((s % 3600) / 60), seg: s % 60 };
}
const dois = (n: number) => String(n).padStart(2, "0");

// Contagem real até o fim das inscrições (21/12, 19h30). Na fase "pre", conta até a abertura das vendas.
// data-contador / data-alvo / data-fase: lidos pelo rastreamento (lp_contador_visto).
export function Countdown({ variante = "blocos", tom = "escuro" }: { variante?: "blocos" | "linha"; tom?: "escuro" | "creme" }) {
  const fase = useFase();
  const alvo = fase === "pre" ? AULA.abreVendasIso : AULA.fechaInscricoesIso;
  const [r, setR] = useState<Restante | null>(null);

  useEffect(() => {
    const tick = () => setR(restante(alvo));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [alvo]);

  if (fase === "encerrado") return null;
  // data-contador só depois de saber a fase: o rastreamento lê data-fase quando o contador aparece.
  const attrs = fase ? { "data-contador": "", "data-alvo": alvo, "data-fase": fase } : {};

  if (variante === "linha") {
    const txt = !r ? "--" : r.dias ? `${r.dias}d ${dois(r.horas)}h ${dois(r.min)}m` : `${dois(r.horas)}h ${dois(r.min)}m ${dois(r.seg)}s`;
    return (
      <span {...attrs} className="tabular-nums" suppressHydrationWarning>
        {txt}
      </span>
    );
  }

  const unidades: [keyof Restante, string][] = [["dias", "dias"], ["horas", "horas"], ["min", "min"], ["seg", "seg"]];
  const creme = tom === "creme";
  return (
    <div {...attrs} className="flex flex-col gap-2.5">
      <span className={`text-[12px] font-semibold tracking-[0.18em] uppercase ${creme ? "text-wine" : "text-wine-ink"}`}>
        {fase === "pre" ? "As inscrições abrem em" : "As inscrições fecham em"}
      </span>
      <div className="flex gap-2" aria-label="Contagem regressiva">
        {unidades.map(([k, label]) => (
          <div
            key={k}
            className={`min-w-[64px] rounded-[4px] border px-1 py-2.5 text-center ${creme ? "border-ink-line bg-cream-2" : "border-line-soft bg-bg-3"}`}
          >
            <div className={`font-serif text-[1.7rem] leading-none tabular-nums ${creme ? "text-ink" : "text-fg"}`}>
              {r ? dois(r[k]) : "--"}
            </div>
            <div className={`mt-1.5 text-[10px] tracking-[0.14em] uppercase ${creme ? "text-ink-soft" : "text-fg-faint"}`}>{label}</div>
          </div>
        ))}
      </div>
      <p className={`text-[13px] ${creme ? "text-ink-soft" : "text-fg-faint"}`}>
        {fase === "pre" ? "Vendas a partir de 11/12." : "Às 19h30 do dia 21/12 o link de inscrição sai do ar. A aula começa às 20h."}
      </p>
    </div>
  );
}
