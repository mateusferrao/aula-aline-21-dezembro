import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/lp/Cta";
import { Especialistas3 } from "@/components/lp/Especialistas";
import { AULA } from "@/lib/evento";
import { withBasePath } from "@/lib/basePath";

const BULLETS = [
  "Aula ao vivo e fechada para profissionais da estética",
  "Registros reais da evolução da paciente, dia a dia",
  "Dossiê do caso por escrito, incluído na inscrição",
  "O desfecho: se ela conseguiu ir ao casamento",
  "Tira-dúvidas ao vivo com a Dra. Aline",
];

// Dobra 1. Pré-headline com a cena, H1 com a pergunta (rascunho da Aline), quem conduziu o caso e o CTA.
export function Hero() {
  return (
    <section id="hero" data-secao="hero" className="relative overflow-hidden bg-bg pt-10 pb-16 sm:pt-16 sm:pb-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="font-serif text-[15px] tracking-[0.2em] text-wine-ink uppercase">72 horas depois</p>
          <p className="mt-4 max-w-[560px] text-[1.05rem] leading-[1.6] text-fg-soft">
            Uma paciente com a circulação comprometida, sinais de necrose e apenas sete dias até o casamento da filha.
          </p>
          <h1 className="mt-5 text-balance font-serif text-[2.3rem] leading-[1.08] font-medium tracking-[-0.015em] text-fg sm:text-[3.25rem]">
            Se essa paciente chegasse hoje à sua clínica, você saberia <em className="text-wine-ink italic">conduzir o caso?</em>
          </h1>
          <p className="mt-6 max-w-[580px] text-[1.05rem] leading-[1.65]">
            Um estudo de caso real de oclusão vascular depois de uma rinomodelação, contado por quem conduziu: a evolução
            registrada, as decisões de cada dia e o protocolo usado, por escrito.
          </p>

          <ul className="mt-7 flex flex-col gap-2.5">
            {BULLETS.map((b) => (
              <li key={b} className="flex gap-3 text-[15.5px] leading-[1.5] text-fg">
                <span aria-hidden="true" className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-wine-bright" />
                {b}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[13px] font-semibold tracking-[0.18em] text-fg uppercase">{AULA.dataLabel}</p>
          <div className="mt-4 flex flex-col gap-3 sm:max-w-[460px]">
            <Cta posicao="hero">Quero me preparar para essa situação</Cta>
            <p className="text-center text-[13px] text-fg-faint">
              Inscrição única de {AULA.precoLabel} · inscrições até 21/12 às 19h30
            </p>
          </div>

          <dl className="mt-9 grid max-w-[520px] grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ["+11 anos", "de clínica"],
              ["+1.000", "alunas formadas"],
              ["3", "especialistas no caso"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-serif text-[1.5rem] text-fg">{n}</dt>
                <dd className="mt-1 text-[12.5px] leading-snug text-fg-faint">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="foto-funde-fundo relative aspect-[1262/1750] w-full">
            <Image
              src={withBasePath("/images/aline-hero-marsala-v2.jpg")}
              alt="Dra. Aline Filgueiras"
              fill
              priority
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-x-3 bottom-3 rounded-[6px] border border-line bg-bg/85 p-4 backdrop-blur-sm">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-wine-ink uppercase">Quem conduziu o caso</p>
            <Especialistas3 compacto />
          </div>
        </div>
      </Container>
    </section>
  );
}
