import Link from "next/link";
import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "outline-dark" | "outline-light" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  disabled?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-black text-white border border-black hover:bg-[#303030] hover:border-[#303030]",
  secondary:
    "bg-[#303030] text-white border border-[#303030] hover:bg-black hover:border-black",
  "outline-dark":
    "bg-transparent text-black border border-black/30 hover:border-black hover:bg-black hover:text-white",
  "outline-light":
    "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white hover:text-black",
  white:
    "bg-white text-black border border-white hover:bg-white/90",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  disabled = false,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={base}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base}>
      {children}
    </button>
  );
}

