import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";

// Dobra 6: o material escrito (Dossiê do Caso). Mockup em CSS, com linhas desfocadas.
// Sem nome de medicação na página. [NEED] Aline validar o conteúdo e o nome "Dossiê do Caso".
const ITENS = [
  "A linha do tempo do caso, do primeiro atendimento ao casamento.",
  "A relação das medicações usadas no caso.",
  "Os tratamentos feitos durante o acompanhamento.",
  "A sequência das intervenções da equipe, dia a dia.",
  "Material para revisar e aprofundar o caso depois da aula.",
];

function Mockup() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] rotate-[-2deg] rounded-[4px] bg-[#fbf8f3] p-7 shadow-[0_24px_60px_rgba(27,22,19,0.28)]">
      <p className="text-[10px] font-semibold tracking-[0.22em] text-wine uppercase">Dossiê do caso</p>
      <p className="mt-2 font-serif text-[1.5rem] leading-tight text-ink">72 Horas Depois</p>
      <p className="mt-1 text-[11px] text-ink-soft">Oclusão vascular após rinomodelação · registro dia a dia</p>
      <div className="mt-5 flex gap-2">
        {["Dia 3", "Dia 4", "Dia 5", "Dia 7"].map((d) => (
          <span key={d} className="rounded-full border border-ink-line px-2 py-0.5 text-[10px] text-ink-soft">
            {d}
          </span>
        ))}
      </div>
      <div className="dossie-linhas mt-5 flex flex-col gap-2.5" aria-hidden="true">
        {[92, 78, 85, 60, 88, 70, 95, 52, 80, 66].map((w, i) => (
          <span key={i} style={{ width: `${w}%` }} />
        ))}
      </div>
      <span className="absolute top-5 right-5 rounded-[2px] bg-wine px-2 py-1 text-[9px] font-semibold tracking-[0.14em] text-on-wine uppercase">
        Incluído
      </span>
    </div>
  );
}

export function Dossie() {
  return (
    <Secao id="dossie" tom="creme">
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Titulo eyebrow="Material incluído na inscrição" tom="creme" destaque="por escrito.">
            Você recebe o protocolo usado nessa paciente,
          </Titulo>
          <Reveal className="mt-8 space-y-4 text-[1.05rem] leading-[1.7]">
            <p>
              Eu sei que, numa aula como essa, dá vontade de anotar absolutamente tudo. Cada medicação, cada tratamento,
              cada detalhe.
            </p>
            <p>Por isso preparei o Dossiê do Caso, um material escrito para acompanhar seus estudos:</p>
          </Reveal>
          <Reveal as="ul" className="mt-6 flex flex-col gap-3">
            {ITENS.map((i) => (
              <li key={i} className="flex gap-3 text-[15.5px] leading-[1.5] text-ink">
                <span aria-hidden="true" className="mt-0.5 text-wine">✓</span>
                {i}
              </li>
            ))}
          </Reveal>
          <Reveal className="mt-7 space-y-3 text-[1.05rem] leading-[1.7]">
            <p>Assim, durante a aula, sua atenção fica no raciocínio por trás de cada decisão.</p>
            <p className="font-semibold text-ink">Incluído no seu ingresso, sem custo adicional.</p>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <Mockup />
        </Reveal>
      </div>
    </Secao>
  );
}
