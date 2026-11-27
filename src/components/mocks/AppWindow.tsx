import { Search } from "@/components/icons";
import { tickets } from "@/components/mocks/data";
import { AriaMark, Avatar, LiveDot, Tag } from "@/components/mocks/primitives";
import { cn } from "@/lib/cn";

const nav = [
  { label: "Inbox", count: 17, active: true },
  { label: "My tickets", count: 4 },
  { label: "All open", count: 18 },
  { label: "Pending" },
  { label: "Solved" },
  { label: "Spam" },
];

export function AppWindow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-[var(--shadow-window)]",
        className,
      )}
    >
      <div className="grid min-h-[420px] grid-cols-[168px_220px_1fr] max-lg:grid-cols-[150px_1fr] max-md:grid-cols-1">
        <aside className="hidden border-r border-line bg-mist/80 md:block">
          <div className="flex items-center gap-2 px-3 py-3">
            <span className="flex size-6 items-center justify-center rounded-[7px] bg-ink text-[10px] font-semibold text-white">
              A
            </span>
            <div>
              <p className="text-[12px] font-semibold leading-tight">Acme</p>
              <p className="text-[10px] text-muted">Inbox</p>
            </div>
          </div>
          <div className="px-2">
            {nav.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "mb-0.5 flex items-center justify-between rounded-lg px-2 py-1.5 text-[12px]",
                  item.active
                    ? "bg-white font-medium shadow-sm"
                    : "text-faint",
                )}
              >
                <span>{item.label}</span>
                {item.count ? (
                  <span className="text-[10px] text-muted">{item.count}</span>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-4 px-4 text-[10px] font-medium tracking-wide text-muted uppercase">
            Views
          </p>
          <div className="px-2 pt-1 text-[12px] text-faint">
            <div className="flex items-center justify-between rounded-lg px-2 py-1.5">
              Urgent <span className="text-[10px] text-red-500">3</span>
            </div>
            <div className="rounded-lg px-2 py-1.5">Billing queue</div>
          </div>
        </aside>

        <section className="hidden border-r border-line lg:flex lg:flex-col">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <Search className="size-3.5 text-muted" />
            <span className="text-[12px] text-muted">Search</span>
            <span className="ml-auto rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
              ⌘K
            </span>
          </div>
          <div className="flex items-center justify-between px-3 py-2 text-[11px]">
            <span className="font-medium">Unassigned 17</span>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-600">
              4 waiting in chat
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            {tickets.slice(0, 5).map((ticket) => (
              <TicketRow key={ticket.id} ticket={ticket} />
            ))}
          </div>
        </section>

        <ThreadPane />
      </div>

      <div className="pointer-events-none absolute top-6 right-6 hidden w-[260px] animate-fade-up rounded-2xl border border-black/5 bg-white/95 p-3 shadow-[var(--shadow-float)] backdrop-blur sm:block">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex size-8 items-center justify-center rounded-[9px] bg-ink text-[11px] font-semibold text-white">
            A
          </span>
          <div className="min-w-0">
            <p className="text-[11px] text-muted">New chat from Noah Fischer</p>
            <p className="truncate text-[13px] font-medium">
              Shared notebook won’t open on iPhone
            </p>
            <p className="mt-0.5 text-[11px] text-muted">Acme · Unassigned</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TicketRow({ ticket }: { ticket: (typeof tickets)[number] }) {
  return (
    <div
      className={cn(
        "border-b border-line px-3 py-2.5",
        ticket.active && "bg-mist/70",
      )}
    >
      <div className="flex items-center gap-2">
        <p className="truncate text-[12px] font-medium">{ticket.name}</p>
        {ticket.live ? (
          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600">
            <LiveDot /> Live chat
          </span>
        ) : (
          <span className="text-[10px] text-muted">{ticket.age}</span>
        )}
        <span className="ml-auto text-[10px] text-muted">{ticket.waiting}</span>
      </div>
      <p className="mt-0.5 truncate text-[12px]">{ticket.subject}</p>
      <p className="mt-0.5 truncate text-[11px] text-muted">{ticket.preview}</p>
    </div>
  );
}

function ThreadPane() {
  return (
    <div className="flex min-h-[420px] flex-col bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div>
          <p className="text-[13px] font-semibold">
            #2472 Can’t export notebook to PDF
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <Tag tone="green">Open</Tag>
            <Tag tone="amber">High</Tag>
            <Tag>S3</Tag>
          </div>
        </div>
        <div className="flex -space-x-1.5">
          <Avatar initials="ER" color="#c4a574" />
          <Avatar initials="MC" color="#6b9bff" />
        </div>
      </div>
      <div className="flex-1 space-y-3 px-4 py-4">
        <div className="flex gap-2">
          <Avatar initials="ER" color="#c4a574" />
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-mist px-3 py-2 text-[12px] leading-relaxed">
            <p className="mb-1 text-[11px] font-medium text-muted">
              Elena Rossi · 8:39 AM
            </p>
            Hello — when I export our “Client brief” notebook to PDF the
            download starts, then fails. Smaller notebooks export fine. This one
            has about 60 pages and a lot of images. We need this for a client
            presentation tomorrow morning.
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <div className="max-w-[85%] rounded-2xl rounded-tr-md border border-violet-100 bg-violet-50/70 px-3 py-2 text-[12px] leading-relaxed">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-violet-700">
              <AriaMark className="size-4" /> Aria’s draft
            </p>
            Hi Elena, thanks for the details. Large notebooks with many
            high-resolution images can time out while the PDF is built. Until
            the fix ships, export it in parts with Export selection.
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Send", "Edit", "Discard"].map((label) => (
                <span
                  key={label}
                  className="rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-ink shadow-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-mist/50 px-3 py-2 text-[12px] text-muted">
          Write a reply. Type / for saved replies.
          <span className="ml-auto rounded-lg bg-ink px-2.5 py-1 text-[11px] font-medium text-white">
            Send
          </span>
        </div>
      </div>
    </div>
  );
}
