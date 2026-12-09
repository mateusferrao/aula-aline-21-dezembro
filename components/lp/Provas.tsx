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

export function Provas() {
  return (
    <Secao id="provas" tom="escuro-2">
      <Titulo eyebrow="Quem já estudou com a Aline" center>
        O que dizem as profissionais que já foram alunas
      </Titulo>
      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {DEPOIMENTOS.map((d, i) => (
          <Reveal key={d.src} delay={(i % 3) * 80} className="mb-4 break-inside-avoid overflow-hidden rounded-[6px] border border-line bg-white">
            <Image src={withBasePath(`/images/${d.src}`)} alt={d.alt} width={d.w} height={d.h} sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw" className="h-auto w-full" />
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-[12.5px] text-fg-faint">Prints reais de mensagens enviadas por alunas à Dra. Aline.</p>
    </Secao>
  );
}
