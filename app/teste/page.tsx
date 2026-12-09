import type { Metadata } from "next";
import { TopBar } from "@/components/lp/TopBar";
import { PaginaTeste } from "@/components/teste/PaginaTeste";
import { ListaEspera } from "@/components/lp/ListaEspera";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Teste: você saberia conduzir este caso? · 72 Horas Depois",
  description:
    "Uma paciente chega 72 horas depois de uma rinomodelação. Faça o teste de 2 minutos e veja o seu perfil de preparo para intercorrências.",
};

export default function TestePage() {
  return (
    <>
      <TopBar />
      <PaginaTeste />
      <Footer />
      <ListaEspera />
    </>
  );
}
