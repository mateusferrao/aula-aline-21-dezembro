// Datas da aula e fase da página. Todas as datas em horário de Brasília (-03:00).
// Prévia de outra fase: ?previa=1&data=2026-12-21T19:31 (só muda a tela; o rastreamento segue normal).

export const AULA = {
  nome: "Caso Aberto",
  metodo: "Método Sangue-Frio",
  preco: 67,
  precoLabel: "R$ 67",
  dataLabel: "21 de dezembro · segunda-feira · 20h",
  dataCurta: "21/12 às 20h",
  // Vendas abertas em 10/12 (antes era 11/12). Sem lista de espera desde então.
  abreVendasIso: "2026-12-10T00:00:00-03:00",
  fechaInscricoesIso: "2026-12-21T19:30:00-03:00",
  inicioAulaIso: "2026-12-21T20:00:00-03:00",
} as const;

export type Fase = "pre" | "vendas" | "encerrado";

// Relógio da página: o real, ou o da prévia (?previa=1&data=...).
export function agora(): number {
  if (typeof window === "undefined") return Date.now();
  const p = new URLSearchParams(window.location.search);
  if (p.get("previa") === "1" && p.get("data")) {
    const bruto = p.get("data") as string;
    const iso = /[zZ]|[+-]\d\d:\d\d$/.test(bruto) ? bruto : `${bruto}-03:00`;
    const t = Date.parse(iso);
    if (!Number.isNaN(t)) return t;
  }
  return Date.now();
}

export function faseEm(t: number): Fase {
  if (t < Date.parse(AULA.abreVendasIso)) return "pre";
  if (t < Date.parse(AULA.fechaInscricoesIso)) return "vendas";
  return "encerrado";
}
