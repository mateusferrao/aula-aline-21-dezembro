import { Container } from "@/components/ui/Container";

// Seção da LP. `id` vira o data-secao que o rastreamento lê (lp_secao_vista).
// Fundos alternados escuro e creme dão o ritmo da página.
export function Secao({
  id,
  tom = "escuro",
  narrow = false,
  className = "",
  children,
}: {
  id: string;
  tom?: "escuro" | "escuro-2" | "creme";
  narrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const fundo = tom === "creme" ? "bg-cream text-ink-soft" : tom === "escuro-2" ? "bg-bg-2 text-fg-soft" : "bg-bg text-fg-soft";
  return (
    <section id={id} data-secao={id} className={`${fundo} py-20 sm:py-28 ${className}`}>
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}
