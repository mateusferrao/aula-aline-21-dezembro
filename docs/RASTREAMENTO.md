# Rastreamento · aula 72h

Modelo: o rastreamento da amarsaber, adaptado à Ticto e ao Next. Este documento descreve o que está **no código hoje**. Onde algo ainda depende de ID ou acesso, aparece `[NEED]`.

## Quem faz o quê

| Ferramenta | Para que serve | Estado |
|---|---|---|
| Meta Pixel `2630327520757105` | Otimizar campanha e montar públicos | ligado |
| Ticto (Pixel e CAPI no Tictools) | `InitiateCheckout` e `Purchase` | `[NEED]` configurar na oferta da aula |
| n8n | `Lead` e `CompraPaga` pela API de Conversões, tabelas de leads e compras, eventos de servidor no PostHog | rascunho, ver `docs/n8n.md` |
| UTMify | Venda paga por campanha e anúncio. **A verba se decide por ela** | ligado |
| PostHog | Funis, origem e onde a pessoa parou | `[NEED]` chave `phc_` |
| Clarity | Gravações, mapa de calor, clique de raiva | `[NEED]` ID do projeto |
| TictoEcho | Repassa UTM e `fbclid` para o link do checkout | ligado |

Sem ID, o script daquela ferramenta não carrega e nada quebra. Os IDs públicos ficam em `.env.production`. Segredos (token da CAPI, token da Ticto) ficam só no n8n.

## Arquivos

- `public/js/tracking.js`: carrega Pixel, PostHog e Clarity, lê a origem, escuta cliques por atributo (`data-cta`, `data-checkout`, `data-grupo`, `data-secao`) e expõe `window.aline`.
- `lib/aline.ts`: a ponte do React com `window.aline`. Chamadas feitas antes do script carregar entram numa fila e não se perdem.
- `lib/lead.ts`: máscara e validação do WhatsApp, envio ao n8n com nova tentativa, fila no aparelho.
- `components/tracking/Scripts.tsx`: injeta tudo no `<head>`.

Entre `/`, `/teste/` e `/obrigado/` a troca é por link comum (carga completa). Assim o `PageView` não duplica nem some.

## Origem do visitante

Padrão de URL dos anúncios (o da UTMify):

```
utm_source=FB&utm_campaign={{campaign.name}}|{{campaign.id}}&utm_medium={{adset.name}}|{{adset.id}}&utm_content={{ad.name}}|{{ad.id}}&utm_term={{placement}}
```

- Campos calculados: `canal`, `campanha`/`campanha_id`, `conjunto`/`conjunto_id`, `anuncio`/`anuncio_id`, `posicionamento`, `tem_fbclid`, mais as `utm_*` brutas, `referrer` e `landing`.
- `+` vira espaço; macro não substituída (`{{...}}`) vira vazio.
- **Último toque não direto, por 7 dias.** Visita direta não apaga a origem. A volta do checkout da Ticto também não conta como origem nova.
- **Primeiro toque** guardado uma vez (90 dias) em `primeiro_canal`, `primeira_campanha`…
- No domínio `alinefilgueiras.com.br` a origem vai em cookie do domínio-pai, para valer entre subdomínios. No GitHub Pages fica no próprio domínio.
- `pagina = lp | teste` vai em todo evento. LP × teste se comparam por **custo por compra** na UTMify, com `utm_campaign` separado.

## Eventos

