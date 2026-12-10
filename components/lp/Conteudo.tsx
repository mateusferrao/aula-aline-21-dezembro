import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";

// Dobra 4: os 6 blocos do rascunho, descritivos (sem conduta clínica na página). [NEED] Aline validar o roteiro.
const BLOCOS = [
  ["Os primeiros sinais", "Como a paciente chegou e quais informações foram decisivas para reconhecer a intercorrência."],
  ["O peso das primeiras 72 horas", "O que muda quando a paciente procura atendimento dias depois do procedimento."],
  ["A reversão da oclusão vascular", "O acompanhamento da circulação e as decisões tomadas ao longo de quase quatro dias."],
  ["A necrose já instalada", "Como a lesão evoluiu e os tratamentos que a equipe fez."],
  ["O papel do ultrassom", "Por que uma especialista precisou vir do Rio de Janeiro para ajudar naquele atendimento."],
  ["O desfecho", "Os registros dos sete dias e como terminou a história da mãe da noiva."],
] as const;

export function Conteudo() {
  return (
    <Secao id="conteudo" tom="creme">
      <div className="max-w-[680px]">
        <Titulo eyebrow="O que vamos estudar juntas" tom="creme" destaque="a parte mais importante desse caso.">
          Se eu te mostrasse só o antes e o depois, você perderia
        </Titulo>
        <Reveal className="mt-8 space-y-4 text-[1.05rem] leading-[1.7]">
          <p>Uma fotografia mostra um resultado. Ela não mostra as decisões que levaram até ele.</p>
          <p className="text-ink">
            Na aula Caso Aberto, você acompanha a evolução dessa paciente, entende o que foi observado em cada etapa e
            o raciocínio por trás de cada decisão da equipe. É isso que eu chamo de Método Sangue-Frio: decidir de
            cabeça fria quando a intercorrência chega tarde.
          </p>
        </Reveal>
      </div>
      <ol className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-3">
        {BLOCOS.map(([t, d], i) => (
          <Reveal as="li" key={t} delay={(i % 3) * 80} className="bg-cream p-6 sm:p-7">
            <span className="font-serif text-[1.1rem] text-wine">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 font-serif text-[1.25rem] leading-snug text-ink">{t}</h3>
            <p className="mt-2 text-[14.5px] leading-[1.6]">{d}</p>
          </Reveal>
        ))}
      </ol>
    </Secao>
  );
}
