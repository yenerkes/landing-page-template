import { ArrowRight } from "@/components/icons";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { MailWindow } from "@/components/mocks/MailWindow";
import { site } from "@/content/site";

export function CollabSection() {
  const { collab } = site;

  return (
    <section id="collab" className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionEyebrow>{collab.eyebrow}</SectionEyebrow>
          <h2 className="max-w-[14ch] text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px]">
            {collab.headline}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-faint">
            {collab.subhead}
          </p>
          <a
            href="#pricing"
            className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium hover:opacity-70"
          >
            See how Collab works
            <ArrowRight className="size-3.5" />
          </a>
        </div>
        <MailWindow />
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {collab.features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-[20px] border border-line bg-white p-6"
          >
            <h3 className="text-[20px] font-semibold tracking-[-0.03em]">
              {feature.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-faint">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[13px] text-muted">{collab.footnote}</p>
    </section>
  );
}
