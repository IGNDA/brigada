import Image from "next/image";
import Link from "next/link";
import SiteNav from "./site-nav";
import { urls, asset } from "@/lib/urls";
import { BRIGADE_CONFIG } from "@/config/brigade";
export default function Header() {
  return (
    <header className="sticky top-0 z-50 shadow-lg">
      <div className="bg-[#062e1b] text-[#e7c65a]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] sm:px-6">
          <span>Prevenir · Combater · Salvar</span>
          <span className="hidden sm:inline">
            Organização voluntária — sem vínculo governamental
          </span>
          <span className="rank-stripes" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="border-b-4 border-[#c9a227] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={urls.home()} className="flex shrink-0 items-center gap-3">
            <Image
              src={asset("/assets/global/logo.svg")}
              alt={`Logotipo da ${BRIGADE_CONFIG.name}`}
              width={64}
              height={64}
              className="h-14 w-14 flex-shrink-0 object-contain sm:h-16 sm:w-16"
              priority
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#14532d]">
                {BRIGADE_CONFIG.instituteName}
              </span>
              <span className="text-lg font-black uppercase tracking-wide text-[#062e1b] sm:text-2xl">
                {BRIGADE_CONFIG.name}
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-600">
                Proteção ambiental · Rio de Janeiro
              </span>
            </span>
          </Link>
          <figure className="order-3 hidden w-full shrink-0 flex-col items-center gap-1 md:flex xl:order-none xl:w-auto">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/FAO_logo.svg/512px-FAO_logo.svg.png"
                alt="FAO"
                className="h-10 w-10 object-contain"
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_the_United_Nations.svg/512px-Flag_of_the_United_Nations.svg.png"
                alt="ONU"
                className="h-10 w-14 object-contain"
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://www.gov.br/mma/pt-br/assuntos/educacao-ambiental/salas-verdes/@@images/image"
                alt="Salas Verdes"
                className="h-10 w-14 object-contain"
                loading="lazy"
              />
            </div>
            <figcaption className="text-[10px] font-bold uppercase tracking-widest text-[#14532d]">
              Certificação do presidente
            </figcaption>
          </figure>
          <SiteNav />
        </div>
      </div>
    </header>
  );
}
