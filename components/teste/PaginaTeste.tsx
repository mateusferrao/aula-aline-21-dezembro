"use client";

import { useCallback, useState } from "react";
import { Teste } from "@/components/teste/Teste";
import { Historia } from "@/components/lp/Historia";
import { SecaoEspecialistas } from "@/components/lp/Especialistas";
import { Oferta } from "@/components/lp/Oferta";
import { Faq } from "@/components/lp/Faq";
import { StickyBar } from "@/components/lp/StickyBar";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { PERFIS, type PerfilId } from "@/lib/teste";

// Depois do resultado entra a LP compacta (história, especialistas, oferta, FAQ) e a barra fixa.
export function PaginaTeste() {
  const [perfil, setPerfil] = useState<PerfilId | null>(null);
  const onResultado = useCallback((p: PerfilId | null) => setPerfil(p), []);

  return (
    <>
      <main className="bg-bg">
        <Teste onResultado={onResultado} />
        {perfil && (
          <>
            <Container narrow className="pb-4">
              <Reveal className="rounded-[6px] border border-wine-ink/40 bg-bg-2 p-6">
                <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">Aula ao vivo · 21/12 às 20h · R$ 67</p>
                <p className="mt-3 font-serif text-[1.5rem] leading-snug text-fg">{PERFIS[perfil].ofertaTitulo}</p>
                <a href="#oferta" data-cta="teste_resultado" className="mt-4 inline-block font-semibold text-wine-ink underline underline-offset-4">
                  Ver como participar
                </a>
              </Reveal>
            </Container>
            <Historia />
            <SecaoEspecialistas />
            <Oferta id="oferta" />
            <Faq />
          </>
        )}
      </main>
      <StickyBar apos="[data-secao='teste_resultado']" ativo={!!perfil} />
    </>
  );
}
