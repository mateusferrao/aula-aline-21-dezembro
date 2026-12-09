// Lead da aula (teste e lista de espera): máscara, validação, envio ao n8n e eventos.
// Lógica de validação da captura da Black Amar Saber (captura.js), com estes furos fechados:
//  - o Lead só conta depois que o n8n responde {ok:true} (o n8n valida antes de responder);
//  - falha não manda nome nem WhatsApp ao PostHog: o lead vai para uma fila no aparelho e é reenviado;
//  - mesmo WhatsApp no mesmo aparelho não gera um 2º Lead na Meta.
import { track } from "@/lib/aline";

export const DDDS = new Set(
  (
    "11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 " +
    "51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99"
  ).split(" "),
);

function digits(v: string) {
  return String(v || "").replace(/\D/g, "");
}

// Só os dígitos nacionais (DDD + número). Quem cola com +55 tem o 55 removido.
export function nationalDigits(v: string) {
  let d = digits(v);
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return d.slice(0, 11);
}

// (31) 99999-9999
export function maskPhone(v: string) {
  const d = nationalDigits(v);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  const rest = d.slice(2);
  const split = d.length === 11 ? 5 : 4;
  return `(${d.slice(0, 2)}) ${rest.length > split ? `${rest.slice(0, split)}-${rest.slice(split)}` : rest}`;
}

export type Erro = [motivo: string, mensagem: string] | null;

export function validarNome(v: string): Erro {
  const t = v.trim();
  if (!t) return ["vazio", "Digite seu nome."];
  if ((t.match(/\p{L}/gu) || []).length < 2) return ["curto", "Digite seu nome completo."];
  return null;
}

export function validarWhatsapp(v: string): Erro {
  const d = nationalDigits(v);
  if (!d) return ["vazio", "Digite seu WhatsApp com DDD."];
  if (d.length < 10) return ["curto", "Faltam números. Use DDD + número, ex.: (31) 99999-9999."];
  if (!DDDS.has(d.slice(0, 2))) return ["ddd", "Esse DDD não existe. Confira os 2 primeiros números."];
  if (d.length === 11 && d[2] !== "9") return ["formato", "Celular com 11 números começa com 9 depois do DDD."];
  return null;
}

function cookie(name: string) {
  const m = document.cookie.match(`(?:^|; )${name}=([^;]*)`);
  return m ? decodeURIComponent(m[1]) : "";
}

export type EnvioLead = {
  nome: string;
  whatsapp: string; // como digitado; normalizado aqui
  origem: "teste" | "espera";
  perfil?: string | null;
  pontos?: number | null;
  respostas?: Record<string, string>;
};

export type ResultadoEnvio = { ok: true; repetido: boolean } | { ok: false; motivo: string; definitivo: boolean };

export async function enviarLead(dados: EnvioLead): Promise<ResultadoEnvio> {
  const nome = dados.nome.trim().replace(/\s+/g, " ");
  const whatsapp = nationalDigits(dados.whatsapp);
  const eventId = track.eventId("Lead");
  const params = new URLSearchParams(window.location.search);
  const fbclid = params.get("fbclid") || "";
  // _fbc só existe se o pixel já rodou com fbclid; sem ele, monta no formato da Meta.
  const fbc = cookie("_fbc") || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : "");
  let repetidoLocal = false;
  try {
    repetidoLocal = (JSON.parse(localStorage.getItem("al_leads") || "[]") as string[]).includes(whatsapp);
  } catch {
    /* aba anônima */
  }

  const payload = {
    ...track.origem(),
    primeiro_canal: track.primeiro().canal ?? null,
    primeira_campanha_id: track.primeiro().campanha_id ?? null,
    nome,
    whatsapp,
    origem_lead: dados.origem,
    perfil_teste: dados.perfil ?? null,
    pontos_teste: dados.pontos ?? null,
    respostas: dados.respostas ?? null,
    consentimento: true, // o texto de aceite fica junto do botão
    event_id: eventId,
    repetido: repetidoLocal,
    interno: track.interno(),
    fbclid,
    fbp: cookie("_fbp"),
    fbc,
    posthog_distinct_id: track.distinctId(),
    pagina: window.location.href.split("#")[0],
    referrer: document.referrer,
    user_agent: navigator.userAgent,
    // ?test_event_code=TEST123: o Lead do servidor aparece em "Testar eventos" no Gerenciador de Eventos.
    test_event_code: params.get("test_event_code") || "",
    enviado_em: new Date().toISOString(),
  };

  try {
    const resp = await track.enviarLead(payload);
    track.leadOk({ whatsapp, nome, event_id: resp.event_id || eventId, origem: dados.origem, perfil: dados.perfil });
    return { ok: true, repetido: repetidoLocal };
  } catch (e) {
    const err = e as Error & { definitivo?: boolean };
    const motivo = err.message || "erro";
    if (!err.definitivo) track.enfileirarLead(payload);
    track.capture("lp_lead_falha", { motivo, origem: dados.origem, na_fila: !err.definitivo, etapa: "conversao" }, { send_instantly: true });
    return { ok: false, motivo, definitivo: !!err.definitivo };
  }
}
