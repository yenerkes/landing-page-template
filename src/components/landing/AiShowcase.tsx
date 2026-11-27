"use client";

import { useState } from "react";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import {
  AiChatPanel,
  AiDraftPanel,
  AiHandoffPanel,
  AiToolsPanel,
} from "@/components/mocks/AiPanels";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const panels = {
  chat: AiChatPanel,
  draft: AiDraftPanel,
  tools: AiToolsPanel,
  handoff: AiHandoffPanel,
};

export function AiShowcase() {
  const { ai } = site;
  const [active, setActive] = useState<(typeof ai.tabs)[number]["id"]>("chat");
  const Panel = panels[active];

  return (
    <section id="ai" className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24">
      <SectionEyebrow>{ai.eyebrow}</SectionEyebrow>
      <h2 className="text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px]">
        {ai.headline}
      </h2>
      <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-faint">
        {ai.subhead}
      </p>

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div role="tablist" className="flex flex-col">
          {ai.tabs.map((tab, i) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => setActive(tab.id)}
              className={cn(
                "border-l-2 px-5 py-5 text-left transition",
                active === tab.id
                  ? "border-ink bg-mist/60"
                  : "border-line hover:bg-mist/40",
              )}
            >
              <p className="text-[13px] font-medium text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-[20px] leading-snug font-semibold tracking-[-0.03em]">
                {tab.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-faint">
                {tab.body}
              </p>
            </button>
          ))}
        </div>
        <div className="lg:sticky lg:top-24">
          <Panel />
        </div>
      </div>
      <p className="mt-8 text-[13px] text-muted">{ai.footnote}</p>
    </section>
  );
}
