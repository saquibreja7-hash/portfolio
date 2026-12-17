import Nav from "./components/Nav";
import BentoHero from "./components/BentoHero";
import Timeline from "./components/Timeline";
import WhatIDo from "./components/WhatIDo";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Gallery from "./components/Gallery";
import Writing from "./components/Writing";
import Organisations from "./components/Organisations";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div style={{ position: "relative" }}>
      <Nav />
      <main id="main-content">
        <BentoHero />
        <Timeline />
        <WhatIDo />
        <Experience />
        <Education />
        <Gallery />
        <Writing />
        <Organisations />
        <Contact />
      </main>
    </div>
  );
}
