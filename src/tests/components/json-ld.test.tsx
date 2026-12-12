import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  CadastroBrigadistasJsonLd,
  OrganizationJsonLd,
  WebSiteJsonLd,
} from "@/components/json-ld";

function lerJsonLd(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  return JSON.parse(script?.innerHTML ?? "{}");
}

describe("JSON-LD", () => {
  it("marca a página de cadastro como CollectionPage com a lista de brigadistas", () => {
    const { container } = render(<CadastroBrigadistasJsonLd />);
    const jsonLd = lerJsonLd(container);
    const [breadcrumb, page] = jsonLd["@graph"];

    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
    expect(breadcrumb.itemListElement).toHaveLength(2);

    expect(page["@type"]).toBe("CollectionPage");
    expect(page.inLanguage).toBe("pt-BR");
    expect(page.mainEntity["@type"]).toBe("ItemList");
    expect(page.mainEntity.numberOfItems).toBe(20);
    expect(page.mainEntity.itemListElement).toHaveLength(20);
    expect(page.mainEntity.itemListElement[0].item).toMatchObject({
      "@type": "Person",
      name: "Alex Carmo da Assunção",
      identifier: "101111",
      jobTitle: "Monitor ambiental",
      additionalProperty: {
        "@type": "PropertyValue",
        name: "Tipo sanguíneo",
        value: "O+",
      },
    });
  });

  it("identifica organização e site com @id para interligação", () => {
    const organizacao = render(<OrganizationJsonLd />);
    const site = render(<WebSiteJsonLd />);

    expect(lerJsonLd(organizacao.container)["@id"]).toBe(
      "https://brigadaignda.org.br/#organization"
    );
    expect(lerJsonLd(site.container)["@id"]).toBe(
      "https://brigadaignda.org.br/#website"
    );
  });
});
