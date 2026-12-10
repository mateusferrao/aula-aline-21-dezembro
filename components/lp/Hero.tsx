import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/lp/Cta";
import { Especialistas3 } from "@/components/lp/Especialistas";
import { AULA } from "@/lib/evento";
import { withBasePath } from "@/lib/basePath";

const BULLETS = [
  "Os sinais que fizeram a equipe reconhecer a intercorrência",
  "O que ainda dá para fazer quando a paciente chega dias depois",
  "O Método Sangue-Frio: as decisões de cada dia, com os registros reais",
  "Dossiê do caso por escrito, para consultar quando precisar",
  "Tira-dúvidas ao vivo · aula fechada para profissionais da estética",
];

// Dobra 1. Abre na dor da intercorrência (cena com hora marcada + pergunta direta); o caso entra como prova.
export function Hero() {
  return (
    <section id="hero" data-secao="hero" className="relative overflow-hidden bg-bg pt-10 pb-16 sm:pt-16 sm:pb-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="font-serif text-[15px] tracking-[0.2em] text-wine-ink uppercase">Caso Aberto · para quem injeta na face</p>
          <p className="mt-4 max-w-[560px] text-[1.05rem] leading-[1.6] text-fg-soft">
            23h14. A paciente de hoje de manhã manda uma foto. O nariz está arroxeado e ela diz que a dor não passa.
          </p>
          <h1 className="mt-5 text-balance font-serif text-[2.3rem] leading-[1.08] font-medium tracking-[-0.015em] text-fg sm:text-[3.25rem]">
            Sua paciente está tendo uma intercorrência vascular.{" "}
            <em className="text-wine-ink italic">Você sabe o que fazer agora?</em>
          </h1>
          <div className="mt-6 max-w-[580px] space-y-4 text-[1.05rem] leading-[1.65]">
            <p>
              Numa oclusão vascular, o tempo joga contra a paciente. Cada hora sem saber o que você está vendo pode ser a
              diferença entre um susto e uma necrose: uma marca no rosto de quem confiou em você, e no seu nome.
            </p>
            <p className="text-fg">
              No dia 21/12, às 20h, na aula <strong className="font-semibold">Caso Aberto</strong>, eu abro ao vivo um caso
              real que chegou tarde demais para o protocolo dos primeiros minutos. Mais de 72 horas depois, já com necrose.
              E mostro o <strong className="font-semibold">Método Sangue-Frio</strong>: como cada decisão foi tomada, de
              cabeça fria, até o desfecho.
            </p>
          </div>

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
            <Cta posicao="hero">Quero estar preparada</Cta>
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
