"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const prefersReducedMotion = useReducedMotion();
  const isDark = tone === "dark";

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-all duration-200 ${
              isDark
                ? isOpen
                  ? "bg-[#353535] border-white/30"
                  : "bg-[#2b2b2b] border-white/15 hover:border-white/25"
                : isOpen
                  ? "bg-white border-black/30 shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
                  : "bg-white border-black/10 hover:border-black/25"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-5 p-5 sm:p-6 text-left cursor-pointer group"
            >
              <div className="min-w-0">
                {item.category && (
                  <span
                    className={`block text-[10px] font-medium uppercase tracking-[0.18em] mb-1.5 ${
                      isDark ? "text-white/50" : "text-[#303030]/55"
                    }`}
                  >
                    {item.category}
                  </span>
                )}
                <span
                  className={`font-heading font-bold text-base sm:text-[17px] leading-snug ${
                    isDark ? "text-white" : "text-black"
                  }`}
                >
                  {item.question}
                </span>
              </div>
              <span
                className={`mt-0.5 shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border transition-colors duration-200 ${
                  isDark
                    ? isOpen
                      ? "bg-white text-black border-white"
                      : "border-white/20 text-white group-hover:border-white/40"
                    : isOpen
                      ? "bg-black text-white border-black"
                      : "bg-[#f7f7f7] border-black/10 text-black group-hover:border-black/30"
                }`}
              >
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReducedMotion ? undefined : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-[15px] leading-relaxed ${
                      isDark ? "text-white/75" : "text-[#303030]/80"
                    }`}
                  >
                    <div
                      className={`pt-3.5 border-t ${
                        isDark ? "border-white/10" : "border-black/10"
                      }`}
                    >
                      {item.answer}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
