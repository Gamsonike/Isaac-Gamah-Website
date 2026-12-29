"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

const sectionIds = navigation.flatMap((n) => (n.id && n.id !== "home" ? [n.id] : []));

/** Desktop pills: the logo already links home and the button already goes to Contact. */
const desktopNav = navigation.filter((n) => n.id !== "home" && n.id !== "contact");

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy on the home page
  useEffect(() => {
    if (pathname !== "/") return;
    const els = sectionIds.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
        else if (window.scrollY < 200) setActive("home");
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 200 && setActive("home");
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (item: (typeof navigation)[number]) =>
    item.id ? pathname === "/" && active === item.id : pathname.startsWith(item.href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-mist/15 bg-midnight/95 backdrop-blur"
          : // Over the home hero the bar is clear so the wave shows through; other pages have light backgrounds.
            cn("border-transparent", pathname === "/" ? "bg-transparent" : "bg-midnight"),
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Isaac Gamah, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-2 lg:flex">
          {desktopNav.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={isActive(item) ? "page" : undefined}
                className={cn(
                  "block rounded-lg border px-3.5 py-2 text-sm font-medium backdrop-blur transition-colors",
                  isActive(item)
                    ? "border-ice/70 bg-ice/10 text-ice"
                    : "border-mist/20 bg-white/5 text-mist hover:border-mist/60 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/#contact" className="hidden min-h-11 items-center rounded-lg bg-ice px-5 text-sm font-semibold text-midnight transition-colors hover:bg-white xl:inline-flex">
          Let&apos;s Connect
        </Link>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-mist/15 bg-midnight lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
          {navigation.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item) ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center justify-between border-b border-mist/10 font-display text-lg",
                  isActive(item) ? "text-ice" : "text-white",
                )}
              >
                {item.label}
                <span aria-hidden="true" className="font-mono text-xs text-mist">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
