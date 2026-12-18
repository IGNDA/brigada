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

    expect(screen.getByText("26")).toBeInTheDocument();
    expect(screen.getByText("brigadistas cadastrados")).toBeInTheDocument();
    expect(screen.getByText("13")).toBeInTheDocument();
    expect(screen.getByText("graduações diferentes")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("tipos sanguíneos na equipe")).toBeInTheDocument();
  });

  it("lista todos os brigadistas inicialmente", () => {
    render(<CadastroBrigadistas />);

    expect(cartoes()).toHaveLength(26);
    expect(
      screen.getByText("Mostrando os 26 brigadistas.")
    ).toBeInTheDocument();
    expect(screen.getByText("Alexandre Carmo da Costa")).toBeInTheDocument();
  });

  it("mostra Flora com selo FAO no cartão 104545", () => {
    render(<CadastroBrigadistas />);

    expect(screen.getByText("Flora")).toBeInTheDocument();
    expect(screen.getByText("Matrícula 104545")).toBeInTheDocument();
    expect(screen.getByText("Selo FAO")).toBeInTheDocument();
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
      screen.getByText("Mostrando 1 de 26 brigadistas.")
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
      screen.getByText("Mostrando 6 de 26 brigadistas.")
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

    expect(cartoes()).toHaveLength(26);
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
