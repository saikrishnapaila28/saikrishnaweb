import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GlassCursor from "@/components/GlassCursor";
import { ResumeProvider } from "@/components/ResumeContext";

export default function Home() {
  return (
    <ResumeProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <GlassCursor />
      <Navbar />

      <main
        id="main-content"
        className="min-h-dvh relative text-ink bg-paper page-botanical-atmosphere"
      >
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </ResumeProvider>
  );
}
