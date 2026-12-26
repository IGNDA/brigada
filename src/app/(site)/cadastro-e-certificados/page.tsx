import type { Metadata } from "next";
import CadastroBrigadistas from "@/components/brigadistas/cadastro-brigadistas";
import { CadastroBrigadistasJsonLd } from "@/components/json-ld";
import { BRIGADE_CONFIG } from "@/config/brigade";
import { SITE_URL } from "@/lib/urls";

const TITULO =
  "Cadastro de Brigadistas — 1ª Brigada de Operações Florestais RJ";
const DESCRICAO =
  "Consulta pública aos brigadistas cadastrados da 1ª Brigada de Operações Florestais RJ — Brigada Ivan Moraes, IGNDA: nome, matrícula, graduação e tipo sanguíneo.";
const PAGE_URL = `${SITE_URL}/cadastro-e-certificados/`;
const OG_IMAGE = `${SITE_URL}/assets/images/1000484688_2_3wpe.jpg`;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: TITULO,
    description: DESCRICAO,
    siteName: BRIGADE_CONFIG.name,
    locale: "pt_BR",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 675,
        alt: BRIGADE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
    images: [OG_IMAGE],
  },
};

export default function CadastroECertificadosPage() {
  return (
    <>
      <CadastroBrigadistasJsonLd />

      <section className="bg-forest-800 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Cadastro de Brigadistas
          </h1>
          <p className="mt-4 text-lg font-medium text-forest-100">
            1ª Brigada de Operações Florestais RJ — Brigada Ivan Moraes (IGNDA)
          </p>
          <p className="mt-3 text-sm font-semibold text-forest-200">
            Prevenir • Combater • Salvar — Protegendo o hoje para garantir o
            amanhã.
          </p>
        </div>
      </section>

      <CadastroBrigadistas />
    </>
  );
}
