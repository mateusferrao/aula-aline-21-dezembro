"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { AULA } from "@/lib/evento";
import { whatsappLink } from "@/lib/site";

const MARGEM = 20;
const GAP = 14;

// Sobe acima do que estiver fixo no rodapé ([data-fixed-bottom-bar="true"]: barra de preço, aviso de cookies).
function calcularBottom() {
  let maior = 0;
  document.querySelectorAll<HTMLElement>('[data-fixed-bottom-bar="true"]').forEach((el) => {
    if (getComputedStyle(el).display === "none") return;
    const intrusao = window.innerHeight - el.getBoundingClientRect().top;
    if (intrusao > maior) maior = intrusao;
  });
  return maior > 0 ? maior + GAP : MARGEM;
}

// O clique é rastreado pelo listener delegado (wa.me → Contact + whatsapp_clique).
export function WhatsAppFloatingButton() {
  const [bottom, setBottom] = useState(MARGEM);

  useEffect(() => {
    const recalc = () => setBottom(calcularBottom());
    recalc();
    const mo = new MutationObserver(recalc);
    mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["data-fixed-bottom-bar", "class"] });
    window.addEventListener("scroll", recalc, { passive: true });
    window.addEventListener("resize", recalc);
    window.addEventListener("consent-dismissed", recalc);
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", recalc);
      window.removeEventListener("resize", recalc);
      window.removeEventListener("consent-dismissed", recalc);
    };
  }, []);

  return (
    <a
      href={whatsappLink(`Oi! Fiquei com uma dúvida sobre a aula ${AULA.nome} (21/12).`)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp_flutuante"
      aria-label="Falar com o time no WhatsApp"
      style={{ bottom }}
      className="fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-[bottom] duration-200 sm:right-6"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
