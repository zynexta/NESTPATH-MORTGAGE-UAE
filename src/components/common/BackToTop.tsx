"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-[136px] right-4 lg:bottom-[88px] lg:right-7 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-black text-white border border-white/20 shadow-lg flex items-center justify-center hover:bg-[#303030] transition-colors cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}

