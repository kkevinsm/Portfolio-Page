import Navbar from "./components/Navbar";
import MotionProvider from "./components/MotionProvider";
import HeroSection from "./components/HeroSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import FreelanceSection from "./components/FreelanceSection";
import SkillsSection from "./components/SkillsSection";
import GitHubActivityView from "./components/GitHubActivityView";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Snow from "./components/Snow";

export default function Home() {
  return (
    <MotionProvider>
      <main
        style={{
          minHeight: "100vh",
          position: "relative",
          backgroundColor: "#121212",
        }}
      >
        {/* Tactile film grain overlay across the entire canvas */}
        <div className="film-grain-overlay" aria-hidden="true" />

        <Navbar />
        <HeroSection />
        <EducationSection />
        <ExperienceSection />
        <FreelanceSection />
        <SkillsSection />
        <GitHubActivityView />
        <ContactSection />
        <Footer />
        <Snow />
      </main>
    </MotionProvider>
  );
}
