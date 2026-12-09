"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { urls } from "@/lib/urls";
import { BRIGADE_CONFIG } from "@/config/brigade";

type NavItem = { label: string; href: string; external?: boolean };

const navItems: NavItem[] = [
  { label: "Início", href: urls.home() },
  { label: "Quem somos", href: urls.quemSomos() },
  { label: "Nossa atuação", href: urls.atuacao() },
  { label: "Nossos trabalhos", href: urls.gallery() },
  { label: "Perguntas frequentes", href: urls.faq() },
  {
    label: "Cadastro e Certificados",
    href: "https://muse.ai/s/cadastro-da-brigada-publico-cxf6xoxkxvxenxvfg/4IDU89W3BuRovJF-m16SbqmpjEPgi3ByEHLErFCAn60",
    external: true,
  },
];

const whatsappUrl = BRIGADE_CONFIG.whatsappText.startsWith("http")
  ? BRIGADE_CONFIG.whatsappText
  : `https://api.whatsapp.com/send/?phone=5521966956140&text=${encodeURIComponent(BRIGADE_CONFIG.whatsappText)}&type=phone_number&app_absent=0`;

function ExternalIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 6H18v4.5M18 6l-7.5 7.5M10 6H7a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3"
      />
    </svg>
  );
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const isActive = (item: NavItem) => {
    if (item.external) return false;
    if (item.href === urls.home())
      return pathname === urls.home() || pathname === "/";
    return pathname.startsWith(item.href);
  };

  const renderItem = (
    item: NavItem,
    baseClass: string,
    onClick?: () => void
  ) => {
    const className = `${baseClass} ${
      isActive(item)
        ? "bg-forest-700 text-white"
        : "text-forest-800 hover:bg-forest-100 hover:text-forest-900"
    }`;

    if (item.external) {
      return (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={`${className} inline-flex items-center gap-1.5`}
        >
          {item.label}
          <ExternalIcon />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      );
    }

    return (
      <Link href={item.href} onClick={onClick} className={className}>
        {item.label}
      </Link>
    );
  };

  const panel = open
    ? createPortal(
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="absolute right-0 top-0 h-full w-72 max-w-[85vw] overflow-y-auto bg-white shadow-xl transition-transform duration-300"
            style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
            aria-label="Menu de navegação"
          >
            <div className="flex items-center justify-between border-b border-forest-100 px-4 py-3">
              <span className="text-sm font-bold text-forest-900">
                {BRIGADE_CONFIG.name}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-forest-900 transition-colors hover:bg-forest-100"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <div key={item.href} className="flex flex-col">
                  {renderItem(
                    item,
                    "rounded-md px-3 py-3 text-base font-medium transition-colors",
                    () => setOpen(false)
                  )}
                </div>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-lg bg-emergency-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-emergency-700"
              >
                Falar com a Brigada
              </a>
            </nav>
          </aside>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <nav className="flex items-center gap-4 text-sm font-medium">
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              {renderItem(
                item,
                "rounded-md px-3 py-2 whitespace-nowrap transition-colors"
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-forest-900 transition-colors hover:bg-forest-100 lg:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
      {panel}
    </>
  );
}
