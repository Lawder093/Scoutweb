"use client";

import { ChevronDown } from "lucide-react";
import { localeOptions } from "@/lib/i18n";
import { useSiteLocale } from "./site-locale";

export function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  const { locale, setLocale, copy } = useSiteLocale();

  return (
    <label className={`flex items-center gap-2 ${mobile ? "justify-between border-t border-white/15 px-3 pt-4" : ""}`}>
      <span className="sr-only">{copy.languageLabel}</span>
      {mobile && <span className="text-sm font-semibold text-white/70">{copy.languageLabel}</span>}
      <span className="relative inline-flex items-center">
        <select
          value={locale}
          onChange={(event) => setLocale(event.target.value as typeof locale)}
          aria-label={copy.languageLabel}
          className="appearance-none bg-transparent py-2 pl-2 pr-6 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80 outline-none transition-colors hover:text-white focus:text-white"
        >
          {localeOptions.map((option) => <option key={option.value} value={option.value} className="bg-[#1d1d1f] text-white">{option.label}</option>)}
        </select>
        <ChevronDown size={13} aria-hidden="true" className="pointer-events-none absolute right-1 text-white/60" />
      </span>
    </label>
  );
}
