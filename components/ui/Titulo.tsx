import { Reveal } from "@/components/ui/Reveal";

// Eyebrow + H2 de cada seção. `tom` acompanha o fundo da seção (escuro ou creme).
// `destaque` = palavras finais em itálico marsala (padrão das LPs pesquisadas: palavra-chave em itálico).
export function Titulo({
  eyebrow,
  children,
  destaque,
  center = false,
  tom = "escuro",
}: {
  eyebrow?: string;
  children?: React.ReactNode;
  destaque?: string;
  center?: boolean;
  tom?: "escuro" | "creme";
}) {
  const creme = tom === "creme";
  return (
    <Reveal className={center ? "text-center" : ""}>
      {eyebrow && (
        <span
          className={`text-[12px] font-semibold tracking-[0.22em] uppercase ${creme ? "text-wine" : "text-wine-ink"}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 text-balance font-serif text-[1.9rem] leading-[1.15] font-medium tracking-[-0.01em] sm:text-[2.5rem] ${
          creme ? "text-ink" : "text-fg"
        } ${center ? "mx-auto max-w-[640px]" : ""}`}
      >
        {children}
        {children && destaque ? " " : null}
        {destaque && <em className={`italic ${creme ? "text-wine" : "text-wine-ink"}`}>{destaque}</em>}
      </h2>
    </Reveal>
  );
}
