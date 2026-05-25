import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// import ScrollToTop from "@/components/ScrollToTop";
import ChatWidget from "@/components/ChatWidget";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    // <main className="relative overflow-hidden min-h-screen bg-light-bg dark:bg-dark-bg">
    // <main className="relative min-h-screen bg-light-bg dark:bg-dark-bg">
    <main className="relative overflow-x-hidden min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" style={{ backgroundSize: "60px 60px" }} />

      {/* Ambient orbs — light mode subtle, dark mode vivid */}
      <div className="fixed top-0 left-1/4 w-96 h-96 orb bg-primary/6 dark:bg-accent/15 pointer-events-none z-0" />
      <div className="fixed bottom-1/3 right-1/4 w-80 h-80 orb bg-accent/6 dark:bg-primary/8 pointer-events-none z-0" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
        <Footer />
      </div>

      {/* <ScrollToTop /> */}
      {/* <ChatWidget /> */}
    </main>
  );
}
