import Image from "next/image";
import { ArrowRight, Chat, Sparkle } from "@/components/icons";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import {
  AiCardMock,
  ChatWidgetMock,
  HelpMock,
  PresenceMock,
  QueueMock,
  RulesMock,
  SlaMock,
} from "@/components/mocks/FeatureMocks";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const mocks = {
  chat: ChatWidgetMock,
  ai: AiCardMock,
  presence: PresenceMock,
  queue: QueueMock,
  help: HelpMock,
  sla: SlaMock,
  rules: RulesMock,
};

export function ProductSection() {
  const { product } = site;

  return (
    <section id="product" className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-28">
      <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionEyebrow>{product.eyebrow}</SectionEyebrow>
          <h2 className="max-w-[16ch] text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px]">
            {product.headline}
          </h2>
        </div>
        <div className="lg:pb-2">
          <p className="max-w-[42ch] text-[17px] leading-relaxed text-faint">
            {product.subhead}
          </p>
          <a
            href={product.cta.href}
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium hover:opacity-70"
          >
            {product.cta.label}
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {product.features.map((feature, i) => {
          const Mock = mocks[feature.mock];
          const wide = i === 0 || i === 1;
          return (
            <a
              key={feature.title}
              href={feature.href}
              className={cn(
                "group relative z-0 isolate overflow-hidden rounded-[24px] border border-line bg-white p-6 transition hover:border-ash sm:p-7",
                wide && "min-h-[340px]",
                "image" in feature && feature.image && "min-h-[320px] text-white",
              )}
            >
              {"image" in feature && feature.image ? (
                <>
                  <Image
                    src={feature.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/10" />
                </>
              ) : null}
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {feature.mock === "chat" ? (
                      <Chat className="size-4" />
                    ) : null}
                    {feature.mock === "ai" ? (
                      <Sparkle className="size-4 text-violet-600" />
                    ) : null}
                    <h3 className="max-w-[22ch] text-[22px] leading-tight font-semibold tracking-[-0.03em] sm:text-[26px]">
                      {feature.title}
                    </h3>
                  </div>
                  <ArrowRight className="mt-1 size-4 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-80" />
                </div>
                <p
                  className={cn(
                    "mt-3 max-w-[46ch] text-[14px] leading-relaxed sm:text-[15px]",
                    "image" in feature && feature.image
                      ? "text-white/85"
                      : "text-faint",
                  )}
                >
                  {feature.body}
                </p>
                <Mock />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
