# Pendências · aula Caso Aberto

Estado em 10/12/2026. Site no ar em https://mateusferrao.github.io/aula-aline-21-dezembro/. Vendas abertas desde 10/12, sem lista de espera. **Sem o link do checkout, todo botão mostra "Inscrições em breve".**

## Bloqueiam a venda (agora)

- [ ] **Checkout da Ticto** de R$67: link em `NEXT_PUBLIC_CHECKOUT_URL`. Sem ele, o botão mostra "Em breve".
- [ ] **Pixel e CAPI no Tictools** da oferta da aula (`Purchase`).
- [ ] **Bump** do Protocolo de Resgate Vascular (R$29,90) na oferta.
- [ ] **Redirect pós-compra** para `/obrigado/`.
- [ ] **Link do grupo** da aula em `NEXT_PUBLIC_GRUPO_URL`.
- [ ] **Parcelamento** que a Ticto vai oferecer (a página não cita parcelas até isso estar definido).

## n8n (ver `docs/n8n.md`)

- [ ] Token da API de Conversões do pixel `2630327520757105` → credencial `Meta CAPI · Aline`.
- [ ] Publicar o fluxo Lead (só com o ok do Mateus). Até lá, os leads do teste ficam na fila do aparelho.
- [ ] Token do webhook da Ticto e códigos das ofertas (aula, gravação, bump) no nó Configuração do fluxo Ticto.
- [ ] Webhook cadastrado na Ticto + compra-teste, reembolso-teste e Pix gerado e não pago, para confirmar os nomes de status.
- [ ] Publicar o fluxo Ticto.
- [ ] Decidir: alerta por WhatsApp de venda depois do fechamento (número e credencial) e recuperação de carrinho da aula (templates).

## Rastreamento

- [ ] Chave `phc_` do PostHog (de qual conta?) em `NEXT_PUBLIC_POSTHOG_KEY` e no fluxo Ticto.
- [ ] ID do Clarity em `NEXT_PUBLIC_CLARITY_ID`.
- [ ] Teste num celular real com as chaves: PostHog Live Events, Clarity, `test_event_code`.
- [ ] Padrão de URL da UTMify nos anúncios (ver `docs/RASTREAMENTO.md`).
- [ ] Responsável por **desativar a oferta na Ticto às 19h30 de 21/12**.

## Domínio

- [ ] Subdomínio definitivo, DNS e arquivo `CNAME`. Depois, incluir o domínio em `allowedOrigins` do fluxo Lead e em `lib/site.ts`.

## Conteúdo que a Aline valida

- [ ] Roteiro dos 6 blocos de "O que vamos estudar" (`components/lp/Conteudo.tsx`).
- [ ] Dossiê do Caso: conteúdo e nome.
- [ ] Números da autoridade (11+ anos, 1.000+ alunas).
- [ ] Nomes **Caso Aberto** (aula) e **Método Sangue-Frio** (o que ela ensina): aprovação da Aline e consulta ao INPI.
- [ ] Duração da aula e se há certificado (fora da página até a resposta).
- [ ] Texto da Garantia de Presença.
- [ ] Aviso legal de curso livre e CNPJ ou razão social para o rodapé.
- [ ] Plataforma da transmissão e canal de envio do link da sala (WhatsApp, e-mail ou os dois).

## Especialistas

- [x] Fotos da Dra. Alexandra e da Dra. Carolina (enviadas em 09/12). A da Carolina foi recortada de um cartaz de evento.
- [ ] Confirmar que a foto sem nome é mesmo a da Dra. Alexandra (encaixada por eliminação).
- [ ] Autorização de uso de imagem das duas.
- [ ] As duas participam da transmissão ao vivo? A frase final da seção de especialistas depende disso.
- [ ] Pós da Alexandra: confirmar que ela é aluna da pós.

## Mídia

- [ ] Vídeo da Alexandra contando como recebeu a paciente (sem o desfecho).
- [ ] VSL (opcional).
- [ ] Consentimento da paciente para o uso do caso na aula.

## Gravação (upsell)

- [ ] Flow da Ticto: preço (sugestão R$27 a R$37) e prazo de acesso.
- [ ] Decidir se a condição do módulo de R$497 vale para quem assistir só a gravação.

## Rede desta sessão de trabalho

Foram liberados no ambiente Default `www.facebook.com`, `static.xx.fbcdn.net`, `l.facebook.com` e os domínios das LPs pesquisadas. Podem ser removidos.
