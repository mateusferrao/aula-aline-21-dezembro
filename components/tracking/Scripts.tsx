import Script from "next/script";
import { withBasePath, BASE_PATH } from "@/lib/basePath";

// Ponto único de entrada do rastreamento (ver docs/RASTREAMENTO.md).
// 1) window.ALINE_CFG com os IDs públicos do .env.production;
// 2) public/js/tracking.js (Meta Pixel, PostHog, Clarity, origem, eventos), antes da hidratação;
// 3) UTMify e TictoEcho, que já eram usados na live de outubro.
// Nenhum componente chama fbq/posthog direto: usam atributos data-* ou window.aline.
const CFG = {
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  posthogKey: process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "",
  posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  leadWebhook: process.env.NEXT_PUBLIC_LEAD_WEBHOOK ?? "",
  basePath: BASE_PATH,
};

// Vai dentro do <head>: config + tracking.js como scripts comuns, executados na leitura do HTML,
// antes de qualquer JS do Next (PageView sai o mais cedo possível). Chamadas feitas pelos componentes
// antes disso ficam na fila window.__alineQ (lib/aline.ts).
export function TrackingHead() {
  return (
    <>
      <script id="aline-cfg" dangerouslySetInnerHTML={{ __html: `window.ALINE_CFG=${JSON.stringify(CFG)};` }} />
      {/* eslint-disable-next-line @next/next/no-sync-scripts -- precisa rodar antes da hidratação; arquivo pequeno e do próprio domínio */}
      <script id="aline-tracking" src={withBasePath("/js/tracking.js")} />
    </>
  );
}

// Vai no <body>: scripts de terceiros que não precisam rodar antes da página.
export function TrackingScripts() {
  const utmifyPixel = process.env.NEXT_PUBLIC_UTMIFY_PIXEL_ID ?? "";
  return (
    <>
      {/* TictoEcho: repassa UTM, src, sck e fbclid da URL para os links da Ticto. */}
      <Script src="https://echo.ticto.app/ticto-echo.min.js" strategy="afterInteractive" />

      {/* UTMify: atribuição de venda paga por campanha e anúncio. O xcod/sck fica com o TictoEcho. */}
      <Script
        src="https://cdn.utmify.com.br/scripts/utms/latest.js"
        data-utmify-prevent-xcod-sck=""
        data-utmify-prevent-subids=""
        strategy="afterInteractive"
      />
      {utmifyPixel && (
        <>
          <Script id="utmify-pixel-init" strategy="afterInteractive">
            {`window.pixelId = ${JSON.stringify(utmifyPixel)};`}
          </Script>
          <Script src="https://cdn.utmify.com.br/scripts/pixel/pixel.js" strategy="afterInteractive" />
        </>
      )}
    </>
  );
}
