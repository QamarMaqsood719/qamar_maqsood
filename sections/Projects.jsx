"use client";
import { useState } from "react";
import { projects, projectCategories } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import clsx from "clsx";
import { FaStar } from "react-icons/fa";

function ProjectCard({ project, index }) {
  return (
    <AnimatedSection animation="fade-up" delay={index * 80}>
      <div className="group bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border overflow-hidden hover:border-primary/30 dark:hover:border-primary-dark/30 hover-lift transition-all duration-300 flex flex-col h-full shadow-card-light dark:shadow-none">
        {/* Image area */}
        <div className="relative h-44 bg-gradient-to-br from-light-bg2 to-light-bg dark:from-dark-bg2 dark:to-dark-bg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl bg-primary/8 dark:bg-primary/10 border border-primary/15 dark:border-primary/20">
              {project.category === "Full-Stack" ? "🌐" : project.category === "Frontend" ? "🎨" : "⚙️"}
            </div>
          </div>
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-mono bg-light-card/90 dark:bg-dark-card/90 border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted">
            {project.category}
          </div>
          {project.featured && (
            <div className="absolute top-3 flex gap-1 right-3 px-2.5 py-1 rounded-full text-xs font-mono bg-primary/10 dark:bg-primary/15 border border-primary/20 text-primary dark:text-primary-dark">
              <span><FaStar /> </span><span>Featured</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-bold text-light-heading dark:text-dark-heading text-lg mb-2 group-hover:text-primary dark:group-hover:text-primary-dark transition-colors">
            {project.title}
          </h3>
          <p className="text-light-body dark:text-dark-body text-sm leading-relaxed flex-1">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mt-4 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-mono tag-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-3 pt-3 border-t border-light-border dark:border-dark-border">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-light-muted dark:text-dark-muted hover:text-light-heading dark:hover:text-dark-heading text-xs font-medium transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-primary dark:text-primary-dark hover:underline text-xs font-medium ml-auto">
                Live Demo
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding px-6 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          {/* <span className="section-label">What I'VE built</span> */}
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-light-heading dark:text-dark-heading">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-light-body dark:text-dark-body mt-4 max-w-xl mx-auto">
            A collection of real-world projects demonstrating my full-stack capabilities.
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={150} className="flex justify-center mb-10">
          <div className="flex gap-1.5 p-1.5 rounded-xl bg-light-bg2 dark:bg-dark-bg2 border border-light-border dark:border-dark-border">
            {projectCategories.map((cat) => (
              <button key={cat} onClick={() => setActiveFilter(cat)}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-medium font-display transition-all duration-300",
                  activeFilter === cat
                    ? "btn-primary !text-white shadow-btn-light dark:shadow-btn-dark"
                    : "text-light-muted dark:text-dark-muted hover:text-light-heading dark:hover:text-dark-heading hover:bg-light-card dark:hover:bg-dark-card"
                )}>
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid p-4 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
        </div>

        <AnimatedSection animation="fade-up" delay={300} className="text-center mt-12">
          <a href="https://github.com/QamarMaqsood719" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border border-light-border dark:border-dark-border text-light-heading dark:text-dark-heading hover:border-primary/40 hover:bg-primary/4 font-display font-semibold transition-all duration-300 hover:-translate-y-0.5">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            View All on GitHub
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
