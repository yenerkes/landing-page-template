import { LogoMark } from "@/components/icons";
import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1180px] px-4 pt-10 pb-8 sm:px-6">
      <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2 text-[16px] font-semibold">
            <LogoMark className="size-4" />
            {site.brand.name}
          </a>
          <p className="mt-3 max-w-[36ch] text-[14px] leading-relaxed text-faint">
            {site.footer.blurb}
          </p>
          <div className="mt-5">
            <ThemeToggle />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {site.footer.columns.map((column) => (
            <div key={column.title}>
              <p className="text-[12px] font-medium tracking-wide text-muted uppercase">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-faint hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[13px] text-muted">
        <a href={`mailto:${site.brand.email}`} className="hover:text-ink">
          {site.brand.email}
        </a>
        <div className="flex gap-4">
          <a href={site.brand.githubUrl} className="hover:text-ink">
            GitHub
          </a>
          <a href={site.brand.discordUrl} className="hover:text-ink">
            Discord
          </a>
        </div>
      </div>
    </footer>
  );
}
