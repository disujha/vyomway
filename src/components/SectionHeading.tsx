interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  accentDot?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
  accentDot = false,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div
        className={`inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] ${
          isDark ? "text-[#79C4EC]" : "text-infra-blue"
        }`}
      >
        <span
          className={`h-[2px] w-6 ${
            accentDot ? "bg-energy-orange" : isDark ? "bg-[#79C4EC]" : "bg-infra-blue"
          }`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-4 font-heading text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.02em] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[16px] sm:text-[17px] leading-[1.7] ${
            isDark ? "text-white/80" : "text-graphite"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
