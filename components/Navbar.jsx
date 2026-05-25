"use client";
import { useState, useEffect } from "react";
import { personalInfo } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";
import clsx from "clsx";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "nav-blur bg-light-bg/85 dark:bg-dark-bg/85 border-b border-light-border/60 dark:border-dark-border/40 py-3 shadow-card-light dark:shadow-none"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNav("#hero"); }}
          className="font-display font-bold text-xl"
        >
          <span className="gradient-text">&lt;</span>
          <span className="text-light-heading dark:text-dark-heading">{personalInfo.name.split(" ")[0]}</span>
          <span className="gradient-text">/&gt;</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className={clsx(
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300",
                  isActive
                    ? "text-primary dark:text-primary-dark"
                    : "text-light-muted dark:text-dark-muted hover:text-light-heading dark:hover:text-dark-heading"
                )}
              >
                {isActive && (
                  <span className="absolute inset-0 bg-primary/8 dark:bg-primary/10 rounded-lg border border-primary/15 dark:border-primary-dark/20" />
                )}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Theme toggle + Resume + Hamburger */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={personalInfo.resume}
            download
            className="hidden md:flex btn-primary font-display font-semibold text-sm px-5 py-2.5 rounded-xl items-center gap-2 !text-white"
          >
            <span>Resume</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg2 dark:bg-dark-bg2"
            aria-label="Toggle menu"
          >
            <span className={clsx("w-5 h-0.5 bg-light-heading dark:bg-dark-heading rounded-full transition-all duration-300", mobileOpen && "rotate-45 translate-y-2")} />
            <span className={clsx("w-5 h-0.5 bg-light-heading dark:bg-dark-heading rounded-full transition-all duration-300", mobileOpen && "opacity-0 scale-x-0")} />
            <span className={clsx("w-5 h-0.5 bg-light-heading dark:bg-dark-heading rounded-full transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-2")} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={clsx("md:hidden overflow-hidden transition-all duration-400", mobileOpen ? "max-h-[450px] opacity-100" : "max-h-0 opacity-0")}>
        <div className="px-6 pt-3 pb-5 flex flex-col gap-1 border-t border-light-border/40 dark:border-dark-border/40 bg-light-bg/95 dark:bg-dark-bg2/95">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className={clsx(
                  "px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary/8 dark:bg-primary/10 text-primary dark:text-primary-dark border border-primary/15"
                    : "text-light-muted dark:text-dark-muted hover:text-light-heading dark:hover:text-dark-heading hover:bg-light-bg2 dark:hover:bg-dark-bg2"
                )}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={personalInfo.resume}
            download
            className="mt-2 btn-primary !text-white font-semibold text-sm px-5 py-3 rounded-xl text-center"
          >
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}
