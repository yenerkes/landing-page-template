import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { CopyButton } from "@/components/landing/CopyButton";
import { site } from "@/content/site";

export function FinalCta() {
  const { cta } = site;

  return (
    <section id="cta" className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden rounded-[24px] px-5 py-16 text-center sm:rounded-[28px] sm:px-10 sm:py-24">
        <Image
          src="/hero/mist-forest.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-[720px]">
          <h2 className="text-[36px] leading-[1.05] font-semibold tracking-[-0.05em] text-white sm:text-[56px]">
            {cta.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[17px] leading-relaxed text-white/80">
            {cta.subhead}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={cta.primary.href}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-ink hover:bg-white/90"
            >
              {cta.primary.label}
              <ArrowRight className="size-4" />
            </a>
            <div className="flex h-12 w-full max-w-[420px] items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 font-mono text-[12px] text-white/85 backdrop-blur-md sm:w-auto sm:min-w-[360px]">
              <span className="text-white/45">$</span>
              <span className="flex-1 truncate">{cta.installCommand}</span>
              <CopyButton value={cta.installCommand} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
