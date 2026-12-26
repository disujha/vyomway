import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showDescriptor?: boolean;
  size?: "header" | "footer";
  href?: string;
}

/**
 * Renders the approved VYOMWAY brand mark directly from /favicon.svg
 * without recreating or modifying the approved logo geometry or colours.
 */
export function BrandLogo({
  variant = "light",
  showDescriptor = true,
  size = "header",
  href = "/",
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const isHeader = size === "header";

  const content = (
    <span className="inline-flex items-center gap-3 group">
      <span
        className={
          isDark
            ? "inline-flex items-center justify-center bg-white p-1.5 shrink-0"
            : "inline-flex items-center justify-center shrink-0"
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/favicon.svg"
          alt="VYOMWAY logo mark"
          width={isHeader ? 40 : 36}
          height={isHeader ? 40 : 36}
          className={
            isHeader
              ? "h-9 w-9 sm:h-10 sm:w-10 object-contain"
              : "h-9 w-9 object-contain"
          }
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-[0.18em] uppercase ${
            isHeader ? "text-[17px] sm:text-[19px]" : "text-[17px]"
          } ${isDark ? "text-white" : "text-navy"}`}
        >
          VYOMWAY
        </span>
        {showDescriptor && (
          <span
            className={`${
              isHeader ? "hidden sm:block" : "block"
            } mt-1 font-mono text-[9.5px] font-medium tracking-[0.12em] uppercase ${
              isDark ? "text-[#A7CBE4]" : "text-graphite/80"
            }`}
          >
            Urban Infrastructure &amp; Mobility
          </span>
        )}
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label="VYOMWAY — Urban Infrastructure & Mobility Home"
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-infra-blue focus-visible:outline-offset-4"
    >
      {content}
    </Link>
  );
}
