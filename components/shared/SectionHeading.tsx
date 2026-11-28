import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div
      data-reveal
      className={cn(
        "flex max-w-2xl flex-col gap-3.5",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      <p
        className={cn(
          "text-[13px] font-semibold uppercase tracking-[0.08em]",
          dark ? "text-sky-300" : "text-primary-strong",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "text-balance text-3xl font-bold leading-[1.15] md:text-[42px]",
          dark && "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-pretty text-lg leading-relaxed",
            dark ? "text-slate-300" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
