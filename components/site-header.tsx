"use client";

import { LogIn, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { useSiteLocale } from "./site-locale";

const navigation = [
  { key: "home", href: "/" },
  { key: "curriculum", href: "/curriculum-institucional" },
  { key: "transparency", href: "/transparencia" },
  { key: "cde", href: "/cde" },
  { key: "blog", href: "/blog" },
  { key: "store", href: "/tienda" },
  { key: "library", href: "/biblioteca" },
] as const;

const loginItem = { key: "login", href: "/login" } as const;
const mobileNavigation = [...navigation, { key: "join", href: "/sumate" } as const, loginItem];

function resetScrollPosition() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function SiteHeader() {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { copy } = useSiteLocale();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;

    resetScrollPosition();
    const frame = window.requestAnimationFrame(resetScrollPosition);
    const timeout = window.setTimeout(resetScrollPosition, 100);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.querySelector<HTMLAnchorElement>("#mobile-navigation a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const links = Array.from(document.querySelectorAll<HTMLElement>(".site-header__surface a, .site-header__surface button"))
          .filter((element) => element.getClientRects().length > 0);
        const first = links[0];
        const last = links[links.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const closeMenuOnDesktop = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };

    window.addEventListener("resize", closeMenuOnDesktop);
    return () => window.removeEventListener("resize", closeMenuOnDesktop);
  }, []);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  const handleNavigation = (href: string) => {
    setIsOpen(false);
    if (!href.includes("#")) {
      resetScrollPosition();
    }
  };
  const navBaseClass = "text-white/70 hover:text-white";
  const navActiveClass = "font-extrabold text-white";
  const mobileNavBaseClass = "text-white/80 hover:bg-white/10 hover:text-white";

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      {isOpen && <button type="button" aria-label="Cerrar menú" className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setIsOpen(false)} />}
      <div
        className="site-header__surface relative z-50 w-full"
        data-state={isOpen ? "open" : "closed"}
      >
        <div className="site-header__inner mx-auto flex min-h-[64px] w-[min(calc(100%-2rem),1240px)] flex-wrap items-center justify-between gap-y-2 md:min-h-[68px] md:gap-y-0">
          <Link href="/" scroll={false} className="focus-ring order-1 flex shrink-0 items-center rounded-md" onClick={() => handleNavigation("/")}>
            <span className="site-header__logo block overflow-hidden rounded-md"><Image src="/icon.jpg" alt="Comunidad Crítica de Escultismo Popular" width={32} height={32} className="h-8 w-8 object-cover" priority /></span>
          </Link>

          <nav className="site-header__desktop-nav order-3 hidden items-center gap-0.5 md:mt-2 md:basis-full md:justify-center md:border-t md:pt-2 md:flex xl:order-2 xl:mt-0 xl:basis-auto xl:justify-start xl:border-t-0 xl:pt-0" aria-label="Navegación principal">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                scroll={false}
                className={`focus-ring whitespace-nowrap px-3 py-2 text-xs font-semibold transition-colors lg:px-3.5 ${navBaseClass} ${isActive(item.href) ? navActiveClass : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => handleNavigation(item.href)}
              >
                {copy.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="order-2 flex items-center gap-2 xl:order-3 xl:gap-3">
            <Link href="/sumate" scroll={false} onClick={() => handleNavigation("/sumate")} className="focus-ring hidden px-2 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-accent transition-colors hover:text-white md:block lg:px-3 lg:text-xs lg:tracking-[0.12em]">
              {copy.nav.join}
            </Link>
            <Link
              href={loginItem.href}
              scroll={false}
              aria-label="Entrar al área editorial"
              onClick={() => handleNavigation(loginItem.href)}
              className={`focus-ring hidden items-center gap-2 px-2 py-2 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors md:inline-flex lg:px-3 lg:py-2.5 lg:text-xs lg:tracking-[0.1em] ${isActive(loginItem.href) ? "text-accent" : "text-white/75 hover:text-white"}`}
            >
              <LogIn size={15} aria-hidden="true" />
              {copy.nav.login}
            </Link>
            <LanguageSwitcher />
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav id="mobile-navigation" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-white/15 py-3 md:hidden" aria-label="Menú móvil">
            {mobileNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                scroll={false}
                className={`focus-ring block px-3 py-3 text-sm font-semibold ${mobileNavBaseClass} ${item.href === loginItem.href ? "mt-2 border-t border-white/15 pt-4 text-accent" : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => handleNavigation(item.href)}
              >
                {copy.nav[item.key]}
              </Link>
            ))}
            <LanguageSwitcher mobile />
          </nav>
        )}
      </div>
    </header>
  );
}
