import { urlsFull } from "@/lib/urls";
import { BRIGADE_CONFIG } from "@/config/brigade";
const entretenimento = [
  { label: "Jogos", href: urlsFull.jogos() },
  { label: "Quiz Ambiental", href: urlsFull.jogosQuiz() },
  { label: "Jogo da Memória", href: urlsFull.jogosMemoria() },
  { label: "Caça-Palavras", href: urlsFull.jogosCacaPalavras() },
  { label: "Apague o Incêndio", href: urlsFull.jogosIncendio() },
];
const sociais = [
  { label: "YouTube", href: "https://www.youtube.com/@ignda1brigada" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/1_brigada_de_operacoes_florest/",
  },
];
export default function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer className="border-t-8 border-[#c9a227] bg-[#062e1b] text-emerald-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-black uppercase tracking-wide text-white">
            {BRIGADE_CONFIG.name}
          </p>
          <p className="mt-1 text-sm font-bold uppercase tracking-[0.2em] text-[#e7c65a]">
            1ª Brigada de Operações Florestais RJ — Brigada Ivan Moraes
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            {BRIGADE_CONFIG.instituteName} (IGNDA) — CNPJ 54.406.656/0001-38
          </p>
          <p className="mt-2 text-sm">
            Organização voluntária da sociedade civil, sem vínculo
            governamental. Prevenir · Combater · Salvar. Protegendo o hoje para
            garantir o amanhã.
          </p>
        </div>
        <div>
          <h3 className="font-black uppercase tracking-widest text-[#e7c65a]">
            Sede / Contato
          </h3>
          <p className="mt-3 text-sm leading-relaxed">
            {BRIGADE_CONFIG.address}
          </p>
          <p className="mt-2 text-sm">
            <a className="underline" href={`mailto:${BRIGADE_CONFIG.email}`}>
              {BRIGADE_CONFIG.email}
            </a>
            <br />
            <a className="underline" href="tel:+5521966956140">
              {BRIGADE_CONFIG.phoneDisplay}
            </a>
          </p>
        </div>
        <div>
          <h3 className="font-black uppercase tracking-widest text-[#e7c65a]">
            Entretenimento
          </h3>
          <nav aria-label="Entretenimento">
            <ul className="mt-3 space-y-2 text-sm">
              {entretenimento.map((l) => (
                <li key={l.label}>
                  <a
                    className="hover:text-[#e7c65a] hover:underline"
                    href={l.href}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div>
          <h3 className="font-black uppercase tracking-widest text-[#e7c65a]">
            Redes sociais
          </h3>
          <nav aria-label="Redes sociais">
            <ul className="mt-3 space-y-2 text-sm">
              {sociais.map((l) => (
                <li key={l.label}>
                  <a
                    className="hover:text-[#e7c65a] hover:underline"
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <h3 className="mt-6 font-black uppercase tracking-widest text-[#e7c65a]">
            Administração
          </h3>
          <nav aria-label="Administração">
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  className="hover:text-[#e7c65a] hover:underline"
                  href={urlsFull.admin()}
                >
                  Área administrativa
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs uppercase tracking-widest sm:px-6">
          <span>
            © {ano} {BRIGADE_CONFIG.name}
          </span>
          <span className="rank-stripes" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </footer>
  );
}
