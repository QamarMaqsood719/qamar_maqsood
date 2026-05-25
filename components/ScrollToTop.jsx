"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={clsx(
        "fixed bottom-[88px] right-[84px] z-40",
        "w-10 h-10 rounded-xl flex items-center justify-center",
        "bg-light-card dark:bg-dark-card",
        "border border-light-border dark:border-dark-border",
        "text-primary dark:text-primary-dark",
        "shadow-card-light dark:shadow-card-dark",
        "hover:bg-primary hover:text-white hover:border-primary hover:scale-110",
        "transition-all duration-300",
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
      )}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
