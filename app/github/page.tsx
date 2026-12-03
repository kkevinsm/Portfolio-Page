import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import GitHubActivityView from "../components/GitHubActivityView";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "GitHub Activity | Kevin Safrisal Maulana",
  description:
    "Live public GitHub repositories, 6-month contribution matrix, and recent engineering activity by Kevin Safrisal Maulana.",
};

export default function GitHubPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        position: "relative",
        backgroundColor: "#121212",
      }}
    >
      <div className="film-grain-overlay" aria-hidden="true" />
      <Navbar />
      <GitHubActivityView />
      <Footer />
    </main>
  );
}
