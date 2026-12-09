import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { withBasePath } from "@/lib/basePath";

// Rodapé com aviso legal de curso livre (padrão da Facial Academy).
// [NEED] texto do aviso validado pela Aline e CNPJ/razão social de quem vende na Ticto.
export function Footer() {
  return (
    <footer className="border-t border-line bg-bg py-12 text-center">
      <Container narrow className="flex flex-col items-center">
        <Image
          src={withBasePath("/images/logo-ink.png")}
          alt="Dra. Aline Filgueiras"
          width={140}
          height={44}
          className="h-auto w-[120px] brightness-0 invert"
        />
        <p className="mt-6 text-[12px] leading-[1.6] text-fg-faint">
          Aula de atualização profissional, de caráter livre e educativo. Não substitui formação acadêmica, não confere
          habilitação nem amplia o que cada conselho profissional permite a quem assiste. Cada profissional responde pelos
          procedimentos que realiza, dentro das normas do seu conselho. Os registros do caso são apresentados com
          autorização da paciente e sem identificá-la.
        </p>
        <p className="mt-4 text-[12px] text-fg-faint">Filgueiras Academy · © 2026 · Todos os direitos reservados</p>
        <a
          href={withBasePath("/politica-de-privacidade/")}
          className="mt-2 text-[12px] text-fg-faint underline underline-offset-2 hover:text-wine-ink"
        >
          Política de Privacidade
        </a>
      </Container>
    </footer>
  );
}
