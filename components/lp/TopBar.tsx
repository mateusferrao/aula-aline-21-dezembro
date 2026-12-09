"use client";

import { Countdown } from "@/components/ui/Countdown";
import { useFase } from "@/lib/useFase";

// Barra do topo (padrão ArcoHOF/NEXTEC): data, preço e prazo real de inscrição.
export function TopBar() {
  const fase = useFase();
  return (
    <div className="border-b border-line bg-wine px-4 py-2 text-center text-[12.5px] leading-snug text-on-wine sm:text-[13px]">
      <span className="font-semibold tracking-[0.06em] uppercase">Aula fechada para profissionais da estética</span>
      <span className="mx-2 opacity-60">·</span>
      <span>21/12 às 20h · R$ 67</span>
      {fase !== "encerrado" && (
        <>
          <span className="mx-2 opacity-60">·</span>
          <span>
            {fase === "pre" ? "vendas abrem em " : "inscrições fecham em "}
            <strong className="font-semibold">
              <Countdown variante="linha" />
            </strong>
          </span>
        </>
      )}
      {fase === "encerrado" && (
        <>
          <span className="mx-2 opacity-60">·</span>
          <span>inscrições encerradas</span>
        </>
      )}
    </div>
  );
}
