import { Secao } from "@/components/ui/Secao";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/lp/Cta";

// Dobra 5: a objeção na voz da aluna, as perguntas do rascunho e a diferença entre guia e decisão
// (resposta ao PDF de R$67 da concorrência, sem citar ninguém).
export function Objecao() {
  return (
    <Secao id="objecao" tom="escuro" narrow>
      <Reveal>
        <p className="font-serif text-[1.9rem] leading-[1.2] text-fg italic sm:text-[2.3rem]">
          “Aline, mas eu já fiz um curso de intercorrências.”
        </p>
        <p className="mt-6 text-[1.05rem] leading-[1.7]">Que bom. Então eu quero te fazer algumas perguntas.</p>
      </Reveal>
      <Reveal className="mt-8">
        <ul className="flex flex-col gap-3 text-[1.05rem] leading-[1.6] text-fg">
          <li className="border-b border-line pb-3">
            Você já acompanhou a evolução documentada de uma necrose depois de uma rinomodelação?
          </li>
          <li className="border-b border-line pb-3">Já viu o que mudou de um dia para o outro?</li>
          <li className="border-b border-line pb-3">Já teve acesso ao raciocínio de quem estava no atendimento?</li>
          <li className="pb-3">Já estudou o que aconteceu depois que a circulação voltou?</li>
        </ul>
      </Reveal>
      <Reveal className="mt-10 space-y-5 text-[1.05rem] leading-[1.7]">
        <p>
          Se a resposta foi não, o problema não está em você. A maioria dos cursos ensina os primeiros minutos de uma
          intercorrência. Quase ninguém viu um caso que chegou tarde ser conduzido do começo ao fim.
        </p>
        <p className="rounded-[6px] border border-line bg-bg-3 p-6 font-serif text-[1.3rem] leading-snug text-fg">
          Um guia ensina o protocolo. Aqui você vê a decisão, dia a dia, num caso que chegou tarde.
        </p>
        <p>
          Um caso real, com decisões reais e o registro de toda a evolução. Para você estudar antes de encontrar uma
          situação parecida na sua rotina.
        </p>
      </Reveal>
      <div className="mt-10 sm:max-w-[440px]">
        <Cta posicao="objecao" className="w-full">
          Quero participar
        </Cta>
      </div>
    </Secao>
  );
}
