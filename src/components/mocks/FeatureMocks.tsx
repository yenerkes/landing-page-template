import { AriaMark, Avatar, LiveDot, Tag } from "@/components/mocks/primitives";
import { cn } from "@/lib/cn";

export function ChatWidgetMock() {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="flex size-6 items-center justify-center rounded-[7px] bg-ink text-[10px] font-semibold text-white">
          A
        </span>
        <div>
          <p className="text-[12px] font-medium">Acme support</p>
          <p className="text-[10px] text-muted">We reply in a few minutes</p>
        </div>
      </div>
      <div className="space-y-2.5 px-3 py-3">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-ink px-3 py-2 text-[12px] text-white">
          Hi, I ordered the paper notebook bundle twice by mistake. Can you
          cancel order #4821?
        </div>
        <div className="flex gap-1.5">
          <AriaMark className="mt-1 size-5 shrink-0" />
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-mist px-3 py-2 text-[12px] leading-relaxed">
            I found order #4821: the paper notebook bundle for $48.00, not
            shipped yet. I can cancel it and refund the card ending 4242.
          </div>
        </div>
      </div>
      <div className="border-t border-line px-3 py-2 text-[12px] text-muted">
        Write a message…
      </div>
    </div>
  );
}

export function PresenceMock() {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="border-b border-line px-3 py-2">
        <p className="text-[12px] font-medium">Charged twice for my upgrade</p>
        <p className="text-[11px] text-muted">#1081 · Hugo Moreau</p>
      </div>
      <div className="px-3 py-3 text-[12px] leading-relaxed text-faint">
        I was charged twice when I upgraded this morning. Can you refund one?
      </div>
      <div className="flex items-center gap-3 border-t border-line px-3 py-2">
        {[
          { initials: "LH", name: "Lena", color: "#ff8a4c" },
          { initials: "MC", name: "Maya", color: "#6b9bff" },
          { initials: "TB", name: "Tom", color: "#3dd68c" },
        ].map((person) => (
          <span
            key={person.initials}
            className="inline-flex items-center gap-1.5 text-[11px]"
          >
            <Avatar initials={person.initials} color={person.color} size="xs" />
            {person.name} is replying
            <LiveDot />
          </span>
        ))}
      </div>
    </div>
  );
}

export function QueueMock() {
  return (
    <div className="mt-6 space-y-1.5">
      {[
        ["Live chat", "Hugo Moreau", "Charged twice", true],
        ["Email", "Elena Rossi", "PDF export fails", false],
        ["Email", "Katrin Vogel", "Sync between devices", false],
      ].map(([channel, name, subject, live]) => (
        <div
          key={String(subject)}
          className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2"
        >
          <span className="w-16 text-[10px] text-muted">{channel}</span>
          <span className="flex-1 truncate text-[12px] font-medium">
            {name}
            <span className="ml-2 font-normal text-faint">{subject}</span>
          </span>
          {live ? (
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600">
              <LiveDot /> live
            </span>
          ) : (
            <Tag>queue</Tag>
          )}
        </div>
      ))}
    </div>
  );
}

export function HelpMock() {
  return (
    <div className="mt-6 space-y-2">
      {[
        "Everything you have opened stays on your device and syncs when you are back.",
        "Owners can change the invoice email and address under Settings, Billing.",
        "Open the notebook, choose Export, then PDF. Images and tables come along.",
      ].map((article) => (
        <div
          key={article}
          className="rounded-xl border border-white/20 bg-white/85 px-3 py-2 text-[12px] leading-relaxed text-ink backdrop-blur"
        >
          {article}
        </div>
      ))}
    </div>
  );
}

export function SlaMock() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-2">
      {[
        { label: "First reply", value: "12m", tone: "ok" },
        { label: "Resolution", value: "4h 12m", tone: "warn" },
        { label: "Urgent", value: "8m left", tone: "bad" },
        { label: "Business hours", value: "On", tone: "ok" },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-white/20 bg-white/85 px-3 py-2.5 backdrop-blur"
        >
          <p className="text-[10px] tracking-wide text-muted uppercase">
            {item.label}
          </p>
          <p
            className={cn(
              "mt-1 text-[15px] font-semibold",
              item.tone === "bad" && "text-red-600",
              item.tone === "warn" && "text-amber-600",
            )}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function RulesMock() {
  return (
    <div className="mt-6 space-y-2">
      {[
        "If channel is live chat → assign Support",
        "If subject contains invoice → tag billing",
        "If language is German → team EU",
      ].map((rule, i) => (
        <div
          key={rule}
          className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/85 px-3 py-2 text-[12px] backdrop-blur"
        >
          <span className="font-mono text-[10px] text-muted">
            {String(i + 1).padStart(2, "0")}
          </span>
          {rule}
        </div>
      ))}
    </div>
  );
}

export function AiCardMock() {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-3">
      <div className="flex items-center gap-2">
        <AriaMark />
        <div>
          <p className="text-[12px] font-medium">Aria is drafting</p>
          <p className="text-[11px] text-muted">Based on 2 saved replies</p>
        </div>
      </div>
      <div className="mt-3 rounded-xl bg-mist px-3 py-2 text-[12px] leading-relaxed">
        Hi Hugo, sorry about the double charge. I can see both payments from
        this morning, and I have refunded the second one in full.
      </div>
    </div>
  );
}
