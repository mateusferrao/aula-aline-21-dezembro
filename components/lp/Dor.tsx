import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";

// Dobra 2 (dor). A intercorrência acontecendo com a leitora: cena com hora marcada, em segunda pessoa e no
// presente, e as falas da profissional entre aspas (padrão Facial Academy). Sem número inventado, sem conduta.
const FALAS = [
  "Eu fiquei olhando a foto sem saber o que era.",
  "Eu sei aplicar. Mas nunca vi uma necrose de perto.",
  "Todo curso que eu fiz falava dos primeiros minutos. E depois?",
  "Se ela me procurar três dias depois, ainda dá para fazer alguma coisa?",
  "E se a paciente nem for minha?",
  "Se acontecer comigo, para quem eu ligo às onze da noite?",
];

export function Dor() {
  return (
    <Secao id="dor" tom="escuro-2" narrow>
      <Titulo eyebrow="O que ninguém te conta no curso" destaque="É por isso que ela te pega despreparada.">
        Ninguém faz um preenchimento esperando uma intercorrência.
      </Titulo>

      <Reveal className="mt-10 rounded-[6px] border border-line bg-bg p-6 sm:p-8">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">23h14</p>
        <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.7]">
          <p>Seu celular vibra. Uma foto. “É normal doer tanto?”</p>
          <p>Você amplia a imagem. Amplia de novo.</p>
          <p className="font-serif text-[1.3rem] leading-snug text-fg">Hematoma? Edema? Ou é a circulação?</p>
          <p className="text-fg">Você não sabe. E enquanto você não sabe, o tempo está passando para ela.</p>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">O que passa pela cabeça de muita profissional</p>
        <ul className="mt-5 flex flex-col gap-3">
          {FALAS.map((f) => (
            <li key={f} className="border-l-2 border-wine-bright bg-bg-3 px-5 py-3.5 font-serif text-[1.1rem] leading-snug text-fg italic">
              “{f}”
            </li>
          ))}
        </ul>
      </Reveal>
    </Secao>
  );
}
