import { Check } from "@/components/icons";
import { CopyButton } from "@/components/landing/CopyButton";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { Avatar } from "@/components/mocks/primitives";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function PricingSection() {
  const { pricing } = site;

  return (
    <section id="pricing" className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="text-center">
        <SectionEyebrow align="center">{pricing.eyebrow}</SectionEyebrow>
        <h2 className="text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px]">
          {pricing.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-[17px] leading-relaxed text-faint">
          {pricing.subhead}
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-4">
        {pricing.plans.map((plan) => (
          <article
            key={plan.name}
            className={cn(
              "relative flex flex-col rounded-[22px] border p-5 sm:p-6",
              plan.featured
                ? "border-violet-300 bg-[linear-gradient(180deg,#f4f0ff_0%,#fff_42%)] shadow-[0_0_0_1px_rgba(139,108,246,0.18)]"
                : "border-line bg-white",
            )}
          >
            {"badge" in plan && plan.badge ? (
              <span className="absolute top-4 right-4 rounded-full bg-ink px-2 py-0.5 text-[10px] font-medium text-white">
                {plan.badge}
              </span>
            ) : null}
            <h3 className="text-[15px] font-medium text-faint">{plan.name}</h3>
            {plan.featured ? (
              <div className="mt-3 flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  <Avatar initials="MC" color="#6b9bff" size="xs" />
                  <Avatar initials="LH" color="#ff8a4c" size="xs" />
                  <Avatar initials="TB" color="#3dd68c" size="xs" />
                </div>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-faint shadow-sm">
                  Viewers free
                </span>
              </div>
            ) : null}
            <p className="mt-3 flex items-baseline gap-1.5">
              <span className="text-[40px] leading-none font-semibold tracking-[-0.04em]">
                {plan.price}
              </span>
              <span className="text-[13px] text-muted">{plan.cadence}</span>
            </p>
            <p className="mt-3 min-h-[64px] text-[13px] leading-relaxed text-faint">
              {plan.description}
            </p>
            {"command" in plan && plan.command ? (
              <div className="mt-2 flex items-center gap-1 overflow-hidden rounded-xl border border-line bg-mist px-2 py-1.5 font-mono text-[10px] text-faint">
                <span className="flex-1 truncate">{plan.command}</span>
                <CopyButton value={plan.command} className="text-ink" />
              </div>
            ) : null}
            <ul className="mt-5 flex-1 space-y-2.5">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-[13px] leading-snug"
                >
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      plan.featured ? "text-violet-600" : "text-ok",
                    )}
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className={cn(
                "mt-6 inline-flex h-10 items-center justify-center rounded-full text-[13px] font-medium",
                plan.featured
                  ? "bg-ink text-white hover:bg-ink/90"
                  : "bg-mist text-ink hover:bg-ash",
              )}
            >
              {plan.cta}
            </a>
          </article>
        ))}
      </div>
      <p className="mt-6 text-center text-[13px] text-muted">{pricing.note}</p>
    </section>
  );
}
