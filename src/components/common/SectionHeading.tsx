import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const alignClass = align === "center" ? "text-center mx-auto" : "text-start";

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs font-medium uppercase tracking-[0.2em] mb-3 ${
            isDark ? "text-white/60" : "text-[#303030]/70"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight ${
          isDark ? "text-white" : "text-black"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-white/75" : "text-[#303030]/80"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

