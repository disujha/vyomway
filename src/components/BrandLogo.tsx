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
    <span className="inline-flex items-center gap-2.5 sm:gap-3.5 group">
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
          width={isHeader ? 46 : 38}
          height={isHeader ? 46 : 38}
          className={
            isHeader
              ? "h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 object-contain"
              : "h-9 w-9 object-contain"
          }
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-[0.16em] sm:tracking-[0.2em] uppercase ${
            isHeader
              ? "text-[18px] sm:text-[21px] lg:text-[22px]"
              : "text-[18px] sm:text-[19px]"
          } ${isDark ? "text-white" : "text-navy"}`}
        >
          VYOMWAY
        </span>
        {showDescriptor && (
          <span
            className={`${
              isHeader ? "hidden sm:block" : "block"
            } mt-1 font-semibold tracking-[0.17em] uppercase ${
              isHeader
                ? "text-[9px] sm:text-[10px]"
                : "text-[9px] sm:text-[9.5px]"
            } ${isDark ? "text-[#A7CBE4]" : "text-infra-blue"}`}
          >
            URBAN INFRASTRUCTURE &amp; MOBILITY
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
