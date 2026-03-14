import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import KineticMarquee from './components/KineticMarquee';

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-neon-green/30 selection:text-white cursor-none">
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <KineticMarquee />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
