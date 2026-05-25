"use client";
import { useInView } from "react-intersection-observer";
import { skills } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
// import Frontend from "../assets/frontend.png"
import { FaLaptopCode, FaCogs, FaDatabase, FaTools } from "react-icons/fa";

const categoryIcons = { Frontend: <FaLaptopCode />, Backend: <FaCogs />, Database: <FaDatabase />, 
  "Tools & DevOps": <FaTools /> };

function SkillBar({ name, level, delay, color }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-light-heading dark:text-dark-heading text-sm font-medium">{name}</span>
        <span className="font-mono text-xs text-light-muted dark:text-dark-muted">{level}%</span>
      </div>
      <div className="h-1.5 skill-track rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: inView ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            transitionDelay: `${delay}ms`,
            boxShadow: inView ? `0 0 8px ${color}50` : "none",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding px-6 bg-light-bg2 dark:bg-dark-bg2">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          {/* <span className="section-label">02. what i know</span> */}
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-light-heading dark:text-dark-heading">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-light-body dark:text-dark-body mt-4 max-w-xl mx-auto">
            Technologies I work with daily to build modern, scalable web applications.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 px-4 md:px-0">
          {skills.map((category, ci) => (
            <AnimatedSection key={category.category} animation="fade-up" delay={ci * 100}>
              <div className="bg-light-card dark:bg-dark-card rounded-2xl p-6 border border-light-border dark:border-dark-border hover:border-primary/30 dark:hover:border-primary-dark/30 transition-all duration-300 h-full shadow-card-light dark:shadow-none hover-lift">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-primary/8 dark:bg-primary/10 border border-primary/15 dark:border-primary/20">
                    {categoryIcons[category.category] || "💡"}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-light-heading dark:text-dark-heading text-lg">{category.category}</h3>
                    <span className="text-light-muted dark:text-dark-muted text-xs font-mono">{category.items.length} skills</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {category.items.map((skill, si) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={si * 80} color={category.color} />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={400} className="mt-12">
          <div className="text-center">
            <p className="text-light-muted dark:text-dark-muted text-sm font-mono mb-6">
              Additional Technologies & Tools</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["TypeScript", "Python", "Bootstrap 5", "SASS", "Firebase", "Figma ", "Zustand", "Prisma", "Webpack", "Linux"].map((tech) => (
                <span key={tech} className="px-4 py-2 rounded-full bg-light-bg2 dark:bg-dark-bg2 border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted text-sm hover:text-primary dark:hover:text-primary-dark hover:border-primary/30 hover:bg-primary/4 transition-all duration-300 cursor-default">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
