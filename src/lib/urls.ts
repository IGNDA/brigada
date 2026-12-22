const BASE_PATH = "";
const isDev = process.env.NODE_ENV === "development";

// Domínio próprio do site. Ajuste junto com o registro DNS quando o domínio
// personalizado estiver ativo.
export const SITE_ORIGIN = "https://brigadaignda.org.br";
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

export function url(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  // Next.js <Link> automatically prepends basePath from next.config.ts,
  // so we return plain paths here.
  return cleanPath;
}

export function fullUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (isDev) return cleanPath;
  // For non-Link contexts (<a> tags, meta tags, etc.), Next.js does NOT
  // prepend basePath, so we add it manually.
  return `${BASE_PATH}${cleanPath}`;
}

export function asset(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (isDev) return cleanPath;
  return `${BASE_PATH}${cleanPath}`;
}

export const urls = {
  home: () => url("/"),
  quemSomos: () => url("/quem-somos"),
  atuacao: () => url("/atuacao"),
  ocorrencias: () => url("/ocorrencias"),
  gallery: () => url("/nossos-trabalhos"),
  cadastro: () => url("/cadastro-e-certificados"),
  faq: () => url("/faq"),
  jogos: () => url("/jogos"),
  jogosQuiz: () => url("/jogos/quiz"),
  jogosCacaPalavras: () => url("/jogos/caca-palavras"),
  jogosIncendio: () => url("/jogos/incendio"),
  jogosForca: () => url("/jogos/forca"),
  jogosMemoria: () => url("/jogos/memoria"),
  jogosQuebraCabeca: () => url("/jogos/quebra-cabeca"),
  admin: () => url("/admin"),
  adminLogin: () => url("/admin/login"),
  adminGallery: () => url("/admin/nossos-trabalhos"),
};

export const urlsFull = {
  home: () => fullUrl("/"),
  quemSomos: () => fullUrl("/quem-somos"),
  atuacao: () => fullUrl("/atuacao"),
  ocorrencias: () => fullUrl("/ocorrencias"),
  gallery: () => fullUrl("/nossos-trabalhos"),
  cadastro: () => fullUrl("/cadastro-e-certificados"),
  faq: () => fullUrl("/faq"),
  jogos: () => fullUrl("/jogos"),
  jogosQuiz: () => fullUrl("/jogos/quiz"),
  jogosCacaPalavras: () => fullUrl("/jogos/caca-palavras"),
  jogosIncendio: () => fullUrl("/jogos/incendio"),
  jogosForca: () => fullUrl("/jogos/forca"),
  jogosMemoria: () => fullUrl("/jogos/memoria"),
  jogosQuebraCabeca: () => fullUrl("/jogos/quebra-cabeca"),
  admin: () => fullUrl("/admin"),
  adminLogin: () => fullUrl("/admin/login"),
  adminGallery: () => fullUrl("/admin/nossos-trabalhos"),
};