| Evento (PostHog) | Quando | Meta |
|---|---|---|
| `$pageview`, `$pageleave` | automáticos | `PageView` |
| `lp_secao_vista` | seção 1 s no meio da tela | |
| `lp_engajado` | 30 s com a aba visível | `EngagedVisit` |
| `lp_faq_aberto` | abriu uma pergunta | |
| `lp_contador_visto` | contador apareceu | |
| `lp_cta_clique` | botão que rola até a oferta | |
| `lp_oferta_vista` | 30% de `#oferta` na tela | `ViewContent` (R$67, `aula-72h`) |
| `lp_checkout` | clique no link da Ticto | `ClickCheckout` |
| `whatsapp_clique` | clique no WhatsApp | `Contact` |
| `lp_espera_aberta` | abriu o formulário da lista de espera (fase `pre`) | |
| `lp_teste_inicio`, `lp_teste_pergunta_vista`, `lp_teste_resposta`, `lp_teste_voltar` | teste | `QuizStart` na 1ª resposta |
| `lp_teste_gate_vista` | tela de nome e WhatsApp | `QuizGate` |
| `lp_form_inicio`, `lp_form_erro`, `lp_form_abandono` | formulário | |
| `lp_lead` + `identify('wa_55…')` | **só depois do `ok:true` do n8n** | `Lead`, mesmo `event_id` no navegador e na CAPI |
| `lp_lead_falha` | n8n não confirmou (só `motivo`, sem dado pessoal) | |
| `lp_teste_resultado`, `lp_teste_refazer` | resultado do teste | |
| `lp_compra_confirmada` | `/obrigado/` | |
| `lp_grupo_clique` | botão do grupo | `GroupClick` |
| `compra_paga`, `reembolso`, `checkout_abandonado` | n8n, a partir do postback da Ticto | `CompraPaga` (CAPI) |

**Não implementado** (não existe hoje na página): eventos de vídeo, porque ainda não há VSL; eventos de upsell, porque a gravação será vendida no Flow da Ticto, fora do nosso site.

## Proteções

1. **Lead não se perde.** Se o n8n não confirmar, o lead vai para a fila do aparelho e é reenviado na próxima visita e no `pagehide`. Só um 400 `{ok:false}` do nosso fluxo descarta (dado inválido). Webhook não publicado (404), 5xx e timeout vão para a fila.
2. **Lead não duplica.** O n8n deduplica por `event_id`. O mesmo WhatsApp no mesmo navegador não gera um 2º `Lead`.
3. **Tráfego interno:** `?interno=1` desliga Meta, PostHog e Clarity naquele navegador. O lead ainda grava, marcado `interno`, e não vai à CAPI. `?interno=0` religa.
4. **Compra paga:** a `CompraPaga` sai do n8n só para pagamento aprovado da oferta da aula. Se a Ticto contar Pix gerado como `Purchase` (não sei, falta testar), otimizar na conversão personalizada "Compra paga".
5. **Venda depois das 19h30 de 21/12:** a página fecha sozinha, mas o link da Ticto continua vivo. **Alguém precisa desativar a oferta na Ticto às 19h30.** O n8n marca a venda que passar.

## Testes

- Suíte Playwright (fora do repositório) interceptando Meta, PostHog, Clarity e o webhook: 47/47, incluindo 404 → fila e 400 → descarte.
- Site publicado conferido em 09/12 no celular: `/`, `/teste/` e `/obrigado/` respondem 200, sem imagem quebrada, `window.aline` e `fbq` carregados.
- Falta conferir num celular de verdade com as chaves reais: PostHog Live Events, Clarity e o `test_event_code` no Gerenciador de Eventos.

## Links e públicos

Links com UTM para canais próprios (bio, stories, grupo, e-mail), sempre com `utm_campaign=aula_72h`:

```
?utm_source=instagram&utm_medium=bio&utm_campaign=aula_72h
?utm_source=instagram&utm_medium=stories&utm_campaign=aula_72h
?utm_source=whatsapp&utm_medium=grupo&utm_campaign=aula_72h
?utm_source=email&utm_medium=lista&utm_campaign=aula_72h
```

Para o teste, o mesmo com `/teste/` antes do `?`.

Públicos na Meta:
- `ViewContent` sem `Purchase` (7 dias);
- `ClickCheckout` sem `Purchase` (3 dias);
- `QuizStart` sem `QuizGate`;
- `QuizGate` sem `Lead`;
- `Lead` sem `Purchase`, separado por `content_category` (perfil do teste);
- `EngagedVisit`.
