import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/Footer";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { AULA } from "@/lib/evento";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Inscrição confirmada · 72 Horas Depois",
  robots: { index: false, follow: false },
};

// Destino do redirect da Ticto depois da compra. O rastreamento dispara lp_compra_confirmada aqui
// (sem dado pessoal). O Purchase vai pela Ticto e o CompraPaga pelo n8n: esta página não manda compra à Meta.
export default function Obrigado() {
  return (
    <>
      <main className="py-16 sm:py-24">
        <Container narrow>
          <section data-secao="obrigado">
            <p className="font-serif text-[15px] tracking-[0.2em] text-wine-ink uppercase">Inscrição confirmada</p>
            <h1 className="mt-4 font-serif text-[2.2rem] leading-[1.1] text-fg sm:text-[3rem]">
              Te espero no dia 21, às <em className="text-wine-ink italic">20h.</em>
            </h1>
            <p className="mt-6 text-[1.05rem] leading-[1.7]">
              Sua vaga na aula {AULA.nome} está garantida. A confirmação da compra chega no seu e-mail.
            </p>

            <ol className="mt-10 flex flex-col gap-4">
              <li className="rounded-[6px] border border-line bg-bg-2 p-6">
                <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">Passo 1</p>
                <p className="mt-2 font-serif text-[1.3rem] text-fg">Entre no grupo da aula</p>
                <p className="mt-2 text-[15px] leading-[1.6]">É por lá que o link da sala e os avisos do dia 21 vão chegar.</p>
                {SITE.grupoUrl ? (
                  <a
                    href={SITE.grupoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-grupo
                    className="mt-5 inline-flex min-h-[58px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#25D366] px-6 font-semibold text-white hover:bg-[#1ebe5d] sm:w-auto"
                  >
                    <WhatsAppIcon size={22} /> Entrar no grupo da aula
                  </a>
                ) : (
                  <p className="mt-4 text-[14px] text-fg-faint">Se o botão não aparecer, chame o time no WhatsApp pelo link abaixo.</p>
                )}
              </li>
              <li className="rounded-[6px] border border-line bg-bg-2 p-6">
                <p className="text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">Passo 2</p>
                <p className="mt-2 font-serif text-[1.3rem] text-fg">Reserve a agenda</p>
                <p className="mt-2 text-[15px] leading-[1.6]">
                  {AULA.dataLabel}, horário de Brasília. Chegue alguns minutos antes: o tira-dúvidas só acontece ao vivo.
                </p>
              </li>
            </ol>

            <p className="mt-10 text-[14px] text-fg-faint">
              Algum problema com a inscrição?{" "}
              <a
                href={whatsappLink(`Oi! Acabei de me inscrever na aula ${AULA.nome} e preciso de ajuda.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="obrigado_suporte"
                className="underline underline-offset-2 hover:text-fg"
              >
                Fale com o time no WhatsApp
              </a>
              .
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
