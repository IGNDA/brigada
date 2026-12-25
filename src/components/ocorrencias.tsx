"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchGallery } from "@/lib/api";
import {
  CATEGORIES,
  itemImageUrl,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/gallery";

type Filter =
  | "all"
  | "incendios"
  | "resgates"
  | "peconhentos"
  | "apoio";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Todas as ocorrências" },
  { key: "incendios", label: "Combate a incêndios" },
  { key: "resgates", label: "Resgate de fauna" },
  { key: "peconhentos", label: "Resgate de animais peçonhentos" },
  { key: "apoio", label: "Apoio a unidades" },
];

const PECONHENTOS =
  /peçonhent|cobra|serpente|jiboia|jararaca|coral|escorpi|aranha/i;
const APOIO = /apoio|unidade|batalh|quartel|defesa civil|bombeiros/i;

function itemText(item: GalleryItem) {
  return `${item.title} ${item.description ?? ""}`;
}

function matchesFilter(item: GalleryItem, filter: Filter) {
  if (filter === "all") {
    return (
      item.category === "incendios" ||
      item.category === "resgates" ||
      APOIO.test(itemText(item))
    );
  }
  if (filter === "peconhentos") {
    return item.category === "resgates" && PECONHENTOS.test(itemText(item));
  }
  if (filter === "apoio") return APOIO.test(itemText(item));
  if (filter === "resgates") {
    return item.category === "resgates" && !PECONHENTOS.test(itemText(item));
  }
  return item.category === filter;
}

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("pt-BR");
}

export default function Ocorrencias() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchGallery()
      .then((manifest) => {
        if (!active) return;
        setItems(manifest.items ?? []);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const albums = useMemo(() => {
    const visible = items.filter((item) => matchesFilter(item, filter));
    const grouped = new Map<string, GalleryItem[]>();
    for (const item of visible) {
      const key = `${item.category}::${item.title}`;
      grouped.set(key, [...(grouped.get(key) ?? []), item]);
    }
    return Array.from(grouped.entries()).map(([key, photos]) => ({
      key,
      photos,
      first: photos[0],
    }));
  }, [filter, items]);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar ocorrências"
      >
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className={`border px-4 py-2 text-xs font-bold tracking-[0.18em] uppercase transition ${
              filter === key
                ? "border-emerald-950 bg-emerald-950 text-white"
                : "border-emerald-950/25 bg-white text-emerald-950 hover:border-emerald-950"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="border-l-4 border-amber-400 bg-emerald-50 px-5 py-4 font-semibold text-emerald-900">
          Carregando ocorrências realizadas…
        </p>
      ) : albums.length === 0 ? (
        <p className="border-l-4 border-amber-400 bg-emerald-50 px-5 py-4 font-semibold text-emerald-900">
          Nenhuma ocorrência publicada nesta categoria até o momento.
        </p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {albums.map(({ key, photos, first }) => {
            const category = first.category as GalleryCategory;
            const date = formatDate(first.date || first.createdAt);
            const expanded = open === key;
            return (
              <article
                key={key}
                className="overflow-hidden border border-emerald-950/15 bg-white shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={itemImageUrl(first)}
                  alt={first.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t-4 border-amber-400 p-6">
                  <p className="text-[11px] font-bold tracking-[0.22em] text-emerald-700 uppercase">
                    {CATEGORIES[category]?.label ?? category}
                    {date ? ` · ${date}` : ""}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight text-emerald-950 uppercase">
                    {first.title}
                  </h3>
                  {first.description ? (
                    <p className="mt-3 leading-relaxed text-neutral-700">
                      {first.description}
                    </p>
                  ) : null}
                  <p className="mt-3 text-sm font-semibold text-neutral-600">
                    {photos.length}{" "}
                    {photos.length === 1
                      ? "foto publicada"
                      : "fotos publicadas"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : key)}
                    aria-expanded={expanded}
                    className="mt-5 border border-emerald-950 px-4 py-2 text-xs font-bold tracking-[0.18em] text-emerald-950 uppercase transition hover:bg-emerald-950 hover:text-white"
                  >
                    {expanded ? "Fechar registro" : "Ver fotos da ocorrência"}
                  </button>
                  {expanded ? (
                    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {photos.map((photo) => (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          key={photo.id}
                          src={itemImageUrl(photo)}
                          alt={photo.title}
                          loading="lazy"
                          className="aspect-square w-full object-cover"
                        />
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
