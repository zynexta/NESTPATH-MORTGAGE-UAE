import React from "react";

interface NestpathLogoProps {
  variant?: "full" | "monogram" | "horizontal";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Official NESTPATH vector brand mark & lockups.
 * Preserves the exact NP monogram geometry with the ascending path cut-out
 * and monochromatic brand identity (#000000, #303030, #FFFFFF).
 */
export function NestpathMonogram({
  tone = "dark",
  className = "h-8 w-auto",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const fill = tone === "light" ? "#FFFFFF" : "#000000";

  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NESTPATH Monogram"
    >
      {/* Left stem + diagonal of N with clean path cutout */}
      <path
        d="M8 80V8H27L54 46V8H72C94 8 108 19 108 38C108 57 94 67 73 67H58V80H40V64C40 52 54 43 66 37C58 43 49 52 44 63L26 36V80H8ZM73 50C83 50 89 45 89 38C89 31 83 25 73 25H63V50H73Z"
        fill={fill}
        fillRule="evenodd"
        clipRule="evenodd"
      />
      {/* Ascending path ribbon dividing N and P */}
      <path
        d="M23 80C32 62 49 48 70 39C54 51 42 64 38 80H23Z"
        fill={tone === "light" ? "#303030" : "#FFFFFF"}
      />
    </svg>
  );
}

export function NestpathLogo({
  variant = "horizontal",
  tone = "dark",
  className = "",
}: NestpathLogoProps) {
  const textColor = tone === "light" ? "text-white" : "text-black";
  const subColor = tone === "light" ? "text-white/80" : "text-[#303030]";

  if (variant === "monogram") {
    return <NestpathMonogram tone={tone} className={className || "h-8 w-auto"} />;
  }

  if (variant === "full") {
    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <NestpathMonogram tone={tone} className="h-10 w-auto mb-1.5" />
        <span
          className={`font-heading font-extrabold tracking-[0.04em] text-lg leading-none ${textColor}`}
        >
          NESTPATH
        </span>
        <span
          className={`text-[9px] font-medium tracking-[0.22em] uppercase mt-1 ${subColor}`}
        >
          MORTGAGE BROKERS
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <NestpathMonogram tone={tone} className="h-8 w-auto shrink-0" />
      <div className="flex flex-col">
        <span
          className={`font-heading font-extrabold tracking-[0.03em] text-base sm:text-lg leading-none ${textColor}`}
        >
          NESTPATH
        </span>
        <span
          className={`text-[8px] sm:text-[9px] font-medium tracking-[0.2em] uppercase mt-1 ${subColor}`}
        >
          MORTGAGE BROKERS
        </span>
      </div>
    </div>
  );
}

