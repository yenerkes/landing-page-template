import { AriaMark, Tag } from "@/components/mocks/primitives";

export function AiChatPanel() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[var(--shadow-float)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-[13px] font-medium">Acme</p>
          <p className="text-[11px] text-muted">We reply in a few minutes</p>
        </div>
        <span className="rounded-md bg-mist px-1.5 py-0.5 text-[10px] font-medium">
          DE
        </span>
      </div>
      <div className="space-y-3 px-4 py-4">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-ink px-3 py-2 text-[13px] text-white">
          Synchronisiert Acme zwischen iPad und Mac?
        </div>
        <div className="flex gap-2">
          <AriaMark className="mt-1 size-6 shrink-0" />
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-mist px-3 py-2 text-[13px] leading-relaxed">
            Ja. Melde dich auf beiden Geräten mit demselben Konto an, dann
            erscheinen Änderungen innerhalb weniger Sekunden überall.
            <p className="mt-2 text-[11px] text-violet-700">
              Sync between devices
            </p>
          </div>
        </div>
        <p className="text-[11px] text-muted">Your team reads this thread in English</p>
      </div>
      <div className="border-t border-line px-4 py-3 text-[13px] text-muted">
        Nachricht schreiben…
      </div>
    </div>
  );
}

export function AiDraftPanel() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[var(--shadow-float)]">
      <div className="border-b border-line px-4 py-3">
        <p className="text-[13px] font-semibold">#1081 Charged twice for my upgrade</p>
        <p className="text-[11px] text-muted">Billing · Hugo Moreau</p>
      </div>
      <div className="space-y-3 px-4 py-4">
        <p className="text-[13px] leading-relaxed">
          I upgraded to the team plan this morning and my card was charged
          twice. Can you fix it?
        </p>
        <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-3">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-violet-700">
            <AriaMark className="size-4" /> Aria’s draft
          </p>
          <p className="text-[13px] leading-relaxed">
            Hi Hugo, sorry about the double charge. I can see both payments from
            this morning, and I have refunded the second one in full. It will be
            back on your card within 5 to 10 business days. Your team plan is
            active and nothing else changes.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Send", "Shorter", "Friendlier", "Translate"].map((label) => (
              <span
                key={label}
                className="rounded-md bg-white px-2 py-1 text-[11px] font-medium shadow-sm"
              >
                {label}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-muted">Based on 2 saved replies</p>
        </div>
      </div>
    </div>
  );
}

export function AiToolsPanel() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[var(--shadow-float)]">
      <div className="border-b border-line px-4 py-3">
        <p className="text-[13px] font-medium">Working on Freya’s order</p>
        <div className="mt-1 flex gap-1.5">
          <Tag>Shop</Tag>
          <Tag>Billing</Tag>
        </div>
      </div>
      <ol className="space-y-2.5 px-4 py-4 text-[13px]">
        <li>1. Looked up Freya in Shop by email</li>
        <li>2. Found order #4821: notebook bundle, $48.00, not shipped</li>
        <li>3. Read the refund policy article</li>
        <li className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2">
          4. Cancel order #4821 and refund $48.00
          <p className="mt-1 text-[12px] text-amber-800">
            This changes the order, so Aria asks first.
          </p>
          <div className="mt-2 flex gap-2">
            <span className="rounded-md bg-ink px-2.5 py-1 text-[11px] font-medium text-white">
              Approve
            </span>
            <span className="rounded-md border border-line px-2.5 py-1 text-[11px] font-medium">
              Decline
            </span>
          </div>
        </li>
        <li className="text-muted">5. Cancelled and refunded. Freya has been told.</li>
      </ol>
    </div>
  );
}

export function AiHandoffPanel() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[var(--shadow-float)]">
      <div className="border-b border-line px-4 py-3">
        <p className="text-[13px] font-medium">Delivery before Friday?</p>
        <p className="text-[11px] text-muted">Wants a person</p>
      </div>
      <div className="px-4 py-4">
        <p className="flex items-center gap-1.5 text-[12px] text-violet-700">
          <AriaMark className="size-4" /> Aria handed this to the team · 35m ago
        </p>
        <div className="mt-3 rounded-xl bg-mist px-3 py-3">
          <p className="text-[11px] font-medium tracking-wide text-muted uppercase">
            Summary
          </p>
          <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed">
            <li>Freya needs order #4822 for a workshop on Friday.</li>
            <li>Shop shows it leaves the warehouse Thursday.</li>
            <li>Aria can’t promise a delivery date, so it asked for a person.</li>
          </ul>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag>Shipping</Tag>
          <Tag tone="green">Positive</Tag>
          <Tag tone="blue">English</Tag>
          <Tag tone="violet">Suggested MC Maya</Tag>
        </div>
      </div>
    </div>
  );
}
