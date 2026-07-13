import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Gallery from "./components/Gallery";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import StatsBar from "./components/StatsBar";
import ProofStrip from "./components/ProofStrip";
import HiringTeams from "./components/HiringTeams";

export default function Home() {
  return (
    <div style={{ position: "relative" }}>
      <Nav />
      <StatsBar />
      <main id="main-content">
        <Hero />
        <ProofStrip />
        <Work />
        <About />
        <Experience />
        <Education />
        <HiringTeams />
        <Writing />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}
