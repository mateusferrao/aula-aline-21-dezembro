import Image from "next/image";
import { Secao } from "@/components/ui/Secao";
import { Titulo } from "@/components/ui/Titulo";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/basePath";

// Dobra 8: prints reais de alunas (mantidos só os que falam de aula, didática e segurança).
// [NEED] vídeo da Alexandra contando como recebeu a paciente, sem revelar o desfecho.
const DEPOIMENTOS = [
  { src: "depoimento-1.jpg", w: 1290, h: 1484, alt: "Mensagem de aluna: melhor investimento que fiz; a paciente ficou perfeita." },
  { src: "depoimento-12.jpg", w: 1000, h: 1136, alt: "Mensagem de aluna: saio desse curso me capacitando para ser uma profissional mais humana e segura." },
  { src: "depoimento-11.jpg", w: 963, h: 496, alt: "Comentário de aluna sobre o curso de harmonização facial: uma jornada repleta de amor e paixão." },
  { src: "depoimento-10.jpg", w: 1092, h: 461, alt: "Comentário de aluna: isso não é um curso, é uma virada de chave." },
  { src: "depoimento-9.jpg", w: 465, h: 251, alt: "Comentário de aluna: aulas bem explicativas e objetivas, sou iniciante e estou aproveitando muito." },
];

// Faixa com rolagem horizontal automática (loop CSS, lista duplicada), na largura da coluna de leitura.
// Pausa com o mouse em cima, com foco de teclado ou com o dedo na tela. Com "reduzir movimento", vira
// rolagem manual. Todos os prints ficam com a mesma altura.
const ALTURA = 320;

function Print({ d, copia = false }: { d: (typeof DEPOIMENTOS)[number]; copia?: boolean }) {
  const largura = Math.round((ALTURA * d.w) / d.h);
  return (
    <li aria-hidden={copia || undefined} className="mr-4 shrink-0 overflow-hidden rounded-[6px] border border-line bg-white" style={{ width: largura, height: ALTURA }}>
      <Image src={withBasePath(`/images/${d.src}`)} alt={copia ? "" : d.alt} width={d.w} height={d.h} sizes={`${largura * 2}px`} className="h-full w-full object-cover" />
    </li>
  );
}

export function Provas() {
  return (
    <Secao id="provas" tom="escuro-2" narrow>
      <Titulo eyebrow="Quem já estudou com a Aline" center>
        O que dizem as profissionais que já foram alunas
      </Titulo>
      <Reveal className="mt-12">
        <div className="faixa" tabIndex={0} aria-label="Prints de mensagens de alunas, em rolagem automática">
          <ul className="faixa-trilho">
            {DEPOIMENTOS.map((d) => (
              <Print key={d.src} d={d} />
            ))}
            {DEPOIMENTOS.map((d) => (
              <Print key={`${d.src}-copia`} d={d} copia />
            ))}
          </ul>
        </div>
      </Reveal>
      <p className="mt-6 text-center text-[12.5px] text-fg-faint">Prints reais de mensagens enviadas por alunas à Dra. Aline.</p>
    </Secao>
  );
}
