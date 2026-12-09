"use client";

import { AULA } from "@/lib/evento";
import { SITE, whatsappLink } from "@/lib/site";
import { useFase } from "@/lib/useFase";

export const ABRIR_ESPERA = "abrir-lista-espera";

// Botão principal, igual em toda a página, que muda com a fase:
//  - vendas: link da Ticto (data-checkout → ClickCheckout + lp_checkout). Sem link configurado: "Em breve".
//  - pre: abre a lista de espera (mesmo formulário e webhook do teste).
//  - encerrado: WhatsApp do time (gravação, próxima turma).
// `posicao` vai no data-cta e vira a propriedade `posicao` dos eventos (qual botão converte).
export function Cta({
  posicao,
  children,
  preco = true,
  className = "",
  compacto = false,
}: {
  posicao: string;
  children: React.ReactNode;
  preco?: boolean;
  className?: string;
  compacto?: boolean;
}) {
  const fase = useFase() ?? "vendas";
  const base = `inline-flex items-center justify-center gap-2 rounded-[4px] bg-cta px-6 text-center font-semibold text-on-wine shadow-[0_8px_24px_rgba(184,50,44,0.28)] transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg ${
    compacto ? "min-h-[52px] text-[15px]" : "min-h-[62px] text-[16px] sm:text-[17px]"
  } ${className}`;

  if (fase === "encerrado") {
    return (
      <a
        href={whatsappLink(`Oi! Vi que as inscrições da aula ${AULA.nome} encerraram. Ainda consigo participar ou assistir à gravação?`)}
        target="_blank"
        rel="noopener noreferrer"
        data-cta={posicao}
        className={base}
      >
        Inscrições encerradas · falar com o time
      </a>
    );
  }

  if (fase === "pre") {
    return (
      <button
        type="button"
        data-cta={`${posicao}_espera`}
        onClick={() => window.dispatchEvent(new CustomEvent(ABRIR_ESPERA, { detail: { posicao } }))}
        className={`${base} cursor-pointer`}
      >
        Entrar na lista de espera
      </button>
    );
  }

  if (!SITE.checkoutUrl) {
    return (
      <span aria-disabled="true" className={`${base} cursor-not-allowed opacity-60`}>
        Inscrições em breve
      </span>
    );
  }

  return (
    <a href={SITE.checkoutUrl} data-checkout data-cta={posicao} className={base}>
      <span>{children}</span>
      {preco && <span className="font-normal opacity-90">· {AULA.precoLabel}</span>}
    </a>
  );
}
