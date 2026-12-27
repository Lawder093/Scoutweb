import { SiteHeader } from "@/components/site-header";
import { LibrarySection } from "@/components/library-section";
import { SiteFooter } from "@/components/site-footer";
import { getLibraryResources } from "@/lib/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Biblioteca de la asociación",
  description: "Publicaciones, documentos y herramientas de la asociación para leer, descargar y compartir.",
  path: "/biblioteca",
});

export const revalidate = 300;

export default async function BibliotecaPage() {
  const resources = await getLibraryResources(1000);

  return (
    <>
      <SiteHeader />
      <main id="contenido-principal" tabIndex={-1} className="space-y-3 pt-20 sm:space-y-5 sm:pt-16">
        <LibrarySection resources={resources} />
      </main>
      <SiteFooter />
    </>
  );
}
