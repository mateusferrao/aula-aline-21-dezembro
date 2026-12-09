"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/ui/LeadForm";
import { track } from "@/lib/aline";
import {
  CHAVE_TESTE,
  PERFIS,
  PERGUNTAS,
  perfilPor,
  pontuar,
  type EstadoSalvo,
  type PerfilId,
} from "@/lib/teste";

// Relógio fora do componente: só é chamado em handlers e efeitos.
const ms = () => Date.now();

type Tela = "carregando" | "intro" | "pergunta" | "gate" | "resultado";

function salvar(e: EstadoSalvo | null) {
  try {
    if (e) localStorage.setItem(CHAVE_TESTE, JSON.stringify(e));
    else localStorage.removeItem(CHAVE_TESTE);
  } catch {
    /* aba anônima */
  }
}

// Teste com estados numa página só (sem troca de rota). O voltar do celular volta uma pergunta (history.pushState).
// Eventos: docs/RASTREAMENTO.md, seção do teste.
export function Teste({ onResultado }: { onResultado: (perfil: PerfilId | null) => void }) {
  const [tela, setTela] = useState<Tela>("carregando");
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [perfil, setPerfil] = useState<PerfilId | null>(null);
  const inicioTeste = useRef(0);
  const inicioPergunta = useRef(0);
  const vistas = useRef(new Set<string>());
  const iniciou = useRef(false);
  const topo = useRef<HTMLDivElement>(null);

  // Quem já fez o teste e deixou o contato vê o resultado direto.
  useEffect(() => {
    const restaurar = () => {
      let salvo: EstadoSalvo | null = null;
      try {
        salvo = JSON.parse(localStorage.getItem(CHAVE_TESTE) || "null");
      } catch {
        salvo = null;
      }
      if (salvo?.perfil && PERFIS[salvo.perfil]) {
        setRespostas(salvo.respostas);
        setPerfil(salvo.perfil);
        setTela("resultado");
        onResultado(salvo.perfil);
        track.sessao({ teste_etapa: "resultado", teste_respondidas: PERGUNTAS.length });
        track.capture("lp_teste_resultado", { perfil: salvo.perfil, pontos: salvo.pontos, salvo: true, etapa: "conversao" });
        track.stage("viu_resultado");
      } else {
        setTela("intro");
      }
    };
    restaurar();
  }, [onResultado]);

  // Pergunta na tela: evento de visualização e entrada no histórico do navegador.
  useEffect(() => {
    if (tela !== "pergunta") return;
    const p = PERGUNTAS[indice];
    const revisita = vistas.current.has(p.id);
    vistas.current.add(p.id);
    inicioPergunta.current = ms();
    track.capture("lp_teste_pergunta_vista", { pergunta_id: p.id, pergunta_n: indice + 1, revisita, etapa: "engajamento" });
    track.sessao({ teste_etapa: `pergunta_${indice + 1}`, teste_respondidas: Object.keys(respostas).length });
    topo.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só ao trocar de pergunta
  }, [tela, indice]);

  // Voltar do celular/navegador: volta uma pergunta em vez de sair da página.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const estado = e.state as { q?: number; inicio?: boolean } | null;
      const q = estado?.q;
      // Já no resultado: as entradas das perguntas (e a de abertura do teste) não servem mais;
      // segue voltando até sair do teste.
      if (tela === "resultado" && (typeof q === "number" || estado?.inicio)) {
        history.back();
        return;
      }
      if (tela === "pergunta" || tela === "gate") {
        const alvo = typeof q === "number" ? q : -1;
        track.capture("lp_teste_voltar", { de: tela === "gate" ? "gate" : PERGUNTAS[indice].id, via: "navegador", etapa: "engajamento" });
        if (alvo < 0) setTela("intro");
        else {
          setIndice(alvo);
          setTela("pergunta");
        }
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [tela, indice]);

  function comecar() {
    inicioTeste.current = ms();
    history.replaceState({ inicio: true }, "");
    history.pushState({ q: 0 }, "");
    setIndice(0);
    setTela("pergunta");
  }

  function responder(opcaoId: string) {
    const p = PERGUNTAS[indice];
    const novas = { ...respostas, [p.id]: opcaoId };
    setRespostas(novas);
    if (!iniciou.current) {
      iniciou.current = true;
      if (!inicioTeste.current) inicioTeste.current = ms();
      track.capture("lp_teste_inicio", { etapa: "engajamento" });
      track.meta("QuizStart", {}, true);
      track.stage("iniciou_teste");
    }
    track.capture("lp_teste_resposta", {
      pergunta_id: p.id,
      pergunta_n: indice + 1,
      resposta_id: opcaoId,
      segundos_na_pergunta: Math.round((ms() - inicioPergunta.current) / 1000),
      etapa: "engajamento",
    });
    if (indice + 1 === Math.ceil(PERGUNTAS.length / 2)) track.stage("metade_teste");

    if (indice + 1 < PERGUNTAS.length) {
      history.pushState({ q: indice + 1 }, "");
      setIndice(indice + 1);
    } else {
      history.pushState({ q: PERGUNTAS.length }, "");
      setTela("gate");
      track.sessao({ teste_etapa: "gate", teste_respondidas: PERGUNTAS.length });
      track.capture("lp_teste_gate_vista", {
        segundos_no_teste: Math.round((ms() - inicioTeste.current) / 1000),
        etapa: "intencao",
      });
      track.meta("QuizGate", {}, true);
      topo.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function voltar() {
    track.capture("lp_teste_voltar", { de: tela === "gate" ? "gate" : PERGUNTAS[indice].id, via: "botao", etapa: "engajamento" });
    history.back(); // o popstate faz a troca de tela
  }

  function mostrarResultado() {
    const pontos = pontuar(respostas);
    const id = perfilPor(pontos);
    salvar({ respostas, pontos, perfil: id, em: new Date().toISOString() });
    setPerfil(id);
    setTela("resultado");
    onResultado(id);
    // O voltar a partir daqui sai do teste (ver onPop).
    history.replaceState(null, "");
    track.sessao({ teste_etapa: "resultado", teste_respondidas: PERGUNTAS.length });
    track.capture("lp_teste_resultado", { perfil: id, pontos, salvo: false, etapa: "conversao" });
    track.stage("viu_resultado");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refazer() {
    track.capture("lp_teste_refazer", { perfil_anterior: perfil, etapa: "engajamento" });
    salvar(null);
    setRespostas({});
    setPerfil(null);
    onResultado(null);
    iniciou.current = false;
    vistas.current.clear();
    setTela("intro");
    window.scrollTo({ top: 0 });
  }

  const pontos = pontuar(respostas);
  const p = PERGUNTAS[indice];

  return (
    <div ref={topo} className="scroll-mt-4">
      <Container narrow className="py-12 sm:py-20">
        {tela === "carregando" && <div className="min-h-[60vh]" aria-busy="true" />}

        {tela === "intro" && (
          <section data-secao="teste_intro" className="min-h-[60vh]">
            <p className="font-serif text-[15px] tracking-[0.2em] text-wine-ink uppercase">Teste · 2 minutos</p>
            <h1 className="mt-5 text-balance font-serif text-[2.2rem] leading-[1.1] text-fg sm:text-[3rem]">
              Uma paciente chega 72 horas depois de uma rinomodelação. Você saberia <em className="text-wine-ink italic">conduzir?</em>
            </h1>
            <p className="mt-6 text-[1.05rem] leading-[1.7]">
              Sete perguntas sobre a sua rotina e sobre um caso real de oclusão vascular que chegou tarde, com necrose e sete
              dias antes do casamento da filha da paciente. No fim, você vê o seu perfil de preparo.
            </p>
            <button
              type="button"
              onClick={comecar}
              data-cta="teste_comecar"
              className="mt-9 min-h-[62px] w-full cursor-pointer rounded-[4px] bg-cta px-6 text-[17px] font-semibold text-on-wine hover:bg-cta-hover sm:w-auto sm:px-12"
            >
              Começar o teste
            </button>
            <p className="mt-4 text-[13px] text-fg-faint">Não existe resposta certa nas perguntas sobre o caso.</p>
          </section>
        )}

        {tela === "pergunta" && (
          <section data-secao="teste_perguntas" className="min-h-[60vh]">
            <div className="flex items-center justify-between text-[13px] text-fg-faint">
              <button type="button" onClick={voltar} className="cursor-pointer underline-offset-2 hover:text-fg hover:underline">
                ← Voltar
              </button>
              <span>
                {indice + 1} de {PERGUNTAS.length}
              </span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-bg-3" aria-hidden="true">
              <div className="h-full bg-wine-bright transition-[width] duration-300" style={{ width: `${((indice + 1) / PERGUNTAS.length) * 100}%` }} />
            </div>
            {p.bloco === "decisao" && (
              <p className="mt-8 text-[12px] font-semibold tracking-[0.2em] text-wine-ink uppercase">O caso real</p>
            )}
            <h2 className={`${p.bloco === "decisao" ? "mt-3" : "mt-8"} font-serif text-[1.6rem] leading-[1.25] text-fg sm:text-[1.9rem]`}>
              {p.titulo}
            </h2>
            {p.ajuda && <p className="mt-3 text-[14px] text-fg-faint">{p.ajuda}</p>}
            <ul className="mt-7 flex flex-col gap-3" role="list">
              {p.opcoes.map((o) => {
                const marcada = respostas[p.id] === o.id;
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => responder(o.id)}
                      aria-pressed={marcada}
                      className={`w-full cursor-pointer rounded-[6px] border px-5 py-4 text-left text-[16px] leading-snug transition-colors ${
                        marcada ? "border-wine-ink bg-wine/30 text-fg" : "border-line bg-bg-2 text-fg hover:border-wine-ink"
                      }`}
                    >
                      {o.texto}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {tela === "gate" && (
          <section data-secao="teste_gate" className="min-h-[60vh]">
            <button type="button" onClick={voltar} className="cursor-pointer text-[13px] text-fg-faint hover:text-fg hover:underline">
              ← Voltar
            </button>
            <p className="mt-6 font-serif text-[15px] tracking-[0.2em] text-wine-ink uppercase">Seu resultado está pronto</p>
            <h2 className="mt-4 font-serif text-[1.9rem] leading-[1.2] text-fg">Para onde a gente manda o seu resultado?</h2>
            <p className="mt-3 mb-8 text-[1.02rem] leading-[1.65]">
              Você vê o resultado aqui, na hora. Pelo WhatsApp, a equipe da Dra. Aline te manda os avisos da aula do dia 21.
            </p>
            <LeadForm
              origem="teste"
              extra={{ perfil: perfilPor(pontos), pontos, respostas }}
              botao="Ver meu resultado"
              onConcluido={mostrarResultado}
            />
          </section>
        )}

        {tela === "resultado" && perfil && (
          <section data-secao="teste_resultado">
            <p className="font-serif text-[15px] tracking-[0.2em] text-wine-ink uppercase">{PERFIS[perfil].eyebrow}</p>
            <h1 className="mt-4 text-balance font-serif text-[2rem] leading-[1.15] text-fg sm:text-[2.6rem]">{PERFIS[perfil].titulo}</h1>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.7]">
              {PERFIS[perfil].texto.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <button type="button" onClick={refazer} className="mt-6 cursor-pointer text-[13px] text-fg-faint underline underline-offset-2 hover:text-fg">
              Refazer o teste
            </button>
          </section>
        )}
      </Container>
    </div>
  );
}
