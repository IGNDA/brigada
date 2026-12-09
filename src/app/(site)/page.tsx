import Image from "next/image";
import Link from "next/link";
import GalleryVitrine from "@/components/gallery/gallery-vitrine";
import { urls, asset } from "@/lib/urls";
import { BRIGADE_CONFIG } from "@/config/brigade";
import {
  Flame,
  PawPrint,
  Flower2,
  BookOpen,
  Info,
  Target,
  Image as ImageIcon,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.52" y2="6.5" />
    </svg>
  );
}

const cadastroUrl =
  "https://muse.ai/s/cadastro-da-brigada-publico-cxf6xoxkxvxenxvfg/4IDU89W3BuRovJF-m16SbqmpjEPgi3ByEHLErFCAn60";

const whatsappUrl = BRIGADE_CONFIG.whatsappText.startsWith("http")
  ? BRIGADE_CONFIG.whatsappText
  : `https://api.whatsapp.com/send/?phone=5521966956140&text=${encodeURIComponent(BRIGADE_CONFIG.whatsappText)}&type=phone_number&app_absent=0`;

const instagramUrl =
  "https://www.instagram.com/1_brigada_de_operacoes_florest/";

const youtubeUrl = "https://www.youtube.com/@ignda1brigada";

const games = [
  {
    href: urls.jogosQuiz(),
    emoji: "🌱",
    level: "Nível I",
    tag: "Conhecimento",
    title: "Quiz Ambiental",
    description:
      "Responda perguntas sobre natureza e descubra seu nível de proteção ao planeta.",
  },
  {
    href: urls.jogosMemoria(),
    emoji: "🦜",
    level: "Nível II",
    tag: "Foco",
    title: "Jogo da Memória",
    description:
      "Encontre os pares de animais da Mata Atlântica que protegemos.",
  },
  {
    href: urls.jogosCacaPalavras(),
    emoji: "🔍",
    level: "Nível III",
    tag: "Agilidade",
    title: "Caça-Palavras",
    description: "Descubra palavras sobre meio ambiente escondidas na grade.",
  },
  {
    href: urls.jogosIncendio(),
    emoji: "🔥",
    level: "Nível IV",
    tag: "Ação",
    title: "Apague o Incêndio",
    description:
      "Corra contra o tempo e combata os focos antes que a floresta se perca.",
  },
];

