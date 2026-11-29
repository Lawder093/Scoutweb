"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSiteLocale } from "./site-locale";

export function CTA() {
  const { copy } = useSiteLocale();
  const text = copy.home;

  return <section id="sumate" className="apple-module apple-module--mist py-16 sm:py-24"><div className="section-shell grid items-center gap-8 border-t border-ink/15 pt-12 lg:grid-cols-[1.2fr_.8fr]"><div><h2 className="display-title max-w-2xl text-4xl leading-[1.05] sm:text-6xl">{text.ctaTitle}</h2><p className="mt-5 max-w-xl text-lg leading-8 text-ink/70">{text.ctaBody}</p></div><div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-start lg:pl-12"><Link href="/donacion" className="focus-ring inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-extrabold text-white hover:bg-ink">{text.donate} <ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/sumate" className="focus-ring inline-flex items-center justify-center gap-3 rounded-full border border-ink/25 px-7 py-4 text-sm font-extrabold hover:bg-white">{text.collaborate} <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>;
}
