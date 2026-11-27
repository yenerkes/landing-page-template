import { site } from "@/content/site";
import { CopyButton } from "@/components/landing/CopyButton";

export function Terminal() {
  const { install } = site.open;

  return (
    <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#141416] text-[#f7f7f7] shadow-[var(--shadow-window)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="flex-1 text-center font-mono text-[11px] text-white/45">
          ~/desk
        </p>
        <CopyButton value={install.command} className="text-white" />
      </div>
      <div className="space-y-1.5 px-4 py-4 font-mono text-[12.5px] leading-relaxed">
        <p>
          <span className="text-white/40">$</span> {install.command}
        </p>
        {install.lines.map((line, i) => (
          <p
            key={line.text}
            className="text-white/75"
            style={{ animation: `terminal-in 0.4s ease ${0.15 * (i + 1)}s both` }}
          >
            <span className={line.kind === "ok" ? "text-emerald-400" : "text-white/40"}>
              {line.kind === "ok" ? "✓" : "·"}
            </span>{" "}
            {line.text}
          </p>
        ))}
        <p
          className="pt-2 text-emerald-300"
          style={{ animation: "terminal-in 0.4s ease 1.2s both" }}
        >
          {install.done}
        </p>
      </div>
    </div>
  );
}
