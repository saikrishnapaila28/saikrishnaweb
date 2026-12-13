import PerformanceTier from "@/components/PerformanceTier";
import CinematicBackground from "@/components/CinematicBackground";
import SynthSparkles from "@/components/SynthSparkles";
import GlassPointerLight from "@/components/GlassPointerLight";
import GlassCursor from "@/components/GlassCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ResumeProvider } from "@/components/ResumeContext";

export default function Home() {
  return (
    <ResumeProvider>
      <PerformanceTier />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Shared continuous viewport-fixed cinematic botanical environment */}
      <CinematicBackground />
      <SynthSparkles />

      {/* Pointer-responsive glass lighting and custom translucent glass cursor */}
      <GlassPointerLight />
      <GlassCursor />

      <Navbar />

      <main id="main-content" className="min-h-dvh relative z-10 text-ink">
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
