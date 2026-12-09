import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/Footer";
import { withBasePath } from "@/lib/basePath";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade · Aula 72 Horas Depois",
  description: "Como tratamos seus dados e cookies nas páginas da aula 72 Horas Depois.",
};

const CONTROLADOR = "Filgueiras Academy (Dra. Aline Filgueiras)";

function Bloco({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-[1.4rem] text-fg">{titulo}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

export default function PoliticaDePrivacidade() {
  return (
    <>
      <main className="py-14 sm:py-20">
        <Container narrow>
          <a href={withBasePath("/")} className="text-[13px] text-wine-ink hover:text-fg">
            ← Voltar
          </a>
          <h1 className="mt-6 font-serif text-[2rem] leading-[1.15] text-fg sm:text-[2.6rem]">Política de Privacidade</h1>
          <p className="mt-3 text-[13px] text-fg-faint">Atualizada em dezembro de 2026</p>
          <div className="mt-8 flex flex-col gap-7 text-[1.02rem] leading-[1.65]">
            <p>
              Esta política explica como {CONTROLADOR} trata os seus dados nas páginas da aula ao vivo &quot;72 Horas
              Depois&quot; (página de inscrição, teste e confirmação), seguindo a Lei Geral de Proteção de Dados (LGPD, Lei
              nº 13.709/2018).
            </p>
            <Bloco titulo="1. Dados que coletamos">
              <p>
                <strong>Navegação:</strong> páginas e seções vistas, cliques, tempo na página, tipo de dispositivo e
                navegador, localização aproximada, a origem da visita (parâmetros UTM e identificadores de anúncio, como o
                fbclid da Meta) e identificadores de cookie.
              </p>
              <p>
                <strong>Teste e lista de espera:</strong> se você preencher, nome, WhatsApp e as respostas do teste.
              </p>
              <p>
                <strong>Compra:</strong> nome, e-mail, telefone e pagamento são coletados pela <strong>Ticto</strong>, a
                plataforma de checkout, conforme a política dela. Este site não guarda dados de pagamento.
              </p>
            </Bloco>
            <Bloco titulo="2. Cookies e ferramentas de medição">
              <p>
                Usamos o <strong>Meta Pixel</strong> e a API de Conversões da Meta (anúncios), o <strong>PostHog</strong>{" "}
                (estatísticas de uso da página), o <strong>Microsoft Clarity</strong> (mapas de calor e gravações de sessão,
                com os campos de formulário mascarados) e a <strong>UTMify</strong> (atribuição de vendas por anúncio).
              </p>
              <p>Você pode bloquear ou apagar cookies no seu navegador. A página continua funcionando.</p>
            </Bloco>
            <Bloco titulo="3. Para que usamos e base legal">
              <p>
                Para medir e melhorar a divulgação da aula, saber de onde vêm as visitas, otimizar anúncios e falar com você
                sobre a aula pelo WhatsApp, quando você deixa o seu contato. Bases legais: consentimento e legítimo
                interesse.
              </p>
            </Bloco>
            <Bloco titulo="4. Com quem compartilhamos">
              <p>
                Com as empresas que operam as ferramentas acima (Meta, PostHog, Microsoft, UTMify), com a Ticto na compra e
                com o nosso provedor de automação e planilhas, que guarda os contatos do teste e da lista de espera. Não
                vendemos os seus dados.
              </p>
            </Bloco>
            <Bloco titulo="5. Os seus direitos">
              <p>
                Você pode pedir acesso, correção, exclusão, portabilidade ou oposição ao tratamento dos seus dados, e
                revogar o consentimento, a qualquer momento, pelo{" "}
                <a
                  href={whatsappLink("Oi! Quero falar sobre os meus dados (LGPD).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  WhatsApp de atendimento
                </a>
                .
              </p>
            </Bloco>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
