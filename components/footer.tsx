"use client";

import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import Image from "next/image";
import { institutionalContact, socialLinks } from "@/content/contact";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { useSiteLocale } from "./site-locale";

export function Footer() {
  const { copy } = useSiteLocale();
  const externalSocialLinks = {
    Facebook: socialLinks.find((link) => link.label === "Facebook")?.href ?? "#",
    Instagram: socialLinks.find((link) => link.label === "Instagram")?.href ?? "#",
    YouTube: socialLinks.find((link) => link.label === "YouTube")?.href ?? "#",
  };

  return (
    <footer className="bg-ink px-4 py-14 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-12 xl:grid-cols-[.7fr_1.3fr]">
          <div>
            <Link href="/" className="focus-ring inline-flex items-center rounded-xl bg-white px-3 py-2">
              <Image src="/images/ccep-logo-horizontal.png" alt="Comunidad Crítica de Escultismo Popular" width={315} height={108} className="h-12 w-auto" />
            </Link>
            <div className="mt-7 flex items-center gap-3">
              <TrackedLink eventName="contact_email_click" eventParams={{ location: "footer", source: "social_row" }} href={`mailto:${institutionalContact.email}`} className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-primary" aria-label="Correo"><Mail size={17} /></TrackedLink>
              <a href={externalSocialLinks.Instagram} target="_blank" rel="noreferrer" className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-primary" aria-label="Instagram"><Instagram size={17} /></a>
              <a href={externalSocialLinks.YouTube} target="_blank" rel="noreferrer" className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-primary" aria-label="YouTube"><Youtube size={17} /></a>
              <a href={externalSocialLinks.Facebook} target="_blank" rel="noreferrer" className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-primary" aria-label="Facebook"><Facebook size={17} /></a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-accent">{copy.footer.explore}</p>
              <div className="mt-5 space-y-3 text-sm font-semibold text-white/70">
                <Link href="/" className="focus-ring block rounded-lg hover:text-accent">Inicio</Link>
                <Link href="/curriculum-institucional#proposito" className="focus-ring block rounded-lg hover:text-accent">{copy.footer.work}</Link>
                <Link href="/cde" className="focus-ring block rounded-lg hover:text-accent">CDE</Link>
                <Link href="/biblioteca" className="focus-ring block rounded-lg hover:text-accent">{copy.footer.resources}</Link>
                <Link href="/blog" className="focus-ring block rounded-lg hover:text-accent">{copy.nav.blog}</Link>
                <Link href="/tienda" className="focus-ring block rounded-lg hover:text-accent">{copy.nav.store}</Link>
                <Link href="/contacto" className="focus-ring block rounded-lg hover:text-accent">{copy.footer.contact}</Link>
                <Link href="/donacion" className="focus-ring block rounded-lg hover:text-accent">{copy.footer.donation}</Link>
                <Link href="/sumate" className="focus-ring block rounded-lg hover:text-accent">{copy.nav.join}</Link>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-accent">{copy.footer.findUs}</p>
              <div className="mt-5 space-y-4 text-sm text-white/70">
                <TrackedLink eventName="contact_email_click" eventParams={{ location: "footer", source: "contact_details" }} href={`mailto:${institutionalContact.email}`} className="focus-ring flex min-w-0 items-start gap-2 break-words [overflow-wrap:anywhere] transition-colors hover:text-accent"><Mail size={16} className="mt-0.5 shrink-0 text-primary" />{institutionalContact.email}</TrackedLink>
                <TrackedLink eventName="contact_phone_click" eventParams={{ location: "footer", source: "contact_details" }} href={`tel:${institutionalContact.phone.replace(/[^+\d]/g, "")}`} className="focus-ring flex min-w-0 items-start gap-2 break-words [overflow-wrap:anywhere] transition-colors hover:text-accent"><Phone size={16} className="mt-0.5 shrink-0 text-primary" />{institutionalContact.phone}</TrackedLink>
                <a href={institutionalContact.mapUrl} target="_blank" rel="noreferrer" className="focus-ring flex min-w-0 items-start gap-2 break-words [overflow-wrap:anywhere] transition-colors hover:text-accent"><MapPin size={16} className="mt-0.5 shrink-0 text-primary" />{institutionalContact.address}</a>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-accent">{copy.footer.legal}</p>
              <div className="mt-5 space-y-3 text-sm font-semibold text-white/70">
                <Link href="/transparencia" className="focus-ring block rounded-lg hover:text-accent">{copy.nav.transparency}</Link>
                <Link href="/legal/donataria-donaciones" className="focus-ring block rounded-lg hover:text-accent">{copy.footer.donor}</Link>
                <Link href="/legal/politica-de-privacidad" className="focus-ring block rounded-lg hover:text-accent">{copy.footer.privacy}</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/40 sm:flex-row">
          <span>© 2026 Comunidad Crítica de Escultismo Popular, A. C.</span>
          <span>{copy.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
