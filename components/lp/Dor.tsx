import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";

// Dobra 2 (necessidade). Frase da Aline + as perguntas do rascunho, com falas da profissional entre aspas
// (padrão Facial Academy) e a cena do dia 3 com hora marcada (padrão ArcoHOF/NEXTEC).
const FALAS = [
  "Eu sei aplicar. Mas nunca vi uma necrose de perto.",
  "Todo curso de intercorrência que eu fiz falava dos primeiros minutos.",
  "E se ela me procurar três dias depois, o que ainda dá para fazer?",
  "E se a paciente nem for minha? Eu atendo ou encaminho?",
  "Se acontecer, para quem eu ligo?",
];

export function Dor() {
  return (
    <Secao id="dor" tom="escuro-2" narrow>
      <Titulo eyebrow="A pergunta que ninguém quer responder" destaque="Mas não pode escolher quando uma vai acontecer.">
        Você pode escolher quando estudar uma intercorrência.
      </Titulo>

      <Reveal className="mt-10 space-y-5 text-[1.05rem] leading-[1.7]">
        <p>Pense nos últimos cinco cursos que você fez.</p>
        <p>
          Quantos foram para aprender uma técnica nova, aperfeiçoar um preenchimento, melhorar seus resultados? E quantos
          foram sobre o que fazer quando alguma coisa foge do esperado?
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">O que passa pela cabeça de muita profissional</p>
        <ul className="mt-5 flex flex-col gap-3">
          {FALAS.map((f) => (
            <li key={f} className="border-l-2 border-wine-bright bg-bg-3 px-5 py-3.5 font-serif text-[1.1rem] leading-snug text-fg italic">
              “{f}”
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12 rounded-[6px] border border-line bg-bg p-6 sm:p-8">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">Amanhã, 9h da manhã</p>
        <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.7]">
          <p>
            Chega à sua clínica uma paciente com dor intensa e a pele do nariz mudando de cor. Ela conta que fez um
            preenchimento há mais de 72 horas.
          </p>
          <p>E não foi com você.</p>
          <p className="text-fg">
            Você reconheceria o que está acontecendo? Saberia avaliar a gravidade? Entenderia o que muda quando já existe
            perda de tecido?
          </p>
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <p className="font-serif text-[1.45rem] leading-snug text-fg">Foi exatamente isso que aconteceu com uma das minhas alunas.</p>
      </Reveal>
    </Secao>
  );
}
