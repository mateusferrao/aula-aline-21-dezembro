"use client";

import { useEffect, useState } from "react";
import { agora, faseEm, type Fase } from "@/lib/evento";

// Fase da página (pre | vendas | encerrado), calculada só no navegador depois de montar.
// Antes de montar devolve null: o HTML estático mostra o estado de vendas e troca sem piscar
// (o CTA reserva a mesma altura). Recalcula a cada 15 s para virar sozinha às 19h30.
export function useFase(): Fase | null {
  const [fase, setFase] = useState<Fase | null>(null);
  useEffect(() => {
    const tick = () => setFase(faseEm(agora()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return fase;
}
