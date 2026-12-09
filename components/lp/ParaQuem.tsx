import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";

// "É para você / não é para você" (padrão Facial Academy e NEXTEC), com a regra dos 2 itens.
const SIM = [
  "Você injeta na face e sabe que o risco existe, mesmo que ninguém fale dele.",
  "Já sentiu o estômago gelar com uma mensagem de paciente depois do procedimento.",
  "Fez curso de intercorrências, mas nunca viu um caso grave do começo ao fim.",
  "Hoje não saberia dizer o que fazer com uma paciente que chega dias depois.",
  "Pode receber paciente de outra profissional e não quer travar na hora.",
  "Prefere estudar uma intercorrência antes de ter uma na sua frente.",
];
const NAO = [
  "Você procura uma técnica nova de preenchimento. Esta aula é sobre o que fazer quando algo dá errado.",
  "Você quer fotos de impacto. Os registros são apresentados com cuidado, para estudo.",
  "Você não trabalha com estética.",
];

export function ParaQuem() {
  return (
    <Secao id="para-quem" tom="escuro-2">
      <Titulo eyebrow="Para quem é" center destaque="esta aula é para você.">
        Se pelo menos 2 destes itens descrevem a sua rotina,
      </Titulo>
      <div className="mt-12 grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <Reveal className="rounded-[6px] border border-line bg-bg-3 p-6 sm:p-8">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">É para você se</p>
          <ul className="mt-5 flex flex-col gap-3.5">
            {SIM.map((s) => (
              <li key={s} className="flex gap-3 text-[15.5px] leading-[1.5] text-fg">
                <span aria-hidden="true" className="mt-0.5 text-wine-ink">✓</span>
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="rounded-[6px] border border-line-soft p-6 sm:p-8">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-fg-faint uppercase">Não é para você se</p>
          <ul className="mt-5 flex flex-col gap-3.5">
            {NAO.map((s) => (
              <li key={s} className="flex gap-3 text-[15px] leading-[1.5]">
                <span aria-hidden="true" className="mt-0.5 text-fg-faint">×</span>
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Secao>
  );
}
