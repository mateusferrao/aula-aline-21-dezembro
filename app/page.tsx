import { TopBar } from "@/components/lp/TopBar";
import { Hero } from "@/components/lp/Hero";
import { Dor } from "@/components/lp/Dor";
import { EmJogo } from "@/components/lp/EmJogo";
import { Historia } from "@/components/lp/Historia";
import { SecaoEspecialistas } from "@/components/lp/Especialistas";
import { Conteudo } from "@/components/lp/Conteudo";
import { Objecao } from "@/components/lp/Objecao";
import { ParaQuem } from "@/components/lp/ParaQuem";
import { Dossie } from "@/components/lp/Dossie";
import { Oferta } from "@/components/lp/Oferta";
import { Autoridade } from "@/components/lp/Autoridade";
import { Provas } from "@/components/lp/Provas";
import { Faq } from "@/components/lp/Faq";
import { Fechamento } from "@/components/lp/Fechamento";
import { StickyBar } from "@/components/lp/StickyBar";
import { ListaEspera } from "@/components/lp/ListaEspera";
import { Footer } from "@/components/Footer";

// LP de vendas. Ordem: docs/copy-lp.md. Cada <section data-secao> é medida pelo rastreamento.
export default function Page() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Dor />
        <EmJogo />
        <Historia />
        <SecaoEspecialistas />
        <Conteudo />
        <Objecao />
        <ParaQuem />
        <Dossie />
        <Oferta id="oferta" />
        <Autoridade />
        <Provas />
        <Oferta id="oferta-2" />
        <Faq />
        <Fechamento />
      </main>
      <Footer />
      <StickyBar />
      <ListaEspera />
    </>
  );
}
