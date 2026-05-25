import { experience } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import clsx from "clsx";
import { FaRocket, FaBriefcase } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" className="section-padding px-6 bg-light-bg2 dark:bg-dark-bg2">
      <div className="max-w-4xl mx-auto p-3">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          {/* <span className="section-label">WHERE I'VE WORKED</span> */}
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-light-heading dark:text-dark-heading">
            <span className="gradient-text">Experience</span>
          </h2>
        </AnimatedSection>

        <div className="relative">
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px timeline-line" />
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <AnimatedSection key={exp.id} animation="fade-left" delay={i * 150}>
                <div className="relative flex gap-6 sm:gap-10 p-2">
                  <div className="relative flex-shrink-0 mt-1">
                    <div className={clsx(
                      "w-12 h-12 sm:w-16 sm:h-16 rounded-xl border-2 flex items-center justify-center text-xl z-10 relative bg-light-card dark:bg-dark-card",
                      exp.current ? "border-primary dark:border-primary-dark shadow-primary-glow" : "border-light-border dark:border-dark-border"
                    )}>
                      {exp.current ? <FaRocket /> : <FaBriefcase />}
                    </div>
                    {exp.current && <div className="absolute -inset-1 rounded-xl border border-primary/20 dark:border-primary-dark/20 animate-pulse" />}
                  </div>

                  <div className="flex-1 bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border p-6 hover:border-primary/25 dark:hover:border-primary-dark/25 transition-all duration-300 shadow-card-light dark:shadow-none hover-lift">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-display font-bold text-light-heading dark:text-dark-heading text-xl">{exp.role}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-primary dark:text-primary-dark font-medium">{exp.company}</span>
                          <span className="text-light-border dark:text-dark-border">•</span>
                          <span className="text-light-muted dark:text-dark-muted text-sm">{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                        <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/8 dark:bg-primary/10 border border-primary/15 text-primary dark:text-primary-dark">
                          {exp.period}
                        </span>
                        <span className={clsx(
                          "px-3 py-1 rounded-full text-xs font-mono border",
                          exp.current ? "bg-emerald-500/8 border-emerald-400/20 text-emerald-600 dark:text-emerald-400" : "bg-light-bg2 dark:bg-dark-bg2 border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted"
                        )}>
                          {exp.current ? "● Current" : exp.type}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, di) => (
                        <li key={di} className="flex gap-2 text-sm text-light-body dark:text-dark-body">
                          <span className="text-primary dark:text-primary-dark mt-1 flex-shrink-0">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-3 border-t border-light-border dark:border-dark-border">
                      {exp.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent/6 dark:bg-accent/10 border border-accent/15 dark:border-accent/20 text-accent dark:text-accent-dark">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
