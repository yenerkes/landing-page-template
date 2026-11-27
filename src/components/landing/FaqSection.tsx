"use client";

import { useState } from "react";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function FaqSection() {
  const { faq } = site;
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-[860px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="text-center">
        <SectionEyebrow align="center">{faq.eyebrow}</SectionEyebrow>
        <h2 className="text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px]">
          {faq.headline}
        </h2>
        <p className="mt-4 text-[16px] text-faint">
          {faq.subhead.split("Write to us")[0]}
          <a href={`mailto:${site.brand.email}`} className="font-medium text-ink underline decoration-ash underline-offset-4">
            Write to us
          </a>
          {faq.subhead.split("Write to us")[1]}
        </p>
      </div>

      <div className="mt-10 divide-y divide-line border-y border-line">
        {faq.items.map((item, i) => {
          const expanded = open === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="flex w-full items-start gap-4 py-5 text-left"
              >
                <span className="w-8 shrink-0 font-mono text-[13px] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[18px] font-semibold tracking-[-0.02em]">
                  {item.q}
                </span>
                <span
                  className={cn(
                    "mt-1 text-muted transition-transform",
                    expanded && "rotate-45",
                  )}
                >
                  +
                </span>
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300",
                  expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pl-12 text-[15px] leading-relaxed text-faint">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
