import Image from "next/image";
import Link from "next/link";
import { urls, asset } from "@/lib/urls";
import { BRIGADE_CONFIG } from "@/config/brigade";
const postos = [
  "Comando",
  "Subcomando",
  "Coordenação de Operações",
  "Chefes de Equipe",
  "Brigadistas",
  "Aspirantes em formação",
];
const frentes = [
  {
    t: "Prevenção",
    d: "Educação ambiental, orientação à comunidade e redução de riscos antes que o fogo comece.",
    h: urls.atuacao(),
  },
  {
    t: "Combate",
    d: "Apoio voluntário organizado no enfrentamento a incêndios florestais e ocorrências ambientais.",
    h: urls.ocorrencias(),
  },
  {
    t: "Salvamento e fauna",
    d: "Cuidado com animais silvestres, resgate e encaminhamento responsável.",
    h: urls.ocorrencias(),
  },
  {
    t: "Educação infantil",
    d: "Jogos e quiz para crianças aprenderem a proteger a natureza brincando.",
    h: urls.jogosQuiz(),
  },
];
export default function Home() {
  return (
    <>
      <section
        className="bg-[#062e1b] bg-cover bg-center text-white"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(6,46,27,.96),rgba(6,46,27,.78) 55%,rgba(6,46,27,.45)),url(${asset("/images/hero/equipe-campo.jpeg")})`,
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#e7c65a]">
              Ordem do dia · Proteção ambiental voluntária
            </p>
            <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">
              1ª Brigada de Operações Florestais RJ (Brigada Ivan Moraes)
            </h1>
            <p className="mt-2 text-lg font-bold uppercase tracking-widest text-[#e7c65a]">
              Prevenir · Combater · Salvar
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50">
              {BRIGADE_CONFIG.slogan} Somos 28 brigadistas voluntários do{" "}
              {BRIGADE_CONFIG.instituteName}, com sede na{" "}
              {BRIGADE_CONFIG.address}, atuando com disciplina, hierarquia e
              compromisso com a vida e com o meio ambiente no Rio de Janeiro.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={urls.quemSomos()}
                className="rounded bg-[#c9a227] px-5 py-3 text-sm font-black text-[#062e1b]"
              >
                Conheça a Brigada
              </Link>
              <Link
                href={urls.cadastro()}
                className="rounded border-2 border-[#c9a227] px-5 py-3 text-sm font-black text-white"
              >
                Aliste-se como voluntário
              </Link>
              <Link
                href={urls.jogosQuiz()}
                className="rounded bg-white px-5 py-3 text-sm font-black text-[#062e1b]"
              >
                Jogos e quiz infantil
              </Link>
            </div>
          </div>
          <div className="order-first flex w-full max-w-full items-center justify-between gap-3 sm:gap-4 lg:order-none lg:w-auto lg:justify-center">
            <Image
              src={asset("/assets/global/logo.svg")}
              alt="Logotipo oficial da Brigada Ivan Moraes"
              width={240}
              height={240}
              className="h-36 w-36 shrink-0 object-contain sm:h-56 sm:w-56"
              priority
            />
            <div className="flex shrink-0 flex-col items-center gap-2 sm:gap-3">
              <span className="flex h-12 w-16 items-center justify-center rounded bg-white p-1 sm:h-14 sm:w-20">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/d/db/FAO_logo.svg"
                  alt="FAO"
                  width={80}
                  height={56}
                  className="max-h-full w-auto object-contain"
                />
              </span>
              <span className="flex h-12 w-16 items-center justify-center rounded bg-white p-1 sm:h-14 sm:w-20">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Flag_of_the_United_Nations.svg"
                  alt="ONU"
                  width={80}
                  height={56}
                  className="max-h-full w-auto object-contain"
                />
              </span>
              <span className="flex h-12 w-16 items-center justify-center rounded bg-white p-1 sm:h-14 sm:w-20">
                <Image
                  src="https://www.gov.br/mma/pt-br/composicao/secex/dea/programas-e-projetos/-salas-verdes/salas-verdes/@@govbr.institucional.banner/e4b90445-43bd-444f-bf2c-448c168d7f6e/@@images/32c68318-da20-4f5f-abf6-3db57d3a40c8.png"
                  alt="Salas Verdes"
                  width={80}
                  height={56}
                  className="max-h-full w-auto object-contain"
                />{" "}
              </span>{" "}
              <a
                href="https://sissgeo.fiocruz.br/"
                target="_blank"
                rel="noreferrer"
                title="SISS-Geo Fiocruz — registro institucional"
                className="flex h-12 w-16 flex-col items-center justify-center overflow-hidden rounded bg-white p-1 text-center shadow-lg ring-1 ring-white/40 sm:h-14 sm:w-20"
              >
                <span className="text-sm font-black leading-none text-emerald-800">
                  SISS-Geo
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                  Fiocruz
                </span>
              </a>{" "}
              <p className="w-16 text-center text-[10px] font-semibold leading-tight text-white/90 sm:w-20">
                Registro institucional no SISS-Geo Fiocruz
              </p>
              <span
                title="Reconhecimento IBAMA/RJ 2026"
                className="flex h-12 w-16 items-center justify-center overflow-hidden rounded bg-white p-1 shadow-sm ring-1 ring-emerald-900/10 sm:h-14 sm:w-20"
              >
                <Image
                  src={asset("/assets/images/logo-ibama.png")}
                  alt="IBAMA"
                  width={80}
                  height={56}
                  className="max-h-full w-auto object-contain"
                />
              </span>
              <p className="w-16 text-center text-[10px] font-semibold leading-tight text-white/90 sm:w-20">
                Reconhecimento IBAMA/RJ 2026
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-[#c9a227]/50 bg-[#0b3d24]">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 text-center sm:px-6 lg:grid-cols-4">
            <div>
              <strong className="block text-3xl text-[#e7c65a]">28</strong>
              <span className="text-xs font-bold uppercase tracking-widest">
                Brigadistas
              </span>
            </div>
            <div>
              <strong className="block text-3xl text-[#e7c65a]">3</strong>
              <span className="text-xs font-bold uppercase tracking-widest">
                Frentes de missão
              </span>
            </div>
            <div>
              <strong className="block text-lg text-[#e7c65a]">
                Senador Vasconcelos
              </strong>
              <span className="text-xs font-bold uppercase tracking-widest">
                Sede da Brigada
              </span>
            </div>
            <div>
              <strong className="block text-lg text-[#e7c65a]">
                Voluntariado
              </strong>
              <span className="text-xs font-bold uppercase tracking-widest">
                Sem vínculo governamental
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-black text-[#062e1b] sm:text-3xl">
          Missão institucional
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed">
          Prevenir incêndios, combater focos com responsabilidade e salvar vidas
          — humanas e da fauna. A Brigada é uma organização voluntária da
          sociedade civil: não é órgão público e não afirma vínculo com governo
          ou corporações oficiais.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {frentes.map((f) => (
            <article
              key={f.t}
              className="border border-emerald-900/20 border-t-8 border-t-[#c9a227] bg-white p-5 shadow-sm"
            >
              <h3 className="font-black text-[#0b3d24]">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed">{f.d}</p>
              <Link
                href={f.h}
                className="mt-4 inline-block text-sm font-black uppercase text-[#14532d] underline decoration-[#c9a227] decoration-2"
              >
                Saiba mais
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#0b3d24] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">
              Hierarquia e postos
            </h2>
            <p className="mt-3 leading-relaxed text-emerald-50">
              Disciplina e cadeia de comando claras para cada operação, do
              planejamento à execução em campo.
            </p>
            <ol className="mt-6 space-y-2">
              {postos.map((p, i) => (
                <li
                  key={p}
                  className="flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-3"
                >
                  <span className="rank-stripes" aria-hidden="true">
                    {Array.from({ length: postos.length - i }).map((_, j) => (
                      <i key={j} />
                    ))}
                  </span>
                  <span className="font-bold uppercase tracking-wide">{p}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">
              Comando e efetivo
            </h2>
            <div className="mt-6 space-y-4">
              <article className="border-2 border-l-[12px] border-[#c9a227] bg-[#fffdf3] p-7 text-[#17251c] shadow-lg ring-4 ring-[#c9a227]/30">
                <h3 className="font-black text-[#0b3d24]">
                  <span className="mb-2 block text-xs font-black uppercase tracking-[0.25em] text-[#8a6d00]">
                    ★ Presidente da Brigada
                  </span>
                  <span className="block text-2xl font-black uppercase leading-tight">
                    Leandro — Presidente e Comando da Brigada
                  </span>
                </h3>
                <ul
                  aria-label="Selos de certificados pessoais de Leandro"
                  className="mt-5 grid gap-3 sm:grid-cols-2"
                >
                  <li className="rounded-lg border-2 border-[#c9a227] bg-[#fbf0c3] px-4 py-3 text-center shadow-sm">
                    <span className="block text-base font-black uppercase tracking-wide text-[#062e1b]">
                      🏅 Selo FAO — certificado pessoal
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#6b5700]">
                      de Leandro, presidente da Brigada
                    </span>
                  </li>
                  <li className="rounded-lg border-2 border-[#c9a227] bg-[#fbf0c3] px-4 py-3 text-center shadow-sm">
                    <span className="block text-base font-black uppercase tracking-wide text-[#062e1b]">
                      🏅 Selo ONU — certificado pessoal
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#6b5700]">
                      de Leandro, presidente da Brigada
                    </span>
                  </li>
                </ul>
                <p className="mt-4 border-t border-[#e7d98a] pt-3 text-xs italic leading-relaxed text-slate-500">
                  Certificados pessoais junto à FAO e à ONU, exibidos nos selos
                  acima. Trata-se de qualificação pessoal do presidente, não de
                  certificação institucional nem de vínculo da Brigada com a FAO
                  ou com a ONU.
                </p>
              </article>
              <article className="border-l-8 border-[#14532d] bg-white p-5 text-[#17251c]">
                <h3 className="font-black text-[#0b3d24]">
                  Flora — Brigadista
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  Integrante do efetivo voluntário da Brigada.
                </p>
              </article>
              <article className="border-l-8 border-[#14532d] bg-white p-5 text-[#17251c]">
                <h3 className="font-black text-[#0b3d24]">
                  Efetivo: 28 brigadistas
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  Voluntários formados e em formação permanente, organizados por
                  equipes e postos.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="border-l-8 border-[#14532d] bg-white p-6 shadow-sm">
          <p className="text-xs font-black uppercase text-[#14532d]">
            Salas Verdes
          </p>
          <h2 className="mt-2 text-2xl font-black text-[#0b3d24]">
            Projeto nº 733 enviado — Sala Verde Brigada Mirim Florestal
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
            Projeto enviado ao programa Salas Verdes para a Sala Verde Brigada
            Mirim Florestal. O envio do projeto não significa aprovação ou
            certificação institucional.
          </p>
          <strong className="mt-4 inline-block rounded-full border px-3 py-1">
            ✓ Salas Verdes · Projeto 733 · Enviado
          </strong>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-black text-[#062e1b] sm:text-3xl">
          Acesso rápido
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Quem somos", urls.quemSomos()],
            ["Nossa atuação", urls.atuacao()],
            ["Ocorrências realizadas", urls.ocorrencias()],
            ["Nossos trabalhos", urls.gallery()],
            ["Jogos e quiz para crianças", urls.jogosQuiz()],
            ["Perguntas frequentes", urls.faq()],
            ["Cadastro de voluntários", urls.cadastro()],
          ].map(([t, h]) => (
            <Link
              key={t}
              href={h}
              className="border border-emerald-900/20 bg-white px-5 py-4 font-black uppercase tracking-wide text-[#0b3d24] shadow-sm hover:border-[#c9a227]"
            >
              {t} →
            </Link>
          ))}
        </div>
        <div className="mt-10 border-2 border-[#c9a227] bg-white p-6">
          <h2 className="text-xl font-black text-[#062e1b]">
            Quartel-general / Sede
          </h2>
          <p className="mt-2">{BRIGADE_CONFIG.address}</p>
          <p className="mt-1">
            E-mail:{" "}
            <a
              className="font-bold underline"
              href={`mailto:${BRIGADE_CONFIG.email}`}
            >
              {BRIGADE_CONFIG.email}
            </a>{" "}
            · Telefone/WhatsApp:{" "}
            <a
              className="font-bold underline"
              href={BRIGADE_CONFIG.whatsappUrl}
            >
              {BRIGADE_CONFIG.phoneDisplay}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
