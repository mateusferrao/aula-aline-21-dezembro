import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Countdown } from "@/components/ui/Countdown";
import { Cta } from "@/components/lp/Cta";
import { AULA } from "@/lib/evento";

// Dobra 9: pilha SEM valor de referência inventado, preço único, Garantia de Presença, prazo real e
// "como você entra". Aparece duas vezes na LP (id oferta e oferta-2). O rastreamento mede a 1ª (#oferta → ViewContent).
const PILHA = [
  "Aula ao vivo com a Dra. Aline Filgueiras",
  "Estudo completo do caso clínico, com a equipe que conduziu",
  "Registros da evolução da paciente, dia a dia",
  "O Método Sangue-Frio: o raciocínio por trás de cada decisão",
  "O desfecho: como terminou a história da mãe da noiva",
  "Dossiê do Caso, com o protocolo usado, por escrito",
  "Tira-dúvidas ao vivo, no fim da aula",
];

// [NEED] confirmar com a operação: canal de envio do link da sala (WhatsApp e/ou e-mail) e plataforma da transmissão.
const PASSOS = [
  ["Você se inscreve", "Pagamento seguro pela Ticto, no cartão ou no Pix."],
  ["Recebe a confirmação", "Por e-mail, logo depois do pagamento."],
  ["Entra na sala no dia 21", "O link da aula chega antes das 20h."],
];

export function Oferta({ id = "oferta" }: { id?: "oferta" | "oferta-2" }) {
  return (
    <section id={id} data-secao={id === "oferta" ? "oferta" : "oferta_2"} className="bg-bg py-20 sm:py-28">
      <Container narrow>
        <Reveal className="text-center">
          <span className="text-[12px] font-semibold tracking-[0.22em] text-wine-ink uppercase">Sua inscrição</span>
          <h2 className="mt-4 text-balance font-serif text-[1.9rem] leading-[1.15] text-fg sm:text-[2.4rem]">
            Quanto custa não saber o que fazer <em className="text-wine-ink italic">quando a sua paciente precisar?</em>
          </h2>
          {/* [NEED] Aline confirmar a comparação com o preço de uma seringa. Se não valer, esta linha sai. */}
          <p className="mx-auto mt-5 max-w-[560px] text-[1.05rem] leading-[1.65] text-fg-soft">
            A inscrição é {AULA.precoLabel}, menos do que uma seringa. Uma intercorrência mal conduzida custa muito mais, e
            não só em dinheiro.
          </p>
        </Reveal>

        <Reveal className="mt-10 overflow-hidden rounded-[8px] border border-wine-ink/40 bg-bg-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <div className="border-b border-line bg-wine px-6 py-3 text-center text-[12.5px] font-semibold tracking-[0.16em] text-on-wine uppercase">
            {AULA.nome} · {AULA.dataLabel}
          </div>
          <div className="p-6 sm:p-9">
            <p className="text-[13px] font-semibold tracking-[0.16em] text-fg uppercase">Ao se inscrever, você recebe</p>
            <ul className="mt-5 flex flex-col gap-3">
              {PILHA.map((p) => (
                <li key={p} className="flex gap-3 text-[15.5px] leading-[1.5] text-fg">
                  <span aria-hidden="true" className="mt-0.5 text-wine-ink">✓</span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-8 text-center">
              <p className="text-[14px] text-fg-soft">Tudo isso numa única inscrição</p>
              <p className="mt-2 font-serif text-[3.4rem] leading-none text-fg">
                <span className="align-top text-[1.4rem]">R$</span> 67
              </p>
              <p className="mt-2 text-[13px] text-fg-faint">Pagamento único · aula fechada para profissionais da estética</p>
              <div className="mx-auto mt-6 max-w-[440px]">
                <Cta posicao={id} className="w-full" preco={false}>
                  Sim, quero garantir minha vaga
                </Cta>
              </div>
            </div>

            <div className="mt-8 rounded-[6px] border border-line bg-bg-3 p-5">
              <p className="font-serif text-[1.15rem] text-fg">Garantia de Presença</p>
              <p className="mt-2 text-[14.5px] leading-[1.6]">
                Assista à aula ao vivo. Se achar que não valeu o seu tempo, peça o reembolso até 24 horas depois do fim da
                transmissão e devolvemos 100% do valor. Fora isso, você tem os 7 dias de arrependimento a partir da compra.
              </p>
            </div>

            <div className="mt-8 flex justify-center">
              <Countdown />
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <p className="text-center text-[13px] font-semibold tracking-[0.16em] text-fg uppercase">Como você entra</p>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {PASSOS.map(([t, d], i) => (
              <li key={t} className="rounded-[6px] border border-line-soft p-5">
                <span className="font-serif text-[1.2rem] text-wine-ink">{i + 1}</span>
                <p className="mt-1 font-semibold text-fg">{t}</p>
                <p className="mt-1 text-[14px] leading-[1.5]">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
