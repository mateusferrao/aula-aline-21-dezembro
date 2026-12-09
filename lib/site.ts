// Configuração pública do site (vem de .env.production no build). Campo vazio = recurso desligado.
export const SITE = {
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "",
  leadWebhook: process.env.NEXT_PUBLIC_LEAD_WEBHOOK ?? "",
  grupoUrl: process.env.NEXT_PUBLIC_GRUPO_URL ?? "",
  whatsappNumero: "5531936184139",
  instagram: "https://www.instagram.com/draaline_filgueiras",
};

export function whatsappLink(mensagem: string) {
  return `https://wa.me/${SITE.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}
