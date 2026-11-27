import { site } from "@/content/site";

export function ChannelMarquee() {
  const items = [...site.channels, ...site.channels];

  return (
    <section
      aria-label="Channels and platforms"
      className="relative overflow-hidden py-8"
    >
      <div className="mask-fade-x">
        <div className="animate-marquee flex w-max gap-2.5 px-4">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex shrink-0 items-center rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] text-faint"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
