"use client";

import { useMemo, useState } from "react";
import { Droplet, ExternalLink, Search } from "lucide-react";
import { BRIGADE_CONFIG } from "@/config/brigade";
import {
  BRIGADISTAS,
  GRADUACOES,
  getTotalBrigadistas,
  getTotalGraduacoes,
  getTotalTiposSanguineos,
} from "@/data/brigadistas";

const TOTAL_BRIGADISTAS = getTotalBrigadistas();
const TOTAL_GRADUACOES = getTotalGraduacoes();
const TOTAL_TIPOS_SANGUINEOS = getTotalTiposSanguineos();

const resumo = [
  { valor: TOTAL_BRIGADISTAS, rotulo: "brigadistas cadastrados" },
  { valor: TOTAL_GRADUACOES, rotulo: "graduações diferentes" },
  { valor: TOTAL_TIPOS_SANGUINEOS, rotulo: "tipos sanguíneos na equipe" },
];

function normalizar(valor: string) {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function CadastroBrigadistas() {
  const [busca, setBusca] = useState("");
  const [graduacao, setGraduacao] = useState("");

  const filtrados = useMemo(() => {
    const termo = normalizar(busca);
    return BRIGADISTAS.filter((brigadista) => {
      const alvo = normalizar(`${brigadista.nome} ${brigadista.matricula}`);
      const combinaBusca = !termo || alvo.includes(termo);
      const combinaGraduacao = !graduacao || brigadista.graduacao === graduacao;
      return combinaBusca && combinaGraduacao;
    });
  }, [busca, graduacao]);

  const filtroAtivo = busca.trim().length > 0 || graduacao.length > 0;
  const textoResultado =
    filtrados.length === TOTAL_BRIGADISTAS
      ? `Mostrando os ${TOTAL_BRIGADISTAS} brigadistas.`
      : `Mostrando ${filtrados.length} de ${TOTAL_BRIGADISTAS} brigadistas.`;

  const limparFiltros = () => {
    setBusca("");
    setGraduacao("");
  };

  return (
    <>
      <section
        aria-label="Resumo do cadastro"
        className="mx-auto max-w-6xl px-4 pt-12 sm:px-6"
      >
        <dl className="grid gap-4 sm:grid-cols-3">
          {resumo.map((item) => (
            <div
              key={item.rotulo}
              className="flex flex-col rounded-2xl border border-forest-100 bg-white p-5 text-center shadow-sm"
            >
              <dt className="order-2 mt-1 text-sm font-medium text-forest-600">
                {item.rotulo}
              </dt>
              <dd className="order-1 text-3xl font-black text-forest-800">
                {item.valor}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-label="Buscar brigadista"
        className="mx-auto max-w-6xl px-4 pt-8 sm:px-6"
      >
        <div className="rounded-2xl border border-forest-100 bg-white p-5 shadow-sm sm:p-6">
          <label
            htmlFor="busca-brigadista"
            className="block text-sm font-semibold text-forest-900"
          >
            Buscar por nome ou matrícula
          </label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-forest-400"
                aria-hidden="true"
              />
              <input
                id="busca-brigadista"
                type="search"
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
                placeholder="Ex.: Danielle ou 102525"
                autoComplete="off"
                className="w-full rounded-lg border border-forest-200 bg-white py-3 pl-10 pr-4 text-forest-900 outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-200"
              />
            </div>
            <div className="sm:w-72">
              <label htmlFor="filtro-graduacao" className="sr-only">
                Filtrar por graduação
              </label>
              <select
                id="filtro-graduacao"
                value={graduacao}
                onChange={(evento) => setGraduacao(evento.target.value)}
                className="w-full rounded-lg border border-forest-200 bg-white px-4 py-3 text-forest-900 outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-200"
              >
                <option value="">Todas as graduações</option>
                {GRADUACOES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p
              className="text-sm text-forest-600"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {textoResultado}
            </p>
            {filtroAtivo ? (
              <button
                type="button"
                onClick={limparFiltros}
                className="text-sm font-semibold text-forest-700 underline underline-offset-2 transition-colors hover:text-forest-900"
              >
                Limpar busca e filtro
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section
        aria-label="Certificados e downloads"
        className="mx-auto max-w-6xl px-4 pt-8 sm:px-6"
      >
        <div className="rounded-2xl border border-forest-200 bg-forest-50 px-5 py-5 text-center shadow-sm sm:px-6">
          <a
            href={BRIGADE_CONFIG.certificadosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex cursor-pointer items-center justify-center gap-2 text-base font-bold text-forest-800 underline decoration-forest-500 decoration-2 underline-offset-4 transition-colors hover:text-forest-900 hover:decoration-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:ring-offset-2 sm:text-lg"
          >
            Ver certificados e baixar a carteira
            <ExternalLink
              className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <p className="mt-3 text-sm text-forest-600">
            Os selos exibidos nos cartões referem-se a certificados pessoais do
            brigadista.
          </p>
        </div>
      </section>
      <section
        aria-label="Brigadistas cadastrados"
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
      >
        {filtrados.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtrados.map((brigadista) => (
              <li
                key={brigadista.matricula}
                className="flex flex-col rounded-2xl border border-forest-100 bg-white p-5 shadow-sm transition hover:border-forest-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-800 text-sm font-bold text-white"
                  >
                    {brigadista.iniciais}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold leading-snug text-forest-900">
                      {brigadista.nome}
                    </h2>
                    <p className="mt-1 inline-flex rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
                      {brigadista.graduacao}
                    </p>
                    {brigadista.selos?.map((selo) => (
                      <p
                        key={selo}
                        className="ml-1.5 mt-1 inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-amber-800 ring-1 ring-amber-300"
                      >
                        Selo {selo}
                      </p>
                    ))}
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-forest-100 pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-forest-500">
                      Matrícula
                    </dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-forest-900">
                      {brigadista.matricula}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-forest-500">
                      Tipo sanguíneo
                    </dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-forest-900">
                      <Droplet
                        className="h-4 w-4 text-emergency-600"
                        aria-hidden="true"
                      />
                      {brigadista.tipoSanguineo}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-forest-200 bg-forest-50/60 p-10 text-center">
            <p className="font-semibold text-forest-900">
              Nenhum brigadista encontrado.
            </p>
            <p className="mt-1 text-sm text-forest-600">
              Ajuste a busca ou o filtro de graduação e tente novamente.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
