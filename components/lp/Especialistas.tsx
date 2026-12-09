import Image from "next/image";
import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/basePath";

// Fotos da Dra. Alexandra e da Dra. Carolina enviadas em 09/12. [NEED] confirmar a autorização de uso de imagem das duas.
// [NEED] confirmar se as duas participam da transmissão ao vivo (a frase final da seção depende disso).
export const ESPECIALISTAS = [
  {
    nome: "Dra. Aline Filgueiras",
    iniciais: "AF",
    foto: "/images/aline-authority-marsala-v2.jpg",
    credencial: "Fundadora da Filgueiras Academy e da pós em Estética Avançada e Integrativa",
    papel: "Foi chamada pela Alexandra e passou a acompanhar a paciente todos os dias.",
  },
  {
    nome: "Dra. Alexandra Alcântara",
    iniciais: "AA",
    foto: "/images/alexandra-alcantara.jpg",
    credencial: "Biomédica, harmonização facial, Santo André (SP). Aluna da pós",
    papel: "Recebeu a paciente mais de 72 horas depois do procedimento e chamou a Aline.",
  },
  {
    nome: "Dra. Carolina Peron",
    iniciais: "CP",
    foto: "/images/carolina-peron.jpg",
    credencial: "CRO 40824. Intercorrências e ultrassonografia, criadora da metodologia SafeClinic®",
    papel: "Veio do Rio de Janeiro com o ultrassom para avaliar a região.",
  },
] as const;

function Avatar({ foto, iniciais, nome, size }: { foto: string | null; iniciais: string; nome: string; size: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-wine font-serif text-on-wine"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {foto ? (
        <Image src={withBasePath(foto)} alt={nome} fill sizes={`${size}px`} className="object-cover object-top" />
      ) : (
        <span aria-hidden="true">{iniciais}</span>
      )}
    </span>
  );
}

// Versão compacta (hero e resultado do teste): três nomes com o papel de cada uma.
export function Especialistas3({ compacto = false }: { compacto?: boolean }) {
  return (
    <ul className={`mt-3 flex flex-col ${compacto ? "gap-2.5" : "gap-4"}`}>
      {ESPECIALISTAS.map((e) => (
        <li key={e.nome} className="flex items-center gap-3">
          <Avatar foto={e.foto} iniciais={e.iniciais} nome={e.nome} size={compacto ? 36 : 48} />
          <span className="leading-tight">
            <span className="block text-[14px] font-semibold text-fg">{e.nome}</span>
            <span className="block text-[12.5px] text-fg-faint">{e.papel}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SecaoEspecialistas() {
  return (
    <Secao id="especialistas" tom="creme">
      <Titulo eyebrow="Quem esteve no caso" tom="creme" destaque="em três.">
        Esse caso não foi decidido sozinho. Foi decidido
      </Titulo>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {ESPECIALISTAS.map((e, i) => (
          <Reveal key={e.nome} delay={i * 90} className="rounded-[6px] border border-ink-line bg-white/60 p-6">
            <Avatar foto={e.foto} iniciais={e.iniciais} nome={e.nome} size={72} />
            <h3 className="mt-5 font-serif text-[1.3rem] text-ink">{e.nome}</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.5] text-ink-soft">{e.credencial}</p>
            <p className="mt-4 border-t border-ink-line pt-4 text-[15px] leading-[1.55] text-ink">{e.papel}</p>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mx-auto mt-10 max-w-[620px] text-center text-[1.05rem] leading-[1.65] text-ink">
          Quando uma intercorrência chega tarde, o pior lugar para estar é sozinha. Nesta aula você vê como três
          profissionais dividiram a avaliação, o acompanhamento e cada decisão.
        </p>
      </Reveal>
    </Secao>
  );
}
