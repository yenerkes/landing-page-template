import { cn } from "@/lib/cn";

export function SectionEyebrow({
  children,
  align = "left",
  light = false,
}: {
  children: React.ReactNode;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <p
      className={cn(
        "mb-3 flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase",
        align === "center" && "justify-center",
        light ? "text-white/70" : "text-faint",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          light ? "bg-white/70" : "bg-ink",
        )}
      />
      {children}
    </p>
  );
}
