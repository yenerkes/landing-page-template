import { cn } from "@/lib/cn";

export function Avatar({
  initials,
  color,
  size = "sm",
  className,
}: {
  initials: string;
  color?: string;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const dim =
    size === "xs"
      ? "size-5 text-[8px]"
      : size === "md"
        ? "size-8 text-[11px]"
        : "size-6 text-[9px]";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold text-white",
        dim,
        className,
      )}
      style={{ background: color ?? "#8a8a8a" }}
    >
      {initials}
    </span>
  );
}

export function Tag({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "red" | "green" | "blue" | "amber" | "violet";
}) {
  const tones = {
    neutral: "bg-mist text-faint",
    red: "bg-red-50 text-red-600",
    green: "bg-emerald-50 text-emerald-700",
    blue: "bg-sky-50 text-sky-700",
    amber: "bg-amber-50 text-amber-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-medium",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function LiveDot({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-1.5 rounded-full bg-emerald-500 animate-live",
        className,
      )}
    />
  );
}

export function WindowChrome({
  title,
  children,
  className,
  dark = false,
}: {
  title?: string;
  children?: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-b px-3 py-2",
        dark ? "border-white/10" : "border-line",
        className,
      )}
    >
      <div className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      {title ? (
        <p
          className={cn(
            "flex-1 truncate text-center text-[11px] font-medium",
            dark ? "text-white/60" : "text-muted",
          )}
        >
          {title}
        </p>
      ) : (
        children
      )}
    </div>
  );
}

export function AriaMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex size-6 overflow-hidden rounded-full",
        className,
      )}
    >
      <span className="aria-swirl absolute inset-[-30%]" />
    </span>
  );
}