export default function Home() {
  return (
    <>
      <section className="bg-forest-800 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
              Brigada voluntária de proteção ambiental no Rio de Janeiro
            </h1>
            <p className="mt-4 text-lg font-medium text-forest-100">
              {BRIGADE_CONFIG.instituteName}
            </p>
            <p className="mt-4 max-w-2xl text-base text-forest-50/90 sm:text-lg">
              {BRIGADE_CONFIG.description}. Resgate de animais silvestres,
              retirada segura de enxames de abelhas e educação ambiental —
              trabalho voluntário em defesa do meio ambiente carioca.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emergency-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emergency-700"
              >
                Fale com a Brigada
              </a>
              <Link
                href={urls.quemSomos()}
                className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Quem somos
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-4 border-forest-50/20 bg-forest-900 shadow-lg ring-1 ring-black/40">
              <Image
                src={asset("/assets/images/hero.jpg")}
                alt={`Equipe da ${BRIGADE_CONFIG.name} em ação de proteção ambiental no Rio de Janeiro`}
                width={800}
                height={1000}
                priority
                sizes="(min-width: 1024px) 448px, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-5 sm:px-6 sm:pb-20 mt-5">
        <a
          href={cadastroUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir o cadastro de brigadistas e certificados (abre em nova aba)"
          className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-gradient-to-br from-forest-800 to-forest-900 p-8 text-white shadow-lg ring-1 ring-black/10 transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:p-10"
        >
          <ShieldCheck
            className="pointer-events-none absolute -right-6 -top-6 h-48 w-48 text-white/5"
            aria-hidden="true"
          />

          <div className="relative flex items-start gap-4 sm:items-center">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20"
              aria-hidden="true"
            >
              <ShieldCheck className="h-7 w-7" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-forest-200">
                Protegendo o hoje para garantir o amanhã
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Cadastro e Certificados
              </h2>
              <p className="mt-2 max-w-xl text-forest-100">
                Consulte a lista de brigadistas cadastrados, com matrícula,
                graduação e o certificado do curso.
              </p>
            </div>
          </div>

          <span className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-forest-900 transition-colors group-hover:bg-forest-50">
            Consultar cadastro
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </section>

      <section className="bg-forest-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-forest-600">
              Siga e compartilhe
            </p>
            <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
              Acompanhe a Brigada nas redes
            </h2>
            <p className="mt-3 text-forest-700">
              Vídeos, bastidores e resgates em primeira mão. Assista no YouTube
              e siga o Instagram para apoiar o trabalho voluntário no Rio de
              Janeiro.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir o canal da Brigada no YouTube"
              className="social-banner"
            >
              <Image
                src={asset("/assets/social/youtube.png")}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="social-banner__image"
              />
              <span
                className="social-banner__overlay social-banner__overlay--youtube"
                aria-hidden="true"
              >
                <span className="social-banner__icon">
                  <YoutubeIcon className="h-6 w-6" />
                </span>
                <span className="social-banner__content">
                  <span className="social-banner__brand">YouTube</span>
                  <span className="social-banner__handle">@ignda1brigada</span>
                  <span className="social-banner__cta">
                    Inscreva-se
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </span>
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir o perfil da Brigada no Instagram"
              className="social-banner"
            >
              <Image
                src={asset("/assets/social/instagram.png")}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="social-banner__image"
              />
              <span
                className="social-banner__overlay social-banner__overlay--instagram"
                aria-hidden="true"
              >
                <span className="social-banner__icon">
                  <InstagramIcon className="h-6 w-6" />
                </span>
                <span className="social-banner__content">
                  <span className="social-banner__brand">Instagram</span>
                  <span className="social-banner__handle">
                    @1_brigada_de_operacoes_florest
                  </span>
                  <span className="social-banner__cta">
                    Seguir
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div className="space-y-8 text-forest-800">
            <h2 className="text-2xl font-bold text-forest-900">
              O que fazemos
            </h2>
            <p className="text-lg leading-relaxed">
              A <strong>Brigada Ivan Moraes</strong> atua em quatro frentes
              integradas para a proteção ambiental no Rio de Janeiro:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="flex-shrink-0 text-forest-600 flex h-7 w-7 items-center justify-center rounded-lg bg-forest-100">
                  <Flame className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="pt-0.5">
                  <strong>Combate e prevenção de incêndios florestais</strong> —
                  monitoramento, aceiros, combate direto e capacitação.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 text-forest-600 flex h-7 w-7 items-center justify-center rounded-lg bg-forest-100">
                  <PawPrint className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="pt-0.5">
                  <strong>Resgate de fauna silvestre</strong> — atendimento a
                  animais em risco, parceria com CETAS e centros de
                  reabilitação.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 text-forest-600 flex h-7 w-7 items-center justify-center rounded-lg bg-forest-100">
                  <Flower2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="pt-0.5">
                  <strong>Preservação de polinizadores</strong> — retirada
                  segura de enxames de abelhas, destinação a apiários e mata
                  nativa.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 text-forest-600 flex h-7 w-7 items-center justify-center rounded-lg bg-forest-100">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="pt-0.5">
                  <strong>Educação ambiental</strong> — palestras, trilhas,
                  oficinas e materiais para escolas e comunidades.
                </span>
              </li>
            </ul>
            <p className="mt-8 text-lg leading-relaxed">
              Atuamos em remanescentes de <strong>Mata Atlântica</strong>,
              parques urbanos (Tijuca, Pedra Branca, Mendanha), unidades de
              conservação e áreas de interface urbano-florestal do Rio de
              Janeiro.
            </p>
          </div>

          <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h3 className="font-semibold text-forest-900 mb-4">
              Acesso rápido
            </h3>
            <nav className="space-y-2">
              <Link
                href={urls.quemSomos()}
                className="flex gap-3 rounded-lg p-3 text-forest-700 transition-colors hover:bg-forest-50"
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <Info className="h-4 w-4" />
                </span>
                <span>Quem somos</span>
              </Link>
              <Link
                href={urls.atuacao()}
                className="flex gap-3 rounded-lg p-3 text-forest-700 transition-colors hover:bg-forest-50"
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <Target className="h-4 w-4" />
                </span>
                <span>Nossa atuação</span>
              </Link>
              <Link
                href={urls.gallery()}
                className="flex gap-3 rounded-lg p-3 text-forest-700 transition-colors hover:bg-forest-50"
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <ImageIcon className="h-4 w-4" />
                </span>
                <span>Galeria de trabalhos</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 rounded-lg p-3 text-forest-700 transition-colors hover:bg-forest-50"
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span>Fale conosco (WhatsApp)</span>
              </a>
            </nav>
          </div>
        </div>
      </section>

      <section id="nossa-gente" className="scroll-mt-24">
        <GalleryVitrine />
      </section>

      <section className="games-area bg-forest-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-forest-400">
              Área de jogos
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Escolha sua missão
            </h2>
            <p className="mt-3 text-forest-200">
              Treine seus reflexos, teste seu conhecimento e proteja a natureza
              — tudo isso jogando.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {games.map((game) => (
              <Link
                key={game.href}
                href={game.href}
                className="games-card group"
                aria-label={`Jogar ${game.title}`}
              >
                <span className="games-card__emoji" aria-hidden="true">
                  {game.emoji}
                </span>
                <span className="games-card__level">
                  {game.level} · {game.tag}
                </span>
                <h3 className="mt-1 text-lg font-black text-white">
                  {game.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-forest-200/85">
                  {game.description}
                </p>
                <span className="games-card__cta">
                  Jogar agora
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href={urls.jogos()}
              className="inline-flex items-center gap-2 rounded-full border border-forest-400/40 bg-white/5 px-6 py-3 text-sm font-bold text-forest-100 backdrop-blur-sm transition-all hover:border-forest-400 hover:bg-forest-400/10"
            >
              Ver todos os jogos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-forest-800 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-forest-200">
            Entre em contato
          </p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Encontrou algo? Fale com a Brigada
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-forest-100">
            Animal silvestre ferido, enxame de abelhas, foco de incêndio ou
            dúvida ambiental. Estamos à disposição.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-emergency-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emergency-700"
            >
              <span>WhatsApp</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Instagram</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
            <Link
              href={urls.atuacao()}
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Como atuar</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
