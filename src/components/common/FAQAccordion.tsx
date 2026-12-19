"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQItem } from "@/types/mortgage";

export function FAQAccordion({
  items,
  tone = "light",
}: {
  items: FAQItem[];
  tone?: "light" | "dark";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = tone === "dark";

  return (
    <div
      className={`divide-y border-y ${
        isDark ? "divide-white/15 border-white/15" : "divide-black/10 border-black/10"
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
            >
              <div>
                {item.category && (
                  <span
                    className={`block text-[11px] uppercase tracking-[0.16em] mb-1.5 ${
                      isDark ? "text-white/50" : "text-[#303030]/60"
                    }`}
                  >
                    {item.category}
                  </span>
                )}
                <span
                  className={`font-heading font-bold text-base sm:text-lg leading-snug ${
                    isDark ? "text-white" : "text-black"
                  }`}
                >
                  {item.question}
                </span>
              </div>
              <span
                className={`mt-1 shrink-0 w-7 h-7 flex items-center justify-center border transition-colors ${
                  isDark
                    ? "border-white/25 text-white group-hover:bg-white group-hover:text-black"
                    : "border-black/20 text-black group-hover:bg-black group-hover:text-white"
                }`}
              >
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div
                className={`mt-3 pr-10 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-white/75" : "text-[#303030]/85"
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

