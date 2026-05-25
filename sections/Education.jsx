import { education } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import clsx from "clsx";
import {
  FaGraduationCap,
  FaSchool,
  FaCalendarAlt,
  FaTrophy,
} from "react-icons/fa";

export default function Education() {
  return (
    <section
      id="education"
      className="section-padding px-6 bg-light-bg dark:bg-dark-bg"
    >
      <div className="max-w-4xl mx-auto">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <span className="section-label">ACADEMIC BACKGROUND</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-light-heading dark:text-dark-heading">
            My <span className="gradient-text">Education</span>
          </h2>
        </AnimatedSection>

        <div className="space-y-6 p-3">
          {education.map((edu, i) => (
            <AnimatedSection key={edu.id} animation="fade-up" delay={i * 150}>
              <div
                className={clsx(
                  "relative bg-light-card dark:bg-dark-card rounded-2xl p-6 border transition-all duration-300 hover-lift shadow-card-light dark:shadow-none",
                  edu.current
                    ? "border-primary/25 dark:border-primary-dark/25 bg-primary/2 dark:bg-primary/3"
                    : "border-light-border dark:border-dark-border hover:border-primary/20",
                )}
              >
                {edu.current && (
                  // <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/8 border border-emerald-400/20 text-emerald-600 dark:text-emerald-400">
                  //   ● Ongoing
                  // </div>
                  <div className="absolute top-2 right-2 sm:top-4 sm:right-4 px-2 py-1 sm:px-3 rounded-full text-[10px] sm:text-xs font-mono bg-emerald-500/8 border border-emerald-400/20 text-emerald-600 dark:text-emerald-400">
                    ● Ongoing
                  </div>
                )}
                <div className="flex gap-5">
                  <div
                    className={clsx(
                      "w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl border",
                      edu.current
                        ? "bg-primary/8 dark:bg-primary/10 border-primary/15 dark:border-primary-dark/20"
                        : "bg-light-bg2 dark:bg-dark-bg2 border-light-border dark:border-dark-border",
                    )}
                  >
                    {edu.icon === "graduation" ? (
                      <FaGraduationCap />
                    ) : (
                      <FaSchool />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-light-heading dark:text-dark-heading text-xl leading-tight">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="text-primary dark:text-primary-dark font-medium text-sm">
                        {edu.institution}
                      </span>
                      <span className="text-light-border dark:text-dark-border hidden sm:block">
                        •
                      </span>
                      <span className="text-light-muted dark:text-dark-muted text-sm">
                        {edu.location}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-3">
                      <span className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-accent/6 dark:bg-accent/10 border border-accent/15 text-accent dark:text-accent-dark">
                        <FaCalendarAlt /> {edu.period}
                      </span>
                      {/* <span className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-primary/8 dark:bg-primary/10 border border-primary/15 text-primary dark:text-primary-dark">
                        {edu.grade}
                      </span> */}
                    </div>
                    <p className="text-light-body dark:text-dark-body text-sm mt-3 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
