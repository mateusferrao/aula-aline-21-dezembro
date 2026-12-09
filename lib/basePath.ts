// next/image com unoptimized:true (export estático) não prefixa o basePath sozinho.
// Toda imagem ou arquivo de public/ passa por aqui (GitHub Pages sem domínio serve em /<repo>/).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string) {
  return `${BASE_PATH}${path}`;
}
