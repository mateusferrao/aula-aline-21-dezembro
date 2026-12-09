"use client";

import { useRef, useState } from "react";
import { enviarLead, maskPhone, validarNome, validarWhatsapp, type EnvioLead } from "@/lib/lead";
import { track } from "@/lib/aline";
import { withBasePath } from "@/lib/basePath";

type Campo = "nome" | "whatsapp";

// Formulário de nome + WhatsApp (gate do teste e lista de espera).
// Eventos: lp_form_inicio (1ª tecla), lp_form_erro (por campo, ao enviar), lp_form_abandono (saiu sem enviar),
// lp_lead (só com ok do n8n, em lib/lead.ts) e lp_lead_falha (sem dado pessoal).
// data-clarity-mask: o Clarity não grava o que é digitado.
export function LeadForm({
  origem,
  extra,
  botao,
  onConcluido,
  tom = "escuro",
}: {
  origem: EnvioLead["origem"];
  extra?: Omit<EnvioLead, "nome" | "whatsapp" | "origem">;
  botao: string;
  // Chamado depois do envio, com ou sem sucesso: a pessoa nunca fica presa no formulário.
  onConcluido: (r: { ok: boolean; repetido?: boolean }) => void;
  tom?: "escuro" | "creme";
}) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [enviando, setEnviando] = useState(false);
  const iniciou = useRef(false);
  const enviado = useRef(false);
  const website = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const creme = tom === "creme";

  const regras = { nome: validarNome, whatsapp: validarWhatsapp };

  function inicio() {
    if (iniciou.current) return;
    iniciou.current = true;
    track.capture("lp_form_inicio", { origem, etapa: "intencao" });
    // Abandono: saiu da página (ou fechou a aba) com o formulário começado e não enviado.
    const onHide = () => {
      if (enviado.current || !iniciou.current) return;
      const el = formRef.current?.elements;
      const valor = (n: string) => ((el?.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
      const preenchidos = [valor("nome"), valor("whatsapp")].filter(Boolean).length;
      track.capture("lp_form_abandono", { origem, campos_preenchidos: preenchidos, etapa: "intencao" }, { send_instantly: true });
      window.removeEventListener("pagehide", onHide);
    };
    window.addEventListener("pagehide", onHide);
  }

  function checar(campo: Campo, valor: string) {
    const e = regras[campo](valor);
    setErros((p) => ({ ...p, [campo]: e ? e[1] : undefined }));
    return e;
  }

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    if (enviando) return;
    const falhas = (["nome", "whatsapp"] as Campo[])
      .map((c) => [c, checar(c, c === "nome" ? nome : whatsapp)] as const)
      .filter(([, e]) => e);
    if (falhas.length) {
      falhas.forEach(([campo, e]) => track.capture("lp_form_erro", { campo, motivo: e![0], origem, etapa: "intencao" }));
      (formRef.current?.elements.namedItem(falhas[0][0]) as HTMLInputElement | null)?.focus();
      return;
    }
    enviado.current = true;
    // Robô preencheu o campo escondido: finge sucesso e não envia nada.
    if (website.current?.value) {
      onConcluido({ ok: true });
      return;
    }
    setEnviando(true);
    const r = await enviarLead({ nome, whatsapp, origem, ...extra });
    setEnviando(false);
    onConcluido(r.ok ? { ok: true, repetido: r.repetido } : { ok: false });
  }

  const input = `w-full rounded-[4px] border px-4 py-3.5 text-[16px] outline-none transition-colors ${
    creme
      ? "border-ink-line bg-white text-ink placeholder:text-ink-soft/60 focus:border-wine"
      : "border-line bg-bg-3 text-fg placeholder:text-fg-faint focus:border-wine-ink"
  }`;
  const label = `mb-1.5 block text-[13px] font-semibold ${creme ? "text-ink" : "text-fg"}`;
  // Espaço da mensagem sempre reservado: a validação ao sair do campo não pode empurrar o botão
  // (o clique de quem já ia enviar cairia fora dele).
  const msg = "mt-1.5 min-h-[1.2rem] text-[13px] leading-[1.2rem] text-wine-bright";

  return (
    <form ref={formRef} onSubmit={enviar} onInput={inicio} noValidate data-clarity-mask="true" className="flex flex-col gap-3">
      <div>
        <label htmlFor={`${origem}-nome`} className={label}>
          Seu nome
        </label>
        <input
          id={`${origem}-nome`}
          name="nome"
          autoComplete="name"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            if (erros.nome) checar("nome", e.target.value);
          }}
          onBlur={() => nome.trim() && checar("nome", nome)}
          aria-invalid={!!erros.nome}
          className={input}
          placeholder="Como você se chama"
        />
        <p className={msg} aria-live="polite">{erros.nome ?? ""}</p>
      </div>
      <div>
        <label htmlFor={`${origem}-whatsapp`} className={label}>
          Seu WhatsApp
        </label>
        <input
          id={`${origem}-whatsapp`}
          name="whatsapp"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={whatsapp}
          onChange={(e) => {
            const v = maskPhone(e.target.value);
            setWhatsapp(v);
            if (erros.whatsapp) checar("whatsapp", v);
          }}
          onBlur={() => whatsapp && checar("whatsapp", whatsapp)}
          aria-invalid={!!erros.whatsapp}
          className={input}
          placeholder="(31) 99999-9999"
        />
        <p className={msg} aria-live="polite">{erros.whatsapp ?? ""}</p>
      </div>
      {/* Honeypot: invisível para pessoas. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Site
          <input ref={website} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={enviando}
        className="min-h-[58px] cursor-pointer rounded-[4px] bg-cta px-6 font-semibold text-on-wine transition-colors hover:bg-cta-hover disabled:cursor-wait disabled:opacity-70"
      >
        {enviando ? "Enviando..." : botao}
      </button>
      <p className={`text-[12px] leading-[1.5] ${creme ? "text-ink-soft" : "text-fg-faint"}`}>
        Ao enviar, você aceita receber mensagens da equipe da Dra. Aline sobre esta aula no WhatsApp. Seus dados seguem a{" "}
        <a href={withBasePath("/politica-de-privacidade/")} className="underline underline-offset-2">
          política de privacidade
        </a>
        .
      </p>
    </form>
  );
}
