import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import CadastroBrigadistas from "@/components/brigadistas/cadastro-brigadistas";
import { BRIGADE_CONFIG } from "@/config/brigade";

function cartoes() {
  return screen.queryAllByRole("listitem");
}

describe("CadastroBrigadistas", () => {
  it("mostra o resumo do cadastro", () => {
    render(<CadastroBrigadistas />);

    expect(screen.getByText("28")).toBeInTheDocument();
    expect(screen.getByText("brigadistas cadastrados")).toBeInTheDocument();
    expect(screen.getByText("14")).toBeInTheDocument();
    expect(screen.getByText("graduações diferentes")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("tipos sanguíneos na equipe")).toBeInTheDocument();
  });

  it("lista todos os brigadistas inicialmente", () => {
    render(<CadastroBrigadistas />);

    expect(cartoes()).toHaveLength(28);
    expect(
      screen.getByText("Mostrando os 28 brigadistas.")
    ).toBeInTheDocument();
    expect(screen.getByText("Alexandre Carmo da Costa")).toBeInTheDocument();
  });

  it("mostra Leandro com selos FAO e ONU e Flora sem selo FAO", () => {
    render(<CadastroBrigadistas />);

    expect(screen.getByText("Leandro Velloso dos Santos")).toBeInTheDocument();
    expect(screen.getByText("100101")).toBeInTheDocument();
    expect(screen.getByText("Selo FAO")).toBeInTheDocument();
    expect(screen.getByText("Selo ONU")).toBeInTheDocument();
    expect(screen.getByText("Flora")).toBeInTheDocument();
    expect(screen.getByText("104545")).toBeInTheDocument();
    expect(screen.getByText(/certificados pessoais/)).toBeInTheDocument();
  });

  it("busca brigadista pelo nome", async () => {
    const user = userEvent.setup();
    render(<CadastroBrigadistas />);

    await user.type(
      screen.getByLabelText("Buscar por nome ou matrícula"),
      "danielle"
    );

    expect(cartoes()).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        name: "Danielle Santos do Carmo",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Mostrando 1 de 28 brigadistas.")
    ).toBeInTheDocument();
  });

  it("busca brigadista pela matrícula", async () => {
    const user = userEvent.setup();
    render(<CadastroBrigadistas />);

    await user.type(
      screen.getByLabelText("Buscar por nome ou matrícula"),
      "102525"
    );

    expect(cartoes()).toHaveLength(1);
    expect(screen.getByText("Danielle Santos do Carmo")).toBeInTheDocument();
  });

  it("filtra por graduação", async () => {
    const user = userEvent.setup();
    render(<CadastroBrigadistas />);

    await user.selectOptions(
      screen.getByLabelText("Filtrar por graduação"),
      "Brigadista N1"
    );

    expect(cartoes()).toHaveLength(6);
    expect(
      screen.getByText("Mostrando 6 de 28 brigadistas.")
    ).toBeInTheDocument();
  });

  it("mostra estado vazio quando não há resultado", async () => {
    const user = userEvent.setup();
    render(<CadastroBrigadistas />);

    await user.type(
      screen.getByLabelText("Buscar por nome ou matrícula"),
      "nome inexistente"
    );

    expect(cartoes()).toHaveLength(0);
    expect(
      screen.getByText("Nenhum brigadista encontrado.")
    ).toBeInTheDocument();
  });

  it("limpa a busca e o filtro", async () => {
    const user = userEvent.setup();
    render(<CadastroBrigadistas />);

    await user.type(
      screen.getByLabelText("Buscar por nome ou matrícula"),
      "danielle"
    );
    await user.click(screen.getByText("Limpar busca e filtro"));

    expect(cartoes()).toHaveLength(28);
    expect(screen.getByLabelText("Buscar por nome ou matrícula")).toHaveValue(
      ""
    );
  });

  it("aponta para a página de certificados e downloads", () => {
    render(<CadastroBrigadistas />);

    const link = screen.getByRole("link", {
      name: /Ver certificados e baixar a carteira/,
    });

    expect(link).toHaveAttribute("href", BRIGADE_CONFIG.certificadosUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
