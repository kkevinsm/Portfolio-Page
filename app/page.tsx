import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import FreelanceSection from "./components/FreelanceSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        position: "relative",
        background: "#1A435A",
        backgroundImage:
          "radial-gradient(ellipse at 10% 20%, rgba(73,135,164,0.18) 0%, transparent 50%), radial-gradient(ellipse at 90% 80%, rgba(73,135,164,0.12) 0%, transparent 50%)",
      }}
    >
      {/* Subtle grid texture overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.02,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          zIndex: 0,
        }}
      />

      <Navbar />
      <HeroSection />
      <EducationSection />
      <ExperienceSection />
      <FreelanceSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
