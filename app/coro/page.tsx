import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { choirDescription, choirPerformances, choirPortrait, choirRehearsal, choirTitle } from "@/content/coro-esperanza";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: choirTitle,
  description: choirDescription,
  path: "/coro",
  image: { path: choirPortrait.src, alt: choirPortrait.alt, width: choirPortrait.width, height: choirPortrait.height },
});

const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" });

export default function CoroPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido-principal" tabIndex={-1} lang="es" className="space-y-14 pb-24 pt-24 sm:space-y-20 sm:pt-28">
        <section className="section-shell">
          <Link href="/proyectos#coro" className="focus-ring mb-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold text-primary hover:underline">
            <ArrowLeft size={17} aria-hidden="true" /> Volver a Proyectos
          </Link>
          <div className="grid items-center gap-6 overflow-hidden rounded-[1.6rem] bg-ink text-white lg:grid-cols-[.9fr_1.1fr]">
            <div className="p-6 pb-0 sm:p-9 sm:pb-0 lg:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-accent">Proyecto cultural</p>
              <h1 className="display-title mt-4 text-4xl leading-[1.04] sm:text-6xl">{choirTitle}</h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-white/85 sm:text-lg">{choirDescription}</p>
            </div>
            <Image {...choirPortrait} preload sizes="(min-width: 1024px) 54vw, 100vw" className="h-auto w-full" />
          </div>
        </section>

        <section className="section-shell" aria-labelledby="presentaciones">
          <h2 id="presentaciones" className="display-title text-4xl sm:text-5xl">Presentaciones</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {choirPerformances.map((event) => (
              <article key={event.date} className="overflow-hidden rounded-[1.6rem] border border-ink/10 bg-mist">
                <div className={`grid aspect-[16/9] overflow-hidden ${event.photos.length > 1 ? "grid-cols-[2fr_1fr] gap-1" : "grid-cols-1"}`}>
                  {event.photos.map((photo) => (
                    <div key={photo.src} className="relative min-h-0 min-w-0">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="p-6 sm:p-8">
                  <time dateTime={event.date} className="text-sm font-extrabold text-primary">{dateFormat.format(new Date(event.date))}</time>
                  <h3 className="display-title mt-2 text-3xl leading-tight">{event.title}</h3>
                  <p className="mt-2 text-sm font-bold text-ink/75">{event.place}</p>
                  <p className="mt-4 leading-7 text-ink/85">{event.description}</p>
                  <Link href={event.source.href} className="focus-ring mt-3 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold text-primary hover:underline">
                    {event.source.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell" aria-labelledby="formacion">
          <h2 id="formacion" className="display-title text-4xl sm:text-5xl">Ensayos y formación</h2>
          <p className="mt-4 max-w-2xl leading-7 text-ink/80">En los ensayos y talleres trabajamos la técnica vocal, la escucha, la expresión colectiva y la presencia escénica. Preparar una presentación también es aprender a cuidarnos y colaborar.</p>
          <article className="mt-6 grid items-center gap-2 overflow-hidden rounded-[1.6rem] border border-ink/10 bg-mist md:grid-cols-2 md:gap-5">
            <Image {...choirRehearsal.photos[0]} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
            <div className="p-6 sm:p-8">
              <time dateTime={choirRehearsal.date} className="text-sm font-extrabold text-primary">{dateFormat.format(new Date(choirRehearsal.date))}</time>
              <h3 className="display-title mt-2 text-3xl leading-tight">{choirRehearsal.title}</h3>
              <p className="mt-4 leading-7 text-ink/85">{choirRehearsal.description}</p>
              <Link href={choirRehearsal.source.href} className="focus-ring mt-3 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold text-primary hover:underline">
                {choirRehearsal.source.label} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <div className="mt-6 flex justify-end sm:justify-start">
            <Link href="/contacto" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white hover:bg-ink">
              Contactar al coro <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
