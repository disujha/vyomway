import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showDescriptor?: boolean;
  href?: string;
}

/**
 * Renders the approved VYOMWAY brand mark directly from /favicon.svg
 * without recreating or modifying the approved logo geometry or colours.
 */
export function BrandLogo({
  variant = "light",
  showDescriptor = true,
  href = "/",
}: BrandLogoProps) {
  const isDark = variant === "dark";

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
          width={36}
          height={36}
          className="h-9 w-9 object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[18px] sm:text-[19px] font-extrabold tracking-[0.2em] uppercase ${
            isDark ? "text-white" : "text-navy"
          }`}
        >
          VYOMWAY
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 text-[9px] sm:text-[9.5px] font-semibold tracking-[0.18em] uppercase ${
              isDark ? "text-[#A7CBE4]" : "text-infra-blue"
            }`}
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
