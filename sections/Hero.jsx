"use client";
import { useEffect, useState } from "react";
import { personalInfo, stats } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";

const roles = personalInfo.roles;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!isDeleting && charIndex <= current.length) {
      timeout = setTimeout(() => { setDisplayText(current.slice(0, charIndex)); setCharIndex(c => c + 1); }, 80);
    } else if (!isDeleting && charIndex > current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => { setDisplayText(current.slice(0, charIndex - 1)); setCharIndex(c => c - 1); }, 40);
    } else {
      setIsDeleting(false);
      setRoleIndex(r => (r + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Hero glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/8 dark:border-primary/5 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full border border-accent/6 dark:border-accent/5 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "32s" }} />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <AnimatedSection animation="fade-down" delay={100}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/8 dark:bg-primary/10 border border-primary/20 dark:border-primary/25 text-primary dark:text-primary-dark text-sm font-mono mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for Internship &amp; Freelance
          </div>
        </AnimatedSection>

        {/* Name */}
        <AnimatedSection animation="fade-up" delay={200}>
          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-4 text-light-heading dark:text-dark-heading">
            I'm <span className="gradient-text-animate">{personalInfo.name}</span>
          </h1>
        </AnimatedSection>

        {/* Typing role */}
        <AnimatedSection animation="fade-up" delay={350}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-light-muted dark:text-dark-muted font-mono text-sm sm:text-base">&gt;&gt;</span>
            <h2 className="font-mono text-xl sm:text-2xl md:text-3xl text-light-body dark:text-dark-body">
              {displayText}
              <span className="inline-block w-0.5 h-7 bg-primary dark:bg-primary-dark ml-1 animate-pulse" />
            </h2>
          </div>
        </AnimatedSection>

        {/* Bio */}
        <AnimatedSection animation="fade-up" delay={450}>
          <p className="text-light-body dark:text-dark-body text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            {personalInfo.bio}
          </p>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection animation="fade-up" delay={550}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary !text-white font-display font-bold px-8 py-4 rounded-xl text-base w-full sm:w-auto"
            >
              <span className="flex items-center justify-center gap-2">
                View My Work
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 rounded-xl text-base font-display font-semibold border border-light-border dark:border-dark-border text-light-heading dark:text-dark-heading hover:border-primary/40 hover:bg-primary/5 hover:text-primary dark:hover:text-primary-dark transition-all duration-300 w-full sm:w-auto"
            >
              Contact Me
            </button>
          </div>
        </AnimatedSection>

        {/* Stats */}
        <AnimatedSection animation="fade-up" delay={650}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-4 hover-lift neon-border text-center">
                <div className="font-display font-bold text-3xl gradient-text mb-1">{stat.value}</div>
                <div className="text-light-muted dark:text-dark-muted text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Scroll indicator */}
        <AnimatedSection animation="fade-up" delay={800}>
          <div className="mt-16 flex flex-col items-center gap-2 text-light-muted dark:text-dark-muted">
            <span className="text-xs font-mono">scroll down</span>
            <div className="w-px h-12 bg-gradient-to-b from-primary/50 dark:from-primary-dark/50 to-transparent animate-pulse" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
