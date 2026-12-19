import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  tone = "light",
}: {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}) {
  const textBase = tone === "dark" ? "text-white/65" : "text-[#303030]/65";
  const textActive = tone === "dark" ? "text-white" : "text-black";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        <li>
          <Link href="/" className={`${textBase} hover:${textActive} transition-colors`}>
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className={`w-3.5 h-3.5 ${textBase}`} />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`${textBase} hover:${textActive} transition-colors`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={`font-medium ${textActive}`}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

