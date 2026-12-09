import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/lp/Cta";

// Dobra 3 (o que está em jogo). Consequências reais de uma intercorrência mal conduzida, sem número inventado,
// e o pior cenário (a paciente que chega 72h depois, de outra profissional), que leva ao caso como prova.
const PERDAS = [
  "O rosto de uma pessoa que confiou em você, com uma marca que ela vê todo dia no espelho.",
  "A mensagem no grupo da família, o comentário no seu Instagram, a indicação que nunca mais vem.",
  "O risco de uma denúncia no conselho ou de um processo.",
  "As noites sem dormir revendo cada passo do procedimento.",
  "E a mão que hesita na próxima vez que você pega a seringa.",
];

export function EmJogo() {
  return (
    <Secao id="em-jogo" tom="creme" narrow>
      <Titulo eyebrow="O que está em jogo" tom="creme" destaque="não termina quando a paciente vai embora.">
        Uma intercorrência mal conduzida
      </Titulo>

      <Reveal className="mt-10">
        <ul className="flex flex-col divide-y divide-ink-line border-y border-ink-line">
          {PERDAS.map((p) => (
            <li key={p} className="flex gap-4 py-4 text-[1.05rem] leading-[1.6] text-ink">
              <span aria-hidden="true" className="mt-[11px] h-[6px] w-[6px] shrink-0 rounded-full bg-wine" />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-8 font-serif text-[1.35rem] leading-snug text-ink">
          Muitas vezes, o tamanho do estrago se decide nas horas seguintes. No que foi feito, e no que ninguém soube
          fazer.
        </p>
      </Reveal>

      <Reveal className="mt-14 rounded-[6px] bg-bg p-6 text-fg-soft sm:p-8">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">Agora piora</p>
        <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.7]">
          <p>
            A paciente chega à sua clínica 72 horas depois. Já existe sinal de necrose. E o procedimento não foi com
            você.
          </p>
          <p>O protocolo dos primeiros minutos ficou para trás.</p>
          <p className="font-serif text-[1.45rem] leading-snug text-fg">O que você faz com o que sobrou?</p>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <p className="text-[1.05rem] leading-[1.7] text-ink">Isso não é exercício de imaginação.</p>
        <p className="mt-2 font-serif text-[1.45rem] leading-snug text-ink">
          Aconteceu com uma aluna minha. E a paciente tinha sete dias até o casamento da filha.
        </p>
        <div className="mt-8 sm:max-w-[440px]">
          <Cta posicao="em_jogo" className="w-full">
            Quero ver como esse caso foi conduzido
          </Cta>
        </div>
      </Reveal>
    </Secao>
  );
}
