"use client";
import { useEffect, useState } from "react";
import { MdLightMode, MdDarkMode } from "react-icons/md";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    const root = document.documentElement;
    if (next) {
      root.classList.add("dark");
      root.style.setProperty("--toast-bg", "#111827");
      root.style.setProperty("--toast-color", "#F8FAFC");
      root.style.setProperty("--toast-border", "rgba(96,165,250,0.2)");
    } else {
      root.classList.remove("dark");
      root.style.setProperty("--toast-bg", "#FFFFFF");
      root.style.setProperty("--toast-color", "#0F172A");
      root.style.setProperty("--toast-border", "#CBD5E1");
    }
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch (_) {}
  };

  if (!mounted) {
    return <div className="w-10 h-10 rounded-xl" />;
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center
        border border-light-border dark:border-dark-border
        bg-light-bg2 dark:bg-dark-bg2
        hover:border-primary/40 hover:bg-primary/5
        transition-all duration-300 group overflow-hidden"
    >
      {/* Sun icon */}
      {/* <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-500"
        style={{
          opacity: dark ? 0 : 1,
          transform: dark ? "rotate(90deg) scale(0.5)" : "rotate(0deg) scale(1)",
        }}
      >
        <svg className="w-4.5 h-4.5 text-amber-500" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" strokeWidth="2" />
          <path strokeWidth="2" strokeLinecap="round"
            d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      </span> */}
      {/* Light Icon */}
      <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-500"
        style={{
          opacity: dark ? 0 : 1,
          transform: dark
            ? "rotate(90deg) scale(0.5)"
            : "rotate(0deg) scale(1)",
        }}
      >
        <MdLightMode className="text-yellow-500 text-[20px]" />
      </span>

      {/* Moon icon */}
      {/* <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-500"
        style={{
          opacity: dark ? 1 : 0,
          transform: dark
            ? "rotate(0deg) scale(1)"
            : "rotate(-90deg) scale(0.5)",
        }}
      >
        <svg
          className="w-4 h-4 text-primary-dark"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      </span> */}
      {/* Moon icon */}
      <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-500"
        style={{
          opacity: dark ? 1 : 0,
          transform: dark
            ? "rotate(0deg) scale(1)"
            : "rotate(-90deg) scale(0.5)",
        }}
      >
        <svg
          className="w-4 h-4 text-primary-dark"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      </span>
    </button>
  );
}
