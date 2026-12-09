import Image from "next/image";
import { Secao } from "@/components/ui/Secao";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/lp/Cta";
import { withBasePath } from "@/lib/basePath";

// Dobra 10: a carta curta da Aline (rascunho quase literal) e a última chamada.
export function Fechamento() {
  return (
    <Secao id="fechamento" tom="escuro" narrow>
      <Reveal>
        <p className="font-serif text-[1.9rem] leading-[1.2] text-fg sm:text-[2.3rem]">
          Qual é o melhor momento para estudar uma intercorrência?
        </p>
        <p className="mt-3 font-serif text-[1.9rem] leading-[1.2] text-wine-ink italic sm:text-[2.3rem]">Antes que ela aconteça.</p>
      </Reveal>
      <Reveal className="mt-8 space-y-4 text-[1.05rem] leading-[1.75]">
        <p>A próxima paciente que procurar a sua clínica pode estar buscando um procedimento.</p>
        <p>Ou pode estar buscando ajuda por algo que já aconteceu.</p>
        <p>No dia 21 de dezembro, você vai estudar comigo uma situação que aconteceu exatamente assim.</p>
        <p className="text-fg">Te espero às 20h.</p>
      </Reveal>
      <Reveal className="mt-8 flex items-center gap-4">
        <span className="relative h-16 w-16 overflow-hidden rounded-full border border-line">
          <Image src={withBasePath("/images/aline-final-branco-bw.jpg")} alt="" fill sizes="64px" className="object-cover object-top" />
        </span>
        <span className="font-serif text-[1.3rem] text-fg italic">Dra. Aline Filgueiras</span>
      </Reveal>
      <div className="mt-10 sm:max-w-[460px]">
        <Cta posicao="fechamento" className="w-full">
          Quero participar da aula
        </Cta>
      </div>
    </Secao>
  );
}
