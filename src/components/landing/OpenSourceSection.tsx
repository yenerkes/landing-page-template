"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { CopyButton } from "@/components/landing/CopyButton";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { Terminal } from "@/components/mocks/Terminal";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function OpenSourceSection() {
  const { open } = site;
  const [tab, setTab] = useState<(typeof open.api.tabs)[number]["id"]>("create");
  const active = open.api.tabs.find((item) => item.id === tab) ?? open.api.tabs[0];

  return (
    <section id="open" className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24">
      <SectionEyebrow>{open.eyebrow}</SectionEyebrow>
      <h2 className="max-w-[16ch] text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px]">
        {open.headline}
      </h2>
      <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-faint">
        {open.subhead}
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="rounded-[24px] border border-line p-6 sm:p-7">
          <h3 className="text-[24px] font-semibold tracking-[-0.03em]">
            {open.install.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-faint">
            {open.install.body}
          </p>
          <div className="mt-6">
            <Terminal />
          </div>
          <a
            href="#open"
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium hover:opacity-70"
          >
            Read the install guide
            <ArrowRight className="size-3.5" />
          </a>
        </article>

        <article className="rounded-[24px] border border-line p-6 sm:p-7">
          <h3 className="text-[24px] font-semibold tracking-[-0.03em]">
            {open.api.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-faint">
            {open.api.body}
          </p>
          <div className="mt-6 overflow-hidden rounded-[18px] border border-white/10 bg-[#141416]">
            <div className="flex items-center gap-1 border-b border-white/10 px-2 py-2">
              {open.api.tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-[12px] font-medium",
                    tab === item.id
                      ? "bg-white/10 text-white"
                      : "text-white/50 hover:text-white",
                  )}
                >
                  {item.label}
                </button>
              ))}
              <CopyButton
                value={active.code}
                className="ml-auto text-white"
              />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[#d4d4d4]">
              {active.code}
            </pre>
          </div>
        </article>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {open.pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-[20px] border border-line px-5 py-5"
          >
            <h3 className="text-[16px] font-semibold">{pillar.title}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-faint">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
