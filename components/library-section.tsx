import type { LibraryResource } from "@/lib/content/types";
import { LibraryBrowser } from "./library-browser";
import { LibraryShelves } from "./library-shelves";

export function LibrarySection({ resources }: { resources: LibraryResource[] }) {
  return (
    <>
      <section className="apple-module apple-module--mist px-4 pb-14 pt-20 sm:px-6 sm:pb-20 sm:pt-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-16">
          <div>
            <span className="eyebrow text-secondary">Biblioteca de la asociación</span>
            <h1 className="display-title mt-5 max-w-4xl text-5xl leading-[0.88] sm:text-7xl lg:text-8xl">Leer, adaptar,<br /><span className="text-primary">compartir</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/65 sm:text-xl">Una colección viva de publicaciones, documentos y herramientas para acompañar procesos de educación popular.</p>
          </div>
          <div className="rounded-[1.6rem] border border-ink/10 bg-white/75 p-6 shadow-card sm:p-8">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-primary">Una biblioteca para hacer comunidad</p>
            <p className="mt-4 text-base leading-7 text-ink/65">Explora las portadas, encuentra una herramienta y llévala a tu territorio.</p>
            <a href="#recursos" className="focus-ring mt-6 inline-flex min-h-11 items-center rounded-full bg-secondary px-5 py-3 text-sm font-extrabold text-white transition-transform duration-200 hover:-translate-y-0.5">Explorar toda la colección</a>
          </div>
        </div>
      </section>
      <LibraryShelves resources={resources} />
      <LibraryBrowser resources={resources} />
    </>
  );
}
