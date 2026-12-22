const BASE_PATH = "";
const isDev = process.env.NODE_ENV === "development";

// Domínio próprio do site. Ajuste junto com o registro DNS quando o domínio
// personalizado estiver ativo.
export const SITE_ORIGIN = "https://brigadaignda.org.br";
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

export function url(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath;
}

export function fullUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (isDev) return cleanPath;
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
  admin: () => url("/admin"),
  adminGallery: () => url("/admin/galeria"),
  adminLeads: () => url("/admin/leads"),
  adminVoluntarios: () => url("/admin/voluntarios"),
  adminVoluntario: (id: string) => url(`/admin/voluntarios/${id}`),
};
