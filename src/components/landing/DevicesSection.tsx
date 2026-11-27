import Image from "next/image";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { DesktopInboxMock } from "@/components/mocks/MailWindow";
import { site } from "@/content/site";

export function DevicesSection() {
  const { devices } = site;

  return (
    <section id="devices" className="relative mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative overflow-hidden rounded-[28px] px-5 py-12 sm:px-10 sm:py-16">
        <Image
          src="/hero/golden-forest.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative">
          <SectionEyebrow light>{devices.eyebrow}</SectionEyebrow>
          <h2 className="max-w-[16ch] text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] text-white sm:text-[56px]">
            {devices.headline}
          </h2>
          <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-white/80">
            {devices.subhead}
          </p>
          <div className="mt-10">
            <DesktopInboxMock />
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {devices.items.map((item) => (
          <div
            key={item.title}
            className="rounded-[20px] border border-line bg-white p-6"
          >
            <h3 className="text-[20px] font-semibold tracking-[-0.03em]">
              {item.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-faint">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
