import { personalInfo } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import { GrDocumentPerformance } from "react-icons/gr";
import { PiTargetBold } from "react-icons/pi";
import { FcCollaboration } from "react-icons/fc";
import { MdRocketLaunch } from "react-icons/md";
// import { FaCheckCircle } from "react-icons/fa";


const highlights = [
  // { icon: "⚡", label: "Fast Learner", desc: "Quickly adapt to new technologies" },
  { icon: <GrDocumentPerformance />, label: "Fast Learner", desc: "Quickly adapt to new technologies" },
  { icon: <PiTargetBold />, label: "Problem Solver", desc: "Creative solutions to complex problems" },
  { icon: <FcCollaboration />, label: "Team Player", desc: "Collaborative and communicative" },
  { icon: <MdRocketLaunch />, label: "Results Driven", desc: "Focused on delivering quality output" },
];

export default function About() {
  return (
    <section id="about" className="section-padding px-6 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          {/* <span className="section-label">WHO AM I</span> */}
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-light-heading dark:text-dark-heading">
            About <span className="gradient-text">Me</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 items-center p-2">
          {/* Avatar */}
          <AnimatedSection animation="fade-right" delay={200}>
            <div className="relative flex justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                <div className="absolute inset-0 rounded-3xl border-2 border-dashed border-primary/25 dark:border-primary-dark/25 animate-spin-slow" />
                <div className="absolute inset-3 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/15 dark:to-accent/15 border border-light-border dark:border-dark-border shadow-card-light dark:shadow-card-dark">
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-display font-bold text-9xl gradient-text opacity-60">
                      {personalInfo.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 glass-card neon-border rounded-xl px-4 py-3 shadow-card-light dark:shadow-card-dark">
                  <div className="font-display font-bold text-2xl gradient-text">1+</div>
                  <div className="text-light-muted dark:text-dark-muted text-xs">Years Coding</div>
                </div>
                <div className="absolute -top-4 -left-4 glass-card neon-border rounded-xl px-4 py-3 shadow-card-light dark:shadow-card-dark">
                  <div className="font-display font-bold text-2xl gradient-text">15+</div>
                  <div className="text-light-muted dark:text-dark-muted text-xs">Projects</div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection animation="fade-left" delay={300}>
            <div className="space-y-6 p-4">
              <div>
                <h3 className="font-display font-bold text-2xl text-light-heading dark:text-dark-heading mb-4">
                  A Passionate <span className="text-primary dark:text-primary-dark">Developer</span>
                  {/* <span className="text-primary dark:text-primary-dark">Pakistan</span> */}
                </h3>
                <p className="text-light-body dark:text-dark-body leading-relaxed">{personalInfo.bio}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {[
                  { label: "Name", value: personalInfo.name },
                  { label: "Email", value: personalInfo.email },
                  { label: "Location", value: personalInfo.location },
                  { label: "Availability", value: "Open to Work"},
                ].map((item) => (
                  <div key={item.label} className="rounded-xl p-3 bg-light-bg2 dark:bg-dark-bg2 border border-light-border dark:border-dark-border">
                    <span className="text-light-muted dark:text-dark-muted text-xs font-mono block">{item.label}</span>
                    <span className="text-light-heading dark:text-dark-heading font-medium truncate block mt-0.5">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {highlights.map((h) => (
                  <div key={h.label} className="rounded-xl p-4 bg-light-bg2 dark:bg-dark-bg2 border border-light-border dark:border-dark-border hover:border-primary/30 hover:bg-primary/4 dark:hover:bg-primary/8 transition-all duration-300 group">
                    <span className="text-2xl">{h.icon}</span>
                    <div className="mt-2 font-display font-semibold text-light-heading dark:text-dark-heading text-sm group-hover:text-primary dark:group-hover:text-primary-dark transition-colors">{h.label}</div>
                    <div className="text-light-muted dark:text-dark-muted text-xs mt-0.5">{h.desc}</div>
                  </div>
                ))}
              </div>  

              <a href={personalInfo.resume} download className="inline-flex items-center gap-3 btn-primary !text-white font-display font-bold px-6 py-3 rounded-xl">
                <span>Download Resume</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
