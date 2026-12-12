import { BRIGADE_CONFIG } from "@/config/brigade";
import { SITE_URL } from "@/lib/urls";
import { BRIGADISTAS } from "@/data/brigadistas";
import type { FAQItem } from "@/data/faq";

export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRIGADE_CONFIG.name,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/global/logo.png`,
    description: BRIGADE_CONFIG.description,
    sameAs: ["https://www.instagram.com/1_brigada_de_operacoes_florest/"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+55-21-96695-6140",
      contactType: "customer service",
      availableLanguage: "Portuguese",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rio de Janeiro",
      addressRegion: "RJ",
      addressCountry: "BR",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebSiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRIGADE_CONFIG.name,
    url: SITE_URL,
    description: BRIGADE_CONFIG.seo.description,
    inLanguage: "pt-BR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function CadastroBrigadistasJsonLd() {
  const pageUrl = `${SITE_URL}/cadastro-e-certificados/`;
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Cadastro de Brigadistas",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Cadastro de Brigadistas — 1ª Brigada de Operações Florestais RJ",
        description:
          "Consulta pública aos brigadistas cadastrados da 1ª Brigada de Operações Florestais RJ — Brigada Ivan Moraes, IGNDA: nome, matrícula, graduação e tipo sanguíneo.",
        inLanguage: "pt-BR",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          name: "Brigadistas cadastrados",
          numberOfItems: BRIGADISTAS.length,
          itemListElement: BRIGADISTAS.map((brigadista, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Person",
              name: brigadista.nome,
              identifier: brigadista.matricula,
              jobTitle: brigadista.graduacao,
              additionalProperty: {
                "@type": "PropertyValue",
                name: "Tipo sanguíneo",
                value: brigadista.tipoSanguineo,
              },
              memberOf: { "@id": organizationId },
            },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function FAQPageJsonLd({ items }: { items: FAQItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
