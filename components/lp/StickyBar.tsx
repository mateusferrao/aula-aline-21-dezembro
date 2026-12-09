"use client";

import { useEffect, useState } from "react";
import { Cta } from "@/components/lp/Cta";
import { AULA } from "@/lib/evento";

// Barra fixa embaixo com preço e botão. Aparece depois do hero (ou do resultado do teste,
// via `apos`) e some quando a oferta ou o rodapé estão na tela, para não duplicar o botão.
export function StickyBar({ apos = "#hero", ativo = true }: { apos?: string; ativo?: boolean }) {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    if (!ativo) return;
    const onScroll = () => {
      const ref = document.querySelector(apos);
      const passou = ref ? ref.getBoundingClientRect().bottom < 0 : window.scrollY > 700;
      const ofertas = Array.from(document.querySelectorAll("#oferta, #oferta-2, footer"));
      const ofertaNaTela = ofertas.some((o) => {
        const r = o.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      setMostrar(passou && !ofertaNaTela);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [apos, ativo]);

  return (
    <div
      data-fixed-bottom-bar={mostrar ? "true" : "false"}
      aria-hidden={!mostrar}
      inert={!mostrar}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur-sm transition-all duration-300 ${
        mostrar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-[1060px] items-center justify-between gap-4 px-4 py-2.5 sm:px-8 sm:py-3.5">
        <div className="leading-tight">
          <div className="font-serif text-[1.35rem] text-fg">{AULA.precoLabel}</div>
          <div className="text-[12px] text-fg-faint">21/12 · 20h · ao vivo</div>
        </div>
        <Cta posicao="barra_fixa" preco={false} compacto className="flex-1 sm:flex-none sm:px-10">
          Garantir minha vaga
        </Cta>
      </div>
    </div>
  );
}
