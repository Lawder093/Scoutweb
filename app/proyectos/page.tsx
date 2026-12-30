import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Music2 } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { choirDescription, choirPerformances, choirTitle } from "@/content/coro-esperanza";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos",
  description: "Proyectos culturales y comunitarios de la Comunidad Crítica de Escultismo Popular.",
  path: "/proyectos",
});

export default function ProyectosPage() {
  const [featuredPerformance] = choirPerformances;
  return (
    <>
      <SiteHeader />
      <main id="contenido-principal" tabIndex={-1} className="pt-20 sm:pt-16">
        <section className="section-shell apple-intro py-20 sm:py-28">
          <span className="eyebrow">Proyectos</span>
          <h1 className="display-title mt-6 max-w-4xl text-5xl leading-[0.9] sm:text-8xl">Ideas que toman <span className="text-primary">forma</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/65 sm:text-xl">Iniciativas que convierten la educación, la música y el encuentro en oportunidades concretas para participar en comunidad.</p>
        </section>

        <section className="section-shell grid gap-5 py-5 pb-24 md:grid-cols-2" aria-label="Proyectos de la asociación">
          <article id="coro" className="apple-card scroll-mt-28 overflow-hidden bg-ink text-white">
            <figure>
              <Image {...featuredPerformance.photos[0]} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
              <figcaption className="border-b border-white/15 px-6 py-3 text-sm text-white/75 sm:px-8">
                {featuredPerformance.title} · {featuredPerformance.place}
              </figcaption>
            </figure>
            <div className="px-6 pb-7 pt-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Proyecto cultural</p>
              <h2 className="display-title mt-3 text-4xl sm:text-5xl">{choirTitle}</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/80">{choirDescription}</p>
              <div className="mt-5 flex justify-end sm:justify-start">
                <Link href="/coro" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-extrabold text-accent hover:text-white">
                  Conocer el coro <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article id="escuela-de-musica" className="apple-card scroll-mt-28 bg-accent p-7 text-ink sm:p-10">
            <div className="flex items-center justify-between gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white"><Music2 size={22} aria-hidden="true" /></span><span className="text-xs font-bold uppercase tracking-[0.16em] text-ink/55">Proyecto en desarrollo</span></div>
            <h2 className="display-title mt-14 text-4xl sm:text-5xl">Escuela de música</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/75">Un espacio de formación para aprender, crear y compartir desde la música. Aquí reuniremos los talleres, horarios y formas de participación cuando el proyecto abra sus actividades.</p>
            <Link href="/contacto" className="focus-ring mt-8 inline-flex items-center gap-2 font-extrabold text-ink hover:text-primary">Conocer el proyecto <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
