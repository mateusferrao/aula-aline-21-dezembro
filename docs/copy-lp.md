# Copy da LP · 72 Horas Depois

O texto completo está nos componentes (`components/lp/*.tsx`). Este documento registra o que cada dobra diz, por que diz e as alternativas para testar.

**Diagnóstico B:** o rascunho da Aline já tinha voz e ângulo. O trabalho foi restaurar essa voz (primeira pessoa, frases curtas, perguntas diretas à colega) e aprofundar a dor. A estrutura dela ficou. O que não tinha fonte virou `[NEED]`, sem número nem promessa inventada.

**Ângulo:** os concorrentes que mais anunciam (pesquisa de 09/12 na Biblioteca de Anúncios) vendem o **minuto zero**. Nenhum fala da paciente que chega **tarde** ou que vem de **outra profissional**. É esse o eixo da página.

## Dobras

| # | Dobra | O que diz | Por quê |
|---|---|---|---|
| — | Barra do topo | "Aula fechada para profissionais da estética · 21/12 às 20h · R$ 67", contador real até a abertura ou o fechamento | Preço e data visíveis antes de rolar, como nas 4 LPs pesquisadas. O contador tem prazo real |
| 1 | Hero | Pré: "Uma paciente com a circulação comprometida, sinais de necrose e apenas sete dias até o casamento da filha." H1: "Se essa paciente chegasse hoje à sua clínica, você saberia *conduzir o caso?*" Subtítulo com estudo de caso real e as três especialistas. 5 bullets. CTA "Quero me preparar para essa situação" | A cena vem antes da pergunta: a leitora se coloca no lugar antes de ser perguntada. A pergunta fica aberta, sem prometer resultado |
| 2 | Dor | "Você pode escolher quando estudar uma intercorrência. Mas não pode escolher quando uma vai acontecer." Cinco falas entre aspas. Cena "Amanhã, 9h da manhã" com a paciente de outra profissional | Falas no idioma da profissional, não no do especialista. "E não foi com você" muda a dor de culpa para responsabilidade |
| 3 | História | "Ela queria conseguir passar uma maquiagem no casamento da própria filha." Linha do tempo 72h · ~4 dias · 7 dias, sem o desfecho | Curiosidade: o desfecho só na aula (também no bullet do hero) |
| 4 | Especialistas | "Esse caso não foi decidido sozinho. Foi decidido em três." Três cards com foto, credencial e papel | Responde ao medo de estar sozinha (padrão NEXTEC), sem citar concorrente |
| 5 | Conteúdo | "Se eu te mostrasse só o antes e o depois, você perderia a parte mais importante desse caso." Seis blocos descritivos | Sem conduta nem remédio na página `[NEED: Aline valida o roteiro]` |
| 6 | Objeção | "Aline, mas eu já fiz um curso de intercorrências." Quatro perguntas. "O problema não está em você." Frase-chave: "Um guia ensina o protocolo. Aqui você vê a decisão, dia a dia, num caso que chegou tarde." | Responde por que uma aula ao vivo custa o mesmo R$67 que o guia em PDF líder, sem citar ninguém |
| 7 | Para quem | "Se pelo menos 2 destes itens descrevem a sua rotina, esta aula é para você." Lista do "é" e do "não é" | Deixa a própria leitora se qualificar |
| 8 | Dossiê | "Você recebe o protocolo usado nessa paciente, por escrito." | Cobre quem quer material para consultar depois `[NEED: Aline valida o Dossiê]` |
| 9 | Autoridade | Texto da Aline em primeira pessoa, "Por trás de cada procedimento existe uma pessoa, uma família, uma história e uma expectativa." | Mantido do rascunho, só enxugado `[NEED: números]` |
| 10 | Provas | Prints de alunas (`depoimento-1..12`) | O 13 ficou fora porque fala de ganho financeiro |
| 11 | Oferta | "Quanto vale estudar uma intercorrência *antes* de precisar lidar com uma?" Pilha **sem valor riscado**, R$67, 3 passos de acesso. CTA "Sim, quero garantir minha vaga". Aparece duas vezes | Sem "de R$X por" inventado. Os 3 passos tiram a dúvida de "como eu entro" |
| 12 | FAQ | Horário, gravação, tira-dúvidas, iniciante, garantia, onde assistir, pagamento | Certificado e duração ficam fora até a Aline responder |
| 13 | Fechamento | "Qual é o melhor momento para estudar uma intercorrência? *Antes que ela aconteça.*" "Te espero às 20h." | Fecha na voz da Aline, com assinatura |
| — | Rodapé | Aviso legal de curso livre `[NEED texto]`, CNPJ `[NEED]`, política de privacidade | |

