// Ponte tipada para window.aline (criado por public/js/tracking.js antes da hidratação).
// Se o script não carregou (bloqueador, erro de rede), tudo vira no-op: a página nunca quebra por causa do rastreamento.

type Props = Record<string, unknown>;

export type LeadInfo = {
  whatsapp: string;
  nome: string;
  event_id: string;
  origem: "teste" | "espera";
  perfil?: string | null;
};

type AlineApi = {
  interno: boolean;
  pagina: string;
  origem: Record<string, unknown>;
  primeiro: Record<string, unknown>;
  capture: (name: string, props?: Props, options?: Props) => void;
  metaTrack: (name: string, params?: Props, custom?: boolean, id?: string) => void;
  reachStage: (stage: string) => void;
  sessao: (props: Props) => void;
  leadOk: (info: LeadInfo) => boolean;
  eventId: (name: string) => string;
  distinctId: () => string;
  enviarLead: (payload: Props) => Promise<{ ok: true; event_id?: string; repetido?: boolean }>;
  enfileirarLead: (payload: Props) => void;
};

declare global {
  interface Window {
    aline?: AlineApi;
    __alineQ?: [string, unknown[]][];
  }
}

function api(): AlineApi | undefined {
  return typeof window === "undefined" ? undefined : window.aline;
}

// Chamada feita antes do tracking.js terminar de carregar entra numa fila que ele esvazia ao iniciar.
function chamar(metodo: "capture" | "metaTrack" | "reachStage" | "sessao", args: unknown[]) {
  if (typeof window === "undefined") return;
  const a = window.aline;
  if (a) {
    (a[metodo] as (...x: unknown[]) => void)(...args);
    return;
  }
  (window.__alineQ = window.__alineQ || []).push([metodo, args]);
}

export const track = {
  capture(name: string, props?: Props, options?: Props) {
    chamar("capture", [name, props, options]);
  },
  meta(name: string, params?: Props, custom = false, id?: string) {
    chamar("metaTrack", [name, params, custom, id]);
  },
  stage(stage: string) {
    chamar("reachStage", [stage]);
  },
  sessao(props: Props) {
    chamar("sessao", [props]);
  },
  eventId(name: string) {
    return api()?.eventId(name) ?? `${name}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  },
  distinctId() {
    return api()?.distinctId() ?? "";
  },
  origem(): Record<string, unknown> {
    return api()?.origem ?? {};
  },
  primeiro(): Record<string, unknown> {
    return api()?.primeiro ?? {};
  },
  interno() {
    return api()?.interno ?? false;
  },
  leadOk(info: LeadInfo) {
    return api()?.leadOk(info) ?? false;
  },
  enviarLead(payload: Props) {
    const a = api();
    if (a) return a.enviarLead(payload);
    // tracking.js não carregou: envia direto, sem fila e sem nova tentativa (o lead não se perde por isso).
    const url = process.env.NEXT_PUBLIC_LEAD_WEBHOOK ?? "";
    if (!url) return Promise.reject(new Error("sem_webhook"));
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).then(async (res) => {
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body?.ok !== true) {
        const err = new Error(body?.motivo || `http_${res.status}`) as Error & { definitivo?: boolean };
        // Só a recusa do nosso fluxo (400 + ok:false) é definitiva; 404 de webhook não publicado não é.
        err.definitivo = res.status === 400 && body?.ok === false;
        throw err;
      }
      return body;
    });
  },
  enfileirarLead(payload: Props) {
    api()?.enfileirarLead(payload);
  },
};
