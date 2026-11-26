import { useRef } from 'react';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/Hero/Hero';
import SpotlightReel from '../components/SpotlightReel/SpotlightReel';
import About from '../components/About/About';
import ArchitecturePipeline from '../components/ArchitecturePipeline/ArchitecturePipeline';
import VelocityMarquee from '../components/VelocityMarquee/VelocityMarquee';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import BlockchainChat from '../components/BlockchainChat/BlockchainChat';
import AIWorkflow from '../components/AIWorkflow/AIWorkflow';
import Experience from '../components/Experience/Experience';
import EngineeringStrengths from '../components/EngineeringStrengths/EngineeringStrengths';
import GitHub from '../components/GitHub/GitHub';
import Contact from '../components/Contact/Contact';

const Home = () => {
  const layoutRef = useRef(null);
  useScrollAnimations(layoutRef);

  return (
    <div ref={layoutRef} className="home-layout">
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>

      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-orb ambient-orb-primary" />
        <div className="ambient-orb ambient-orb-secondary" />
        <div className="ambient-grid" />
      </div>

      <Navbar />

      <main className="home-main">
        <Hero />
        <SpotlightReel />
        <About />
        <ArchitecturePipeline />
        <VelocityMarquee />
        <Skills />
        <Projects />
        <BlockchainChat />
        <AIWorkflow />
        <Experience />
        <EngineeringStrengths />
        <GitHub />
        <Contact />
      </main>
    </div>
  );
};

export default Home;
