import Image from "next/image";
import { ArrowRight, External } from "@/components/icons";
import { CopyButton } from "@/components/landing/CopyButton";
import { AppWindow } from "@/components/mocks/AppWindow";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative -mt-[64px]">
      <div className="px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px]">
          <div className="absolute inset-0">
            <Image
              src="/hero/roadside.jpg"
              alt=""
              fill
              priority
              className="object-cover object-[50%_22%]"
              sizes="100vw"
            />
            <div className="hero-overlay absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/25 to-transparent" />
          </div>

          <div className="relative mx-auto flex min-h-[760px] max-w-[1080px] flex-col items-center px-5 pt-[120px] pb-[220px] text-center sm:min-h-[920px] sm:px-8 sm:pt-[148px] sm:pb-[300px]">
            <a
              href={site.brand.githubUrl}
              className="animate-fade-up mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[13px] text-white/90 backdrop-blur-md"
            >
              {site.hero.badge}
              <External className="size-3 opacity-80" />
            </a>
            <h1
              className="animate-fade-up max-w-[18ch] text-[44px] leading-[0.98] font-semibold tracking-[-0.055em] text-white sm:text-[68px] lg:text-[92px]"
              style={{ animationDelay: "80ms" }}
            >
              {site.hero.headline}
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-[640px] text-[16px] leading-relaxed text-white/85 sm:text-[18px]"
              style={{ animationDelay: "160ms" }}
            >
              {site.hero.subhead}
            </p>
            <div
              className="animate-fade-up mt-8 flex w-full max-w-[640px] flex-col items-center justify-center gap-3 sm:flex-row"
              style={{ animationDelay: "240ms" }}
            >
              <a
                href={site.hero.primaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-ink shadow-sm hover:bg-white/90"
              >
                {site.hero.primaryCta.label}
                <ArrowRight className="size-4" />
              </a>
              <div className="flex h-12 w-full max-w-[420px] items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 font-mono text-[12px] text-white/85 backdrop-blur-md sm:w-auto sm:min-w-[380px] sm:text-[13px]">
                <span className="text-white/45">$</span>
                <span className="flex-1 truncate">
                  {site.hero.installCommand}
                </span>
                <CopyButton value={site.hero.installCommand} className="text-white" />
              </div>
            </div>
            <p
              className="animate-fade-up mt-5 text-[11px] tracking-[0.14em] text-white/70 uppercase"
              style={{ animationDelay: "320ms" }}
            >
              {site.hero.footnote}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-[200px] max-w-[1180px] px-4 pb-6 sm:-mt-[280px] sm:px-6">
        <div className="animate-fade-up" style={{ animationDelay: "380ms" }}>
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
