import type { NextConfig } from "next";

// GitHub Pages sem domínio próprio serve o projeto em /<repo>/. O workflow de deploy
// liga GITHUB_PAGES=true enquanto o subdomínio não estiver definido (ver docs/pendencias.md).
// Com domínio próprio (CNAME), o site é servido na raiz e o basePath fica vazio.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "aula-aline-21-dezembro";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGithubPages ? `/${repoName}` : undefined,
  assetPrefix: isGithubPages ? `/${repoName}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? `/${repoName}` : "",
  },
};

export default nextConfig;
