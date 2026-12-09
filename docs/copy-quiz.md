# Copy do teste (`/teste/`) · 72 Horas Depois

Perguntas, pontos e perfis ficam em `lib/teste.ts`. A tela fica em `components/teste/Teste.tsx`.

**Para que serve:** nenhum dos concorrentes pesquisados usa quiz. O `/teste/` é um teste nosso contra a LP, comparado por **custo por compra** na UTMify (com `utm_campaign` separado). O teste também captura nome e WhatsApp antes do resultado. Isso dá público de remarketing e liga a compra ao anúncio pelo WhatsApp.

## Abertura

- Rótulo: "Teste · 2 minutos".
- H1: "Uma paciente chega 72 horas depois de uma rinomodelação. Você saberia conduzir?"

## Perguntas

| # | Bloco | Pergunta | Notas |
|---|---|---|---|
| 1 | perfil | Qual é a sua área? | Não pontua. Segmenta |
| 2 | perfil | Há quanto tempo você faz preenchimento na face? | 0 a 3 pontos |
| 3 | experiência | Você já teve uma intercorrência vascular com paciente sua? | Tem "Prefiro não responder" |
| 4 | experiência | Você já recebeu uma paciente com intercorrência de outra profissional? | A opção "Não, e tenho medo de que aconteça" nomeia a dor |
| 5 | decisão | Dia 3. A paciente chega com dor, a pele do nariz mudou de cor, e o preenchimento foi há mais de 72 horas. O que você faz primeiro? | Ajuda: "Não existe resposta certa aqui. A conduta da equipe é revelada na aula." |
| 6 | decisão | A equipe precisa enxergar o que está acontecendo por dentro da região. Você teria a quem recorrer com ultrassom? | Prepara a entrada da Dra. Carolina |
| 7 | decisão | A circulação voltou, mas a necrose já está instalada e o casamento da filha é em poucos dias. Você saberia o que fazer a seguir? | Ajuda: "O que foi feito, dia a dia, está no Dossiê do Caso." |

**Sem gabarito.** As perguntas de decisão medem segurança, não acerto. Assim o teste não afirma conduta clínica sem validação da Aline, e a resposta fica para a aula.

## Liberação do resultado

Nome e WhatsApp (máscara e validação de DDD), campo-isca escondido contra robô e aviso de consentimento. O lead vai ao n8n. Se o n8n não confirmar, a pessoa vê o resultado mesmo assim e o lead fica na fila do aparelho.

## Perfis

Pontuação dividida em terços do máximo (`perfilPor`).

| Perfil | Título do resultado | Título da oferta |
|---|---|---|
| `sozinha` (até 1/3) | Se essa paciente chegasse amanhã, você estaria decidindo sozinha. | Estude esse caso antes de precisar dele |
| `teoria` (até 2/3) | Você conhece o protocolo. O que falta é ver a decisão. | Veja a decisão, dia a dia |
| `experiente` (acima) | Você tem experiência. Este caso testa o que vem depois do minuto zero. | Compare o seu raciocínio com o da equipe |

Cada perfil tem dois parágrafos próprios. Depois vem a LP compacta (história, especialistas, oferta, FAQ). O perfil vai para o PostHog, para a tabela de leads e como `content_category` do `Lead` na Meta, para montar público por perfil.

## Alternativas

**H1 da abertura**
1. *(no ar)* Uma paciente chega 72 horas depois de uma rinomodelação. Você saberia conduzir?
2. Dia 3 depois de uma rinomodelação. A paciente está na sua frente. Faça o teste.
3. Você estaria pronta para a paciente que chega tarde? 7 perguntas, 2 minutos.

**Botão de liberar o resultado**
1. Ver meu resultado
2. Liberar meu resultado
3. Quero ver meu perfil

**Título do perfil `sozinha`**
1. *(no ar)* Se essa paciente chegasse amanhã, você estaria decidindo sozinha.
2. Hoje, você atenderia esse caso sem ninguém do lado.

## Autoteste de vícios de IA

- Perguntas no idioma da clínica ("a pele do nariz mudou de cor"), sem jargão de marketing.
- Resultado sem elogio vazio e sem diagnóstico de valor pessoal. Cada perfil termina na aula, não num adjetivo.
- Sem promessa de resultado e sem nome de remédio.
