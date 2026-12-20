import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Footer from "@/components/footer";

describe("Footer", () => {
  it("exibe o nome da brigada", () => {
    render(<Footer />);
    expect(
      screen.getByText(
        /1ª Brigada de Operações Florestais RJ — Brigada Ivan Moraes/,
      ),
    ).toBeInTheDocument();
  });

  it("exibe a indicação de copyright com o ano atual", () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(
      screen.getByText(`© ${year} Brigada Ivan Moraes`)
    ).toBeInTheDocument();
  });

  it("exibe endereço, contatos e lema da brigada", () => {
    render(<Footer />);
    expect(
      screen.getByText(
        /Rua General Freitas Duarte, nº 55, Moriçaba, Senador Vasconcelos,/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Rio de Janeiro - RJ, CEP 23013-030/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "contato@brigadaignda.org.br" }),
    ).toHaveAttribute("href", "mailto:contato@brigadaignda.org.br");
    expect(
      screen.getByRole("link", { name: "(21) 96695-6140" }),
    ).toHaveAttribute("href", "tel:+5521966956140");
    expect(
      screen.getByText(/Protegendo o hoje para garantir o amanhã/),
    ).toBeInTheDocument();
  });

  it("exibe o nome completo da instituição", () => {
    render(<Footer />);
    expect(
      screen.getByText(
        /Instituto Guarda Nacional de Defesa Ambiental \(IGNDA\)/,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/CNPJ 54\.406\.656\/0001-38/)).toBeInTheDocument();
  });

  it("exibe o menu de Entretenimento com o link de jogos e cada jogo", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Entretenimento" });
    expect(nav).toBeInTheDocument();
    for (const label of [
      "Jogos",
      "Quiz Ambiental",
      "Jogo da Memória",
      "Caça-Palavras",
      "Apague o Incêndio",
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("exibe o menu de Administração com o link da área administrativa", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Administração" });
    expect(nav).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Área administrativa" })
    ).toBeInTheDocument();
  });

  it("exibe o menu de Redes sociais com os links de YouTube e Instagram", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Redes sociais" });
    expect(nav).toBeInTheDocument();
    for (const label of ["YouTube", "Instagram"]) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
