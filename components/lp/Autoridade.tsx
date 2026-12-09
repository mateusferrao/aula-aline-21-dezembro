import Image from "next/image";
import { Secao } from "@/components/ui/Secao";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/basePath";

// Dobra 7: texto da Aline (rascunho) + dados da página da live de outubro. [NEED] Aline confirmar os números.
const NUMEROS = [
  ["+11 anos", "de clínica"],
  ["+1.000", "alunas formadas"],
  ["2 clínicas", "Belo Horizonte (MG) e Praia Grande (SP)"],
];

export function Autoridade() {
  return (
    <Secao id="autoridade" tom="escuro">
      <div className="grid items-stretch gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-[4px] border border-line-soft md:aspect-auto md:h-full">
          <Image
            src={withBasePath("/images/aline-authority-marsala-v2.jpg")}
            alt="Dra. Aline Filgueiras"
            fill
            sizes="(min-width: 768px) 340px, 80vw"
            className="object-cover"
          />
        </Reveal>
        <div>
          <Reveal>
            <span className="text-[12px] font-semibold tracking-[0.22em] text-wine-ink uppercase">Quem vai abrir esse caso com você</span>
            <h2 className="mt-4 font-serif text-[2rem] text-fg sm:text-[2.4rem]">Dra. Aline Filgueiras</h2>
          </Reveal>
          <Reveal className="mt-6 space-y-4 text-[1.02rem] leading-[1.75]">
            <p>
              Eu amo estudar. E uma das coisas que mais me realiza é dividir o que aprendo com outras profissionais. Ao
              longo desses anos, investi em formações, viajei para estudar fora do Brasil, construí minha carreira e
              tive a oportunidade de ensinar mais de mil alunas.
            </p>
            <p>Mas tem uma coisa que eu nunca quero perder de vista.</p>
            <p className="font-serif text-[1.3rem] leading-snug text-fg">
              Por trás de cada procedimento existe uma pessoa, uma família, uma história e uma expectativa.
            </p>
            <p>
              Esse caso me lembrou disso de um jeito muito especial. Quando a Alexandra me chamou, a gente tinha diante de
              nós uma paciente que precisava de cuidado e uma mãe que sonhava em estar no casamento da filha.
            </p>
            <p>
              Foi pensando em tudo o que vivemos naqueles dias que decidi preparar essa aula. Espero que o que aprendemos
              também contribua com a sua formação.
            </p>
          </Reveal>
          <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-3">
            {NUMEROS.map(([n, l]) => (
              <div key={n} className="bg-bg-3 px-5 py-4">
                <dt className="font-serif text-[1.5rem] text-fg">{n}</dt>
                <dd className="mt-1 text-[12.5px] leading-snug text-fg-faint">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Secao>
  );
}
