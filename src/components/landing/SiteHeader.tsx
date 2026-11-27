"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  Close,
  Discord,
  Github,
  LogoMark,
  Menu,
  Star,
} from "@/components/icons";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("nav-sentinel");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-56px 0px 0px 0px" },
    );
    observer.observe(sentinel);

    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop;
      setScrolled(y > 48);
    };
    onScroll();
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, []);

  const inverted = !scrolled && !open;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 isolate transition-colors duration-300",
        scrolled || open
          ? "border-b border-line bg-paper/95 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[64px] max-w-[1240px] items-center gap-3 px-4 sm:px-6">
        <a
          href="#top"
          className={cn(
            "flex items-center gap-2 text-[17px] font-semibold tracking-tight",
            inverted ? "text-white" : "text-ink",
          )}
        >
          <LogoMark className="size-[18px]" />
          {site.brand.name}
        </a>

        <nav className="ml-6 hidden items-center gap-0.5 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <button
              type="button"
              aria-expanded={productOpen}
              onClick={() => setProductOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[14px] font-medium",
                inverted
                  ? "text-white/90 hover:bg-white/10"
                  : "text-ink/80 hover:bg-mist",
              )}
            >
              Product
              <ChevronDown className="size-3 opacity-70" />
            </button>
            {productOpen ? (
              <div className="absolute top-full left-0 w-[540px] pt-3">
                <div className="grid grid-cols-2 gap-1 rounded-2xl border border-black/5 bg-white p-2 shadow-[var(--shadow-float)]">
                  {site.nav.product.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="rounded-xl px-3 py-2.5 hover:bg-mist"
                    >
                      <p className="text-[13px] font-medium text-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-snug text-muted">
                        {item.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {site.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[14px] font-medium",
                inverted
                  ? "text-white/90 hover:bg-white/10"
                  : "text-ink/80 hover:bg-mist",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <a
            href={site.brand.githubUrl}
            className={cn(
              "hidden items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-medium sm:inline-flex",
              inverted
                ? "text-white/90 hover:bg-white/10"
                : "text-ink/80 hover:bg-mist",
            )}
          >
            <Github className="size-4" />
            <Star className="size-3 opacity-70" />
            {site.brand.githubStars}
          </a>
          <a
            href={site.brand.discordUrl}
            className={cn(
              "hidden rounded-lg p-2 sm:inline-flex",
              inverted
                ? "text-white/90 hover:bg-white/10"
                : "text-ink/80 hover:bg-mist",
            )}
            aria-label="Discord"
          >
            <Discord className="size-4" />
          </a>
          <span
            className={cn(
              "mx-1 hidden h-4 w-px sm:block",
              inverted ? "bg-white/25" : "bg-line",
            )}
          />
          <a
            href={site.nav.login.href}
            className={cn(
              "hidden rounded-lg px-3 py-1.5 text-[14px] font-medium sm:inline-flex",
              inverted
                ? "text-white/90 hover:bg-white/10"
                : "text-ink/80 hover:bg-mist",
            )}
          >
            {site.nav.login.label}
          </a>
          <a
            href={site.nav.cta.href}
            className={cn(
              "inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium",
              inverted
                ? "bg-white text-ink hover:bg-white/90"
                : "bg-ink text-white hover:bg-ink/90",
            )}
          >
            {site.nav.cta.label}
          </a>
          <button
            type="button"
            className={cn(
              "ml-1 inline-flex size-9 items-center justify-center rounded-lg lg:hidden",
              inverted ? "text-white" : "text-ink",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-white px-4 py-4 lg:hidden">
          <p className="mb-2 text-[11px] font-medium tracking-wide text-muted uppercase">
            Product
          </p>
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {site.nav.product.map((item) => (
              <a
                key={item.title}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-mist"
              >
                <p className="text-[14px] font-medium">{item.title}</p>
                <p className="text-[12px] text-muted">{item.description}</p>
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-1 border-t border-line pt-3">
            {site.nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-mist"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
