import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { AULA } from "@/lib/evento";

// FAQ com <details> (o rastreamento ouve o toggle dentro de [data-faq] → lp_faq_aberto).
// Fora daqui até a Aline responder: certificado e duração da aula ([NEED] em docs/pendencias.md).
export const FAQ: [string, string][] = [
  ["Que dia e que horas é a aula?", `${AULA.dataLabel}, horário de Brasília. As inscrições fecham às 19h30 do mesmo dia.`],
  ["Onde eu assisto?", "Online, ao vivo. Depois da inscrição, você recebe a confirmação por e-mail, e o link da sala chega antes das 20h do dia 21."],
  [
    "Vai ter gravação?",
    "A aula foi pensada para ser assistida ao vivo, e o tira-dúvidas só acontece ao vivo. Depois da inscrição, você vai ver a opção de levar também a gravação, à parte.",
  ],
  ["Vou poder tirar dúvidas?", "Sim. No fim da aula, a Dra. Aline responde às perguntas de quem está ao vivo."],
  [
    "Sou iniciante. Essa aula é para mim?",
    "Sim. O caso é apresentado do começo, com o raciocínio de cada etapa. Estudar uma intercorrência antes de começar a atender é o melhor momento para isso.",
  ],
  [
    "Sou biomédica, dentista, esteticista ou enfermeira. Posso participar?",
    "A aula é aberta a profissionais da estética. O que cada profissional pode fazer na prática continua sendo definido pelo seu conselho: a aula é estudo de caso, não habilitação.",
  ],
  ["O que vem no Dossiê do Caso?", "A linha do tempo do caso, a relação das medicações, os tratamentos e a sequência das intervenções da equipe, por escrito, para você revisar depois."],
  [
    "E se eu não gostar?",
    "Garantia de Presença: assista ao vivo e, se achar que não valeu, peça o reembolso até 24 horas depois do fim da aula. Você também tem 7 dias de arrependimento a partir da compra.",
  ],
  ["Quais as formas de pagamento?", "Cartão de crédito ou Pix, pela Ticto, em ambiente seguro."],
];

export function Faq() {
  return (
    <Secao id="faq" tom="creme" narrow>
      <Titulo eyebrow="Dúvidas" tom="creme">
        Perguntas frequentes
      </Titulo>
      <div data-faq className="mt-10 divide-y divide-ink-line border-y border-ink-line">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-[1.15rem] leading-snug text-ink [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden="true" className="mt-0.5 text-wine transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-[15.5px] leading-[1.65]">{a}</p>
          </details>
        ))}
      </div>
    </Secao>
  );
}
