import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/lp/Cta";

// Dobra 3: a história, na voz da Aline (rascunho), a linha do tempo e o gancho sem desfecho.
export const MARCOS = [
  { n: "+72h", t: "Mais de 72 horas", d: "desde a rinomodelação, quando ela procurou a Alexandra" },
  { n: "~4 dias", t: "Quase 4 dias", d: "até o restabelecimento completo da circulação" },
  { n: "7 dias", t: "7 dias", d: "até o casamento da filha" },
];

export function LinhaDoTempo({ tom = "escuro" }: { tom?: "escuro" | "creme" }) {
  const creme = tom === "creme";
  return (
    <ol className="relative mt-10 grid gap-6 sm:grid-cols-3 sm:gap-4">
      <span aria-hidden="true" className={`absolute top-[22px] right-[16%] left-[16%] hidden h-px sm:block ${creme ? "bg-ink-line" : "bg-line"}`} />
      {MARCOS.map((m, i) => (
        <li key={m.t} className="relative flex gap-4 sm:flex-col sm:items-center sm:text-center">
          <span
            className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-serif text-[15px] ${
              creme ? "border-wine bg-cream text-wine" : "border-wine-ink bg-bg text-wine-ink"
            }`}
          >
            {i + 1}
          </span>
          <span>
            <span className={`block font-serif text-[1.9rem] leading-none ${creme ? "text-ink" : "text-fg"}`}>{m.n}</span>
            <span className={`mt-2 block text-[14px] leading-snug ${creme ? "text-ink-soft" : "text-fg-soft"}`}>{m.d}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Historia() {
  return (
    <Secao id="historia" tom="escuro" narrow>
      <Titulo eyebrow="Aconteceu de verdade" destaque="no casamento da própria filha.">
        Ela queria conseguir passar uma maquiagem
      </Titulo>

      <Reveal className="mt-10 space-y-5 text-[1.05rem] leading-[1.75]">
        <p>
          Quando essa paciente procurou a Alexandra, minha aluna da pós-graduação, já tinham se passado mais de três dias
          desde a rinomodelação.
        </p>
        <p>Ela estava com muita dor. A pele do nariz tinha mudado de cor. A circulação estava comprometida.</p>
        <p className="text-fg">E já existiam sinais de necrose.</p>
        <p>
          Foi quando a Alexandra me chamou. Começamos a acompanhar essa paciente todos os dias. Uma especialista, a
          Carolina, veio do Rio de Janeiro com um ultrassom para nos ajudar a avaliar aquela região.
        </p>
        <p>E, no meio de toda essa preocupação, descobrimos um detalhe que mudou o peso daquele caso.</p>
        <p className="font-serif text-[1.5rem] leading-snug text-fg">A filha dela ia casar dali a sete dias.</p>
        <p>Pense no coração dessa mãe. Foram dias de acompanhamento, de decisões e de corrida contra o tempo.</p>
      </Reveal>

      <LinhaDoTempo />

      <Reveal className="mt-14 border-t border-line pt-10">
        <p className="font-serif text-[1.45rem] leading-snug text-fg">Será que ela conseguiu ir ao casamento?</p>
        <ul className="mt-5 space-y-2.5 text-[1.05rem] leading-[1.6]">
          <li>Como ficou o nariz dessa paciente?</li>
          <li>O que precisou ser feito durante aqueles dias?</li>
          <li>Quais decisões foram tomadas quando a circulação voltou e ainda existia uma necrose para tratar?</li>
        </ul>
        <p className="mt-6 text-[1.05rem] leading-[1.7] text-fg">
          No dia 21 de dezembro, eu vou abrir os registros desse caso e mostrar tudo isso para você.
        </p>
        <div className="mt-8 sm:max-w-[440px]">
          <Cta posicao="historia" className="w-full">
            Quero acompanhar o caso completo
          </Cta>
        </div>
      </Reveal>
    </Secao>
  );
}
