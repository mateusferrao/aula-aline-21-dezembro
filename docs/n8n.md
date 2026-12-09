# n8n · fluxos da aula 72h

Instância: `n8n.automato.pro`, projeto pessoal. Os dois fluxos estão **em rascunho (não publicados)**. Nenhum fluxo existente foi alterado.

| Fluxo | ID | Webhook | Estado |
|---|---|---|---|
| Aline · Aula 72h · Lead | `Gndh7BG9R9GZBnzU` | `POST /webhook/aline-72h-lead` | rascunho, testado |
| Aline · Aula 72h · Ticto | `EY7hZw1J7He1Yvsy` | `POST /webhook/aline-72h-ticto` | rascunho, testado |

Tabelas (Data Tables do n8n, no lugar da planilha do plano original):

| Tabela | ID | Uma linha por |
|---|---|---|
| Aline · Aula 72h · Leads | `rkrOWjwNjK2Po3n8` | lead do teste ou da lista de espera (chave: `event_id`) |
| Aline · Aula 72h · Compras | `MVYqtn8UaVN5el3t` | postback da Ticto da oferta da aula (compra, estorno, abandono, outro) |

Por que Data Tables: a planilha não existia, não precisa de credencial do Google e dá para testar de ponta a ponta. Exportar para planilha fica para depois, se precisar.

## Fluxo Lead

1. **Receber lead do site**: o site manda `text/plain` (sem preflight de CORS). CORS liberado só para `https://mateusferrao.github.io`. Quando o subdomínio definitivo existir, ele precisa entrar em `allowedOrigins`.
2. **Preparar dados** (Code): sempre devolve 1 item com `valido` e `motivo`.
   - Recusa com `corpo_invalido`, `robo` (campo-isca `website` preenchido), `nome`, `whatsapp`, `ddd`.
   - Celular com 10 dígitos ganha o 9.
   - Monta a origem legível, o dispositivo, `enviar_capi = !interno && !repetido` e o corpo da CAPI.
3. Inválido → **400** `{ok:false, motivo}`. O site descarta o lead (não adianta reenviar).
4. **Buscar event_id**. Já gravado → **200** `{ok:true, event_id, duplicado:true}`, sem gravar de novo e sem CAPI. Cobre a fila do site e o `sendBeacon`, que reenviam.
5. **Gravar lead** (upsert por `event_id`) → **200** `{ok:true, event_id}`.
6. **Enviar à Meta?** → **Lead na API de Conversões**, com o mesmo `event_id` do navegador. Dados com hash: `ph`, `fn`, `external_id`, `country`. Sem hash: `fbp`, `fbc`, IP e user agent. Aceita `test_event_code`. Erro da Meta não derruba o fluxo.

O site só dispara o `Lead` do navegador depois do `ok:true`. Qualquer outra resposta (404 de webhook não publicado, 5xx, timeout) põe o lead na fila do aparelho, que reenvia na próxima visita.

### Testes (pin data, nada gravado nas tabelas)

| Caso | Execução | Resultado |
|---|---|---|
| Lead válido do teste com UTM da Meta | 269776 | 200 ok, CAPI enviada |
| DDD 20 | 269778 | 400 `ddd` |
| Campo-isca preenchido | 269779 | 400 `robo` |
| Interno + beacon, telefone de 10 dígitos | 269780 | gravado com o 9, sem CAPI |
| `event_id` já gravado | 269781 | 200 duplicado, sem gravar e sem CAPI |

## Fluxo Ticto

1. **Receber postback da Ticto**: responde na hora.
2. **Configuração** (Set): `ticto_token`, `oferta_aula`, `oferta_gravacao`, `oferta_bump`, `posthog_key`, `posthog_host`. **Tudo vazio hoje.** Com o token vazio, o fluxo ignora todo postback. Esses valores ficam só no n8n e nunca vão para o git (o repositório é público).
3. **Ler pedido** (Code):
   - Token diferente ou oferta que não é da aula → 0 itens, o fluxo para.
   - Classifica o status em `compra`, `estorno`, `abandono` ou `outro`. O status bruto vai para `status_ticto` em toda linha.
   - Marca bump e gravação pelo código da oferta ou pelo nome do item.
   - Lê as UTMs de `url_params.query_params`, o valor em centavos e normaliza o telefone para `55 + DDD + 9…`.
   - `depois_do_fechamento`: compra da aula depois de 21/12, 19h30.
4. **Buscar lead pelo WhatsApp**: o lead mais recente com o mesmo número na tabela Leads.
5. **Juntar origem**: monta a linha com a origem do lead (canal, campanha, anúncio, perfil do teste) e as observações ("sem lead", "venda depois do fechamento").
6. **Gravar em Compras**.
7. **Compra da aula?** → **CompraPaga** na API de Conversões, `event_id = CompraPaga_<pedido>`. É um evento próprio: o `Purchase` continua vindo da Ticto, então não há venda contada duas vezes.
8. **Enviar ao PostHog?** (só com a chave preenchida) → `compra_paga`, `reembolso` ou `checkout_abandonado`, com `distinct_id = wa_55…`, o mesmo do `identify` do site.

### Testes (pin data, nada gravado nas tabelas)

| Caso | Execução | Resultado |
|---|---|---|
| Compra com bump, telefone sem o 9, código da oferta em minúsculas | 269930 | bump marcado, 9 incluído, lead cruzado, CompraPaga + `compra_paga` |
| Estorno (`Refunded`), sem lead | 269937 | linha "sem lead", sem CAPI, `reembolso` no PostHog |
| Abandono, sem chave do PostHog | 269948 | só a linha |
| Outra oferta (R$497 da Academy) | 269949 | ignorado no Ler pedido |
| Token errado | 269950 | ignorado no Ler pedido |
| Compra depois das 19h30 de 21/12 | 269951 | `depois_do_fechamento` e aviso na observação |

## Antes de publicar

**Fluxo Lead**
1. Criar a credencial **`Meta CAPI · Aline`** (tipo Query Auth, nome do parâmetro `access_token`, valor = token da API de Conversões do pixel `2630327520757105`) e escolher no nó da CAPI.
2. Mandar um lead de teste com `test_event_code` e conferir no Gerenciador de Eventos.
3. Publicar. Até lá, quem entrar na lista de espera fica na fila do próprio aparelho.

**Fluxo Ticto**
1. Preencher o nó **Configuração**: token do webhook, códigos das ofertas (aula, gravação, bump) e chave `phc_` do PostHog.
2. Usar a mesma credencial `Meta CAPI · Aline` no nó da CompraPaga.
3. Cadastrar o webhook na Ticto com os eventos de pagamento aprovado, reembolso, chargeback e abandono.
4. Fazer uma compra-teste (e um Pix gerado e não pago) e conferir o `status_ticto` que chegou. As listas de status do código vieram do fluxo `TT · Ticto compra` e **nunca foram vistas num payload real** da aula.
5. Publicar.

Fora do escopo até ter número e credencial: alerta por WhatsApp de venda depois do fechamento (hoje vai na coluna `observacao`) e recuperação de carrinho da aula.
