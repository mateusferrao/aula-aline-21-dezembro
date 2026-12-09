// Teste "Você saberia conduzir?" (/teste/): perguntas, pontuação e perfis.
// As 3 perguntas de decisão NÃO têm gabarito: a página não afirma conduta clínica sem validação da Aline.
// Elas medem o quanto a pessoa se sente preparada, e a conduta da equipe fica para a aula.

export type Opcao = { id: string; texto: string; pontos: number };
export type Pergunta = { id: string; bloco: "perfil" | "experiencia" | "decisao"; titulo: string; ajuda?: string; opcoes: Opcao[] };

export const PERGUNTAS: Pergunta[] = [
  {
    id: "area",
    bloco: "perfil",
    titulo: "Qual é a sua área?",
    opcoes: [
      { id: "biomedicina", texto: "Biomedicina", pontos: 0 },
      { id: "odontologia", texto: "Odontologia", pontos: 0 },
      { id: "enfermagem", texto: "Enfermagem", pontos: 0 },
      { id: "farmacia", texto: "Farmácia", pontos: 0 },
      { id: "medicina", texto: "Medicina", pontos: 0 },
      { id: "estetica", texto: "Estética e cosmetologia", pontos: 0 },
      { id: "outra", texto: "Outra área", pontos: 0 },
    ],
  },
  {
    id: "tempo",
    bloco: "perfil",
    titulo: "Há quanto tempo você faz preenchimento na face?",
    opcoes: [
      { id: "ainda_nao", texto: "Ainda não faço", pontos: 0 },
      { id: "menos_1", texto: "Menos de 1 ano", pontos: 1 },
      { id: "1_3", texto: "De 1 a 3 anos", pontos: 2 },
      { id: "mais_3", texto: "Mais de 3 anos", pontos: 3 },
    ],
  },
  {
    id: "ja_teve",
    bloco: "experiencia",
    titulo: "Você já teve uma intercorrência vascular com paciente sua?",
    opcoes: [
      { id: "nunca", texto: "Nunca tive", pontos: 0 },
      { id: "suspeita", texto: "Tive uma suspeita e resolvi no início", pontos: 2 },
      { id: "grave", texto: "Já tive um caso que evoluiu", pontos: 3 },
      { id: "prefiro", texto: "Prefiro não responder", pontos: 1 },
    ],
  },
  {
    id: "outra_prof",
    bloco: "experiencia",
    titulo: "Você já recebeu uma paciente com intercorrência de outra profissional?",
    opcoes: [
      { id: "sim", texto: "Sim, já recebi", pontos: 3 },
      { id: "nao_medo", texto: "Não, e tenho medo de que aconteça", pontos: 0 },
      { id: "nao", texto: "Não, nunca pensei nisso", pontos: 0 },
    ],
  },
  {
    id: "decisao_chegada",
    bloco: "decisao",
    titulo: "Dia 3. A paciente chega com dor, a pele do nariz mudou de cor, e o preenchimento foi há mais de 72 horas. O que você faz primeiro?",
    ajuda: "Não existe resposta certa aqui. A conduta da equipe é revelada na aula.",
    opcoes: [
      { id: "conduzo", texto: "Avalio e começo a conduzir na hora", pontos: 3 },
      { id: "chamo", texto: "Chamo alguém mais experiente antes de decidir", pontos: 2 },
      { id: "encaminho", texto: "Encaminho para outro serviço", pontos: 1 },
      { id: "nao_sei", texto: "Sinceramente, não sei", pontos: 0 },
    ],
  },
  {
    id: "decisao_ultrassom",
    bloco: "decisao",
    titulo: "A equipe precisa enxergar o que está acontecendo por dentro da região. Você teria a quem recorrer com ultrassom?",
    ajuda: "No caso real, uma especialista veio do Rio de Janeiro com o aparelho.",
    opcoes: [
      { id: "sim", texto: "Sim, tenho a quem chamar", pontos: 3 },
      { id: "talvez", texto: "Talvez, teria que procurar", pontos: 1 },
      { id: "nao", texto: "Não teria", pontos: 0 },
    ],
  },
  {
    id: "decisao_necrose",
    bloco: "decisao",
    titulo: "A circulação voltou, mas a necrose já está instalada e o casamento da filha é em poucos dias. Você saberia o que fazer a seguir?",
    ajuda: "O que foi feito, dia a dia, está no Dossiê do Caso.",
    opcoes: [
      { id: "sim", texto: "Sim, saberia conduzir", pontos: 3 },
      { id: "em_parte", texto: "Em parte, teria dúvidas", pontos: 1 },
      { id: "nao", texto: "Não saberia", pontos: 0 },
    ],
  },
];

export type PerfilId = "sozinha" | "teoria" | "experiente";
export type Perfil = { id: PerfilId; eyebrow: string; titulo: string; texto: string[]; ofertaTitulo: string };

export const PERFIS: Record<PerfilId, Perfil> = {
  sozinha: {
    id: "sozinha",
    eyebrow: "Seu resultado",
    titulo: "Se essa paciente chegasse amanhã, você estaria decidindo sozinha.",
    texto: [
      "Pelas suas respostas, uma intercorrência que chega tarde ainda é território desconhecido para você. E isso é mais comum do que parece: a maioria dos cursos ensina os primeiros minutos, não o dia 3.",
      "O melhor momento para estudar uma intercorrência é antes que ela aconteça. Na aula, você acompanha um caso real do começo ao fim, com o raciocínio de quem conduziu.",
    ],
    ofertaTitulo: "Estude esse caso antes de precisar dele",
  },
  teoria: {
    id: "teoria",
    eyebrow: "Seu resultado",
    titulo: "Você conhece o protocolo. O que falta é ver a decisão.",
    texto: [
      "Você tem base, mas algumas respostas mostram dúvida justamente no que vem depois do minuto zero: quem chamar, o que fazer quando a circulação volta e ainda há uma necrose para tratar.",
      "É isso que a aula mostra: a evolução registrada dia a dia e as decisões de três profissionais num caso que chegou com mais de 72 horas.",
    ],
    ofertaTitulo: "Veja a decisão, dia a dia",
  },
  experiente: {
    id: "experiente",
    eyebrow: "Seu resultado",
    titulo: "Você tem experiência. Este caso testa o que vem depois do minuto zero.",
    texto: [
      "Pelas suas respostas, você já atende com segurança e não foge de uma intercorrência. Este caso é para quem quer comparar o próprio raciocínio com o de uma equipe num cenário que pouca gente viu: a paciente que chega tarde, já com necrose.",
      "Na aula, você confere cada decisão com os registros da evolução e leva o Dossiê do Caso por escrito.",
    ],
    ofertaTitulo: "Compare o seu raciocínio com o da equipe",
  },
};

export const PONTOS_MAX = PERGUNTAS.reduce((s, p) => s + Math.max(...p.opcoes.map((o) => o.pontos)), 0);

export function pontuar(respostas: Record<string, string>) {
  return PERGUNTAS.reduce((s, p) => s + (p.opcoes.find((o) => o.id === respostas[p.id])?.pontos ?? 0), 0);
}

// Cortes em terços da pontuação máxima (18): até 6 = sozinha, até 12 = teoria, acima = experiente.
export function perfilPor(pontos: number): PerfilId {
  if (pontos <= PONTOS_MAX / 3) return "sozinha";
  if (pontos <= (PONTOS_MAX * 2) / 3) return "teoria";
  return "experiente";
}

export const CHAVE_TESTE = "al_teste";
export type EstadoSalvo = { respostas: Record<string, string>; pontos: number; perfil: PerfilId; em: string };
