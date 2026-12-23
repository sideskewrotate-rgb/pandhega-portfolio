import type { ReactNode } from "react";

interface SectionHeadingProps {
  code: string;
  title: string;
  description?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}

export function MetadataLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-[#AEB5BD] ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  code,
  title,
  description,
  action,
  as = "h2",
}: SectionHeadingProps) {
  const HeadingTag = as;
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#363B42] pb-6 mb-8">
      <div className="max-w-2xl">
        <MetadataLabel className="mb-2 text-[#F28C28]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F28C28]" aria-hidden="true" />
          {code}
        </MetadataLabel>
        <HeadingTag
          className={
            as === "h1"
              ? "text-3xl sm:text-4xl font-semibold tracking-tight text-[#D8DEE5]"
              : "text-2xl sm:text-3xl font-semibold tracking-tight text-[#D8DEE5]"
          }
        >
          {title}
        </HeadingTag>
        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-[#AEB5BD] leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
