import type { Metadata } from "next";
import Link from "next/link";
import Ocorrencias from "@/components/ocorrencias";
import { BRIGADE_CONFIG } from "@/config/brigade";
import Image from "next/image";
import { asset, urls } from "@/lib/urls";

const description =
  "Ocorrências realizadas pela Brigada Ivan Moraes – Instituto Guarda Nacional de Defesa Ambiental: registros públicos de combate a incêndios florestais e resgate de fauna silvestre, com fotos já publicadas pela Brigada.";

export const metadata: Metadata = {
  title: "Ocorrências realizadas — incêndios, fauna, peçonhentos e apoio",
  description,
  alternates: { canonical: "/ocorrencias/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `Ocorrências realizadas | ${BRIGADE_CONFIG.fullName}`,
    description,
    url: "/ocorrencias/",
    siteName: BRIGADE_CONFIG.fullName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Ocorrências realizadas | ${BRIGADE_CONFIG.fullName}`,
    description,
  },
};

const frentes = [
  {
    titulo: "Combate a incêndios florestais",
    texto:
      "Apoio ao combate a incêndios florestais e em vegetação, com atuação em campo, prevenção e orientação às comunidades.",
  },
  {
    titulo: "Resgate de fauna silvestre",
    texto:
      "Resgate e apoio ao manejo de animais silvestres em risco, em áreas urbanas e naturais, com encaminhamento responsável.",
  },
  {
    titulo: "Resgate de animais peçonhentos",
    texto:
      "Resgate de animais peçonhentos com manejo seguro e encaminhamento, conforme os álbuns já publicados pela Brigada.",
  },
  {
    titulo: "Apoio a unidades",
    texto:
      "Apoio a unidades em ações de campo, conforme os álbuns já publicados pela Brigada, sem datas ou números inventados.",
  },
];

export default function OcorrenciasPage() {
  return (
    <main>
      <section className="bg-emerald-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="border-l-4 border-amber-400 pl-4 text-xs font-bold tracking-[0.28em] text-amber-300 uppercase">
            Registro operacional · Página pública
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">
            Ocorrências realizadas
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-emerald-50">
            Combate a incêndios, resgate de fauna, resgate de animais
            peçonhentos e apoio a unidades pela {BRIGADE_CONFIG.fullName}. Esta
            página reúne somente registros e fotos já publicados pela Brigada em
            seus trabalhos.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {frentes.map((frente) => (
              <article
                key={frente.titulo}
                className="border border-white/20 border-t-4 border-t-amber-400 bg-white/5 p-6"
              >
                <h2 className="font-extrabold tracking-wide uppercase">
                  {frente.titulo}
                </h2>
                <p className="mt-3 leading-relaxed text-emerald-50">
                  {frente.texto}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:pt-16">
        <div className="border border-emerald-950/15 border-t-4 border-t-emerald-700 bg-emerald-50 p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Saúde silvestre · SISS-Geo Fiocruz
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase leading-tight text-emerald-950 sm:text-4xl">
            Animal silvestre doente ou morto? Registre no SISS-Geo
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-emerald-950/75">
            O SISS-Geo — Sistema de Informação em Saúde Silvestre, da Fiocruz —
            é uma plataforma gratuita de monitoramento da saúde da fauna
            silvestre, com participação da sociedade (ciência cidadã). Qualquer
            pessoa pode registrar, pelo celular ou pelo computador, um animal
            silvestre doente ou morto, contribuindo para a vigilância e a
            prevenção de doenças.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-emerald-950/75">
            A Brigada Ivan Moraes — Instituto Guarda Nacional de Defesa
            Ambiental possui registro institucional no SISS-Geo e orienta que
            esses avistamentos sejam registrados na plataforma. Mantenha
            distância e não manuseie o animal.
          </p>
          <a
            href="https://sissgeo.fiocruz.br/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-700 px-6 py-3 font-bold text-white transition hover:bg-emerald-800"
          >
            Registrar no SISS-Geo Fiocruz{" "}
          </a>{" "}
          <h3 className="mt-8 text-xl font-black uppercase text-emerald-950">
            Registros da Brigada no SISS-Geo
          </h3>{" "}
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset("assets/images/siss-geo/94509_000.jpeg")}
                alt="Foto do registro 94509 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 94509
              </p>{" "}
              <p className="mt-2 font-bold text-emerald-950">Mico — vivo</p>{" "}
              <p className="mt-1 text-emerald-950/75">Ferida</p>{" "}
              <p className="mt-1 text-emerald-950/75">
                30/12/2026 · Petrópolis/RJ
              </p>{" "}
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/registro-94792-sagui-mage.jpg"
                )}
                alt="Foto do registro 94792 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 94792
              </p>{" "}
              <p className="mt-2 font-bold text-emerald-950">Sagui — vivo</p>{" "}
              <p className="mt-1 text-emerald-950/75">Fraco</p>{" "}
              <p className="mt-1 text-emerald-950/75">Magé/RJ</p>{" "}
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              {" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                {" "}
                Registro 94436{" "}
              </p>{" "}
              <p className="mt-2 font-bold text-emerald-950">
                {" "}
                Mico/sagui — morto{" "}
              </p>{" "}
              <p className="mt-1 text-emerald-950/75">
                Causa não identificada
              </p>{" "}
              <p className="mt-1 text-emerald-950/75">
                29/12/2026 · Rio/RJ
              </p>{" "}
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/browser-download-20261227T223610.614051288Z-0-84138_000.jpeg"
                )}
                alt="Foto do registro 84138 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 84138
              </p>
              <p className="mt-2 font-bold text-emerald-950">
                Ave de rapina — morto
              </p>
              <p className="mt-1 text-emerald-950/75">08/09/2026 · Rio</p>
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/browser-download-20261227T223639.879011878Z-1-82652_000.jpeg"
                )}
                alt="Foto do registro 82652 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 82652
              </p>
              <p className="mt-2 font-bold text-emerald-950">Macaco — morto</p>
              <p className="mt-1 text-emerald-950/75">
                12/08/2026 · Estrada Velha Tijuca
              </p>
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/browser-download-20261227T223821.224208726Z-2-75437_000.jpeg"
                )}
                alt="Foto do registro 75437 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 75437
              </p>
              <p className="mt-2 font-bold text-emerald-950">Cobra — morta</p>
              <p className="mt-1 text-emerald-950/75">29/03/2026 · Rio</p>
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/browser-download-20261227T223945.882860460Z-3-74700_000.jpeg"
                )}
                alt="Foto do registro 74700 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 74700
              </p>
              <p className="mt-2 font-bold text-emerald-950">Mico — morto</p>
              <p className="mt-1 text-emerald-950/75">
                22/03/2026 · Estrada Matriz
              </p>
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/browser-download-20261227T224021.282576811Z-4-73881_000.jpeg"
                )}
                alt="Foto do registro 73881 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 73881
              </p>
              <p className="mt-2 font-bold text-emerald-950">Mico — vivo</p>
              <p className="mt-1 text-emerald-950/75">
                08/03/2026 · Rua Wanderley Júnior
              </p>
            </li>{" "}
            <li className="border border-emerald-950/15 bg-white p-4">
              <Image
                src={asset(
                  "assets/images/siss-geo/browser-download-20261227T224052.372458580Z-5-50348_000.jpeg"
                )}
                alt="Foto do registro 50348 no SISS-Geo"
                width={640}
                height={480}
                className="mb-3 aspect-[4/3] w-full object-cover"
              />{" "}
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                Registro 50348
              </p>
              <p className="mt-2 font-bold text-emerald-950">Sagui — vivo</p>
              <p className="mt-1 text-emerald-950/75">
                04/12/2024 · Rua Wanderley Júnior
              </p>
            </li>{" "}
          </ul>
        </div>
      </section>{" "}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <p className="text-xs font-bold tracking-[0.28em] text-emerald-700 uppercase">
          Missões em campo
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-emerald-950 uppercase">
          Registros publicados
        </h2>
        <p className="mt-4 mb-10 max-w-3xl leading-relaxed text-neutral-700">
          Selecione uma categoria para consultar os álbuns públicos existentes:
          combate a incêndios, resgate de fauna, resgate de animais peçonhentos
          e apoio a unidades. Títulos, datas, descrições e fotografias são os
          mesmos já divulgados pela Brigada.
        </p>
        <Ocorrencias />
        <div className="mt-12 flex flex-wrap gap-3 border-t border-emerald-950/15 pt-8">
          <Link
            href={urls.atuacao()}
            className="bg-emerald-950 px-5 py-3 text-xs font-bold tracking-[0.18em] text-white uppercase transition hover:bg-emerald-800"
          >
            Conhecer nossa atuação
          </Link>
          <Link
            href={urls.gallery()}
            className="border border-emerald-950 px-5 py-3 text-xs font-bold tracking-[0.18em] text-emerald-950 uppercase transition hover:bg-emerald-950 hover:text-white"
          >
            Ver todos os trabalhos
          </Link>
        </div>
      </section>
    </main>
  );
}
