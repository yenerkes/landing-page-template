import { Tag } from "@/components/mocks/primitives";

export function MailWindow() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[var(--shadow-window)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-[13px] font-semibold">Renewal for next year</p>
          <p className="text-[11px] text-muted">Daniel Cole · Private mail</p>
        </div>
        <Tag tone="violet">Share this thread</Tag>
      </div>
      <div className="grid gap-0 lg:grid-cols-[220px_1fr]">
        <aside className="hidden border-r border-line bg-mist/60 p-3 text-[12px] lg:block">
          {["Inbox", "Starred", "Sent", "Drafts", "Acme shared"].map((folder, i) => (
            <div
              key={folder}
              className={`rounded-lg px-2 py-1.5 ${i === 0 ? "bg-white font-medium shadow-sm" : "text-faint"}`}
            >
              {folder}
            </div>
          ))}
        </aside>
        <div className="px-5 py-5 text-[13px] leading-relaxed">
          <p className="text-muted">Hi Maya,</p>
          <p className="mt-3">
            Our board signed off on another year with Acme. Before we sign,
            could we move the 40 seats to yearly billing, and is there room on
            the price if we add the design team in March?
          </p>
          <p className="mt-3">Happy to jump on a call this week.</p>
          <p className="mt-3">Daniel</p>
          <div className="mt-6 rounded-xl border border-dashed border-ash bg-mist/50 px-3 py-2.5 text-[12px] text-faint">
            Share just this conversation. The rest of the account stays as it is.
          </div>
        </div>
      </div>
    </div>
  );
}

export function DesktopInboxMock() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-[var(--shadow-window)]">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="flex-1 text-center text-[12px] text-muted">desk · Acme</p>
      </div>
      <div className="grid min-h-[380px] grid-cols-[1fr_1.3fr] max-md:grid-cols-1">
        <div className="border-r border-line">
          {[
            ["Noah Fischer", "Shared notebook won’t open", "now", true],
            ["Hugo Moreau", "Charged twice for my upgrade", "1m", true],
            ["Katrin Vogel", "Sync between iPad and Mac", "48m", false],
            ["Elena Rossi", "Can’t export notebook to PDF", "1h", false],
            ["Paula Martins", "Keyboard shortcuts on Windows", "2h", false],
          ].map(([name, subject, age, live]) => (
            <div key={String(name)} className="border-b border-line px-3 py-2.5">
              <div className="flex items-center justify-between text-[11px] text-muted">
                <span>{name}</span>
                <span>{live ? "Live chat" : age}</span>
              </div>
              <p className="mt-0.5 truncate text-[13px]">{subject}</p>
            </div>
          ))}
        </div>
        <div className="hidden p-4 md:block">
          <p className="text-[13px] font-semibold">
            #2472 Can’t export notebook to PDF
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-faint">
            Hello, when I export our “Client brief” notebook to PDF the download
            starts, then fails with “Export failed, try again later”. Smaller
            notebooks export fine. This one has about 60 pages and a lot of
            images.
          </p>
          <div className="mt-4 rounded-xl border border-violet-100 bg-violet-50/70 p-3 text-[13px] leading-relaxed">
            Thanks for the details, and sorry this is getting in the way of your
            presentation. Large notebooks with many high-resolution images can
            time out while the PDF is built.
          </div>
        </div>
      </div>
    </div>
  );
}
