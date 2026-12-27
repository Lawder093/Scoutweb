"use client";

import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { useMemo, useRef } from "react";
import type { LibraryResource } from "@/lib/content/types";
import { LibraryResourceCard } from "./library-resource-card";

const MAX_SHELF_ITEMS = 8;

function Shelf({ title, description, resources, id }: { title: string; description: string; resources: LibraryResource[]; id: string }) {
  const shelfRef = useRef<HTMLDivElement | null>(null);

  function moveShelf(direction: "previous" | "next") {
    shelfRef.current?.scrollBy({ left: direction === "next" ? 420 : -420, behavior: "smooth" });
  }

  return (
    <section aria-labelledby={`${id}-title`} className="border-t border-ink/10 py-12 first:border-t-0 sm:py-16">
      <div className="mb-6 flex items-end justify-between gap-5">
        <div>
          <p className="eyebrow text-primary"><BookOpen size={14} aria-hidden="true" /> Colección</p>
          <h2 id={`${id}-title`} className="display-title mt-3 text-3xl leading-none sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink/60 sm:text-base">{description}</p>
        </div>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button type="button" onClick={() => moveShelf("previous")} aria-label={`Ver recursos anteriores de ${title}`} className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-primary hover:text-primary"><ArrowLeft size={17} /></button>
          <button type="button" onClick={() => moveShelf("next")} aria-label={`Ver más recursos de ${title}`} className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-primary hover:text-primary"><ArrowRight size={17} /></button>
        </div>
      </div>
      <div ref={shelfRef} tabIndex={0} role="region" aria-label={`Estantería ${title}`} className="library-shelf__scroller flex gap-5 overflow-x-auto pb-5 pr-5 focus-ring sm:gap-6">
        {resources.map((resource) => <LibraryResourceCard key={resource.id} resource={resource} variant="shelf" />)}
      </div>
      <a href="#recursos" className="focus-ring mt-3 inline-flex min-h-11 items-center rounded-full border border-ink/15 px-4 py-2.5 text-sm font-extrabold text-secondary transition-colors hover:border-primary hover:text-primary">Ver todo</a>
    </section>
  );
}

export function LibraryShelves({ resources }: { resources: LibraryResource[] }) {
  const shelves = useMemo(() => {
    const newest = [...resources].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, MAX_SHELF_ITEMS);
    const categories = Array.from(new Set(resources.flatMap((resource) => resource.categories).filter(Boolean)));
    return [
      ...(newest.length > 0 ? [{ id: "recien-anadidos", title: "Recién añadidos", description: "Las publicaciones más recientes que se han incorporado a la colección.", resources: newest }] : []),
      ...categories.map((category) => ({
        id: `coleccion-${category.toLocaleLowerCase("es").replace(/[^a-z0-9]+/g, "-")}`,
        title: category,
        description: `Recursos de ${category.toLocaleLowerCase("es")} para leer, adaptar y compartir.`,
        resources: resources.filter((resource) => resource.categories.includes(category)).slice(0, MAX_SHELF_ITEMS),
      })),
    ];
  }, [resources]);

  if (shelves.length === 0) return null;

  return <section className="apple-module apple-module--paper px-4 py-10 sm:px-6 sm:py-14"><div className="mx-auto max-w-[1180px]"><div className="mb-8"><span className="eyebrow text-secondary">Explorar por estanterías</span><h2 className="display-title mt-4 text-4xl sm:text-6xl">Encuentra tu próximo recurso</h2></div>{shelves.map((shelf) => <Shelf key={shelf.id} {...shelf} />)}</div></section>;
}
