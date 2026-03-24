import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import StatsSection from "@/components/StatsSection";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CustomCursor from "@/components/CustomCursor";
import ParticleBackground from "@/components/ParticleBackground";
import FloatingSocials from "@/components/FloatingSocials";
import FloatingEmail from "@/components/FloatingEmail";

const Index = () => {
  return (
    <main className="min-h-screen bg-background scroll-smooth cursor-none md:cursor-none">
      <CustomCursor />
      <ParticleBackground />
      <FloatingSocials />
      <FloatingEmail />
      <Navbar />
      <Hero />
      <TechStack />
      <StatsSection />
      <Projects />
      <Timeline />
      <About />
      <Certificates />
      <CallToAction />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
};

export default Index;