Fases da página (`lib/evento.ts`): antes de 11/12, lista de espera no mesmo formulário; de 11/12 até 21/12 às 19h30, venda; depois, "inscrições encerradas" com WhatsApp.

## Alternativas para testar

**H1**
1. *(no ar)* Se essa paciente chegasse hoje à sua clínica, você saberia conduzir o caso?
2. Ela chegou 72 horas depois, com necrose, sete dias antes do casamento da filha. O que você faria?
3. Todo curso ensina os primeiros minutos. Esta paciente chegou três dias depois.

**CTA principal**
1. *(no ar)* Quero me preparar para essa situação
2. Quero estudar esse caso
3. Quero ver como o caso foi conduzido

**Título da oferta**
1. *(no ar)* Quanto vale estudar uma intercorrência antes de precisar lidar com uma?
2. Uma aula, um caso real, três especialistas. R$ 67.
3. O caso inteiro, dia a dia, por menos que o custo de uma seringa `[NEED: confirmar que a comparação vale para o público]`

## Anúncios

Formato que escala na Biblioteca: pergunta, 3 ou 4 itens, preço e data no texto. Sem foto de lesão, sem nome de remédio.

**1. Preparo**
> Se essa paciente chegasse hoje à sua clínica, você saberia conduzir?
> Ela fez uma rinomodelação. Chegou mais de 72 horas depois, com sinais de necrose. O casamento da filha era em 7 dias.
> Na aula ao vivo do dia 21/12, às 20h, eu e a equipe que conduziu o caso mostramos:
> ✔ a evolução registrada, dia a dia
> ✔ as decisões de cada etapa
> ✔ o desfecho
> Inscrição: R$ 67. Inscrições até 21/12 às 19h30.

**2. Contraste**
> Todo mundo ensina os primeiros 5 minutos de uma intercorrência.
> Esta paciente chegou 72 horas depois.
> E não tinha feito o procedimento com a profissional que a recebeu.
> Aula ao vivo, 21/12 às 20h, com a Dra. Aline Filgueiras, a Dra. Alexandra Alcântara e a Dra. Carolina Peron. R$ 67.

**3. Cena**
> Dia 3. A paciente manda a foto. A pele do nariz mudou de cor.
> O casamento da filha é em 7 dias.
> Esse caso aconteceu. Na aula do dia 21/12, às 20h, você vê como ele foi conduzido, do primeiro atendimento ao desfecho.
> R$ 67 · aula fechada para profissionais da estética.

**4. Não decidir sozinha**
> Quando uma intercorrência chega tarde, o pior lugar para estar é sozinha.
> Neste caso, três profissionais dividiram a avaliação, o ultrassom e cada decisão.
> Aula ao vivo, 21/12 às 20h. Inclui o Dossiê do Caso, por escrito. R$ 67.

A frase "eu e a equipe" (anúncio 1) e os nomes das três (anúncio 2) dependem de confirmar que Alexandra e Carolina participam da transmissão `[NEED]`.

## Autoteste de vícios de IA

- Sem "Imagine…", "Descubra…", "Transforme…", "jornada", "desbloquear".
- Sem travessão em títulos e CTAs.
- Sem série de "não é X, é Y". A única oposição usada ("Um guia ensina o protocolo. Aqui você vê a decisão") está isolada.
- Perguntas em sequência só na dobra da objeção, onde a fala pede isso.
- Sem número inventado. Os números de autoridade estão marcados para a Aline confirmar.
