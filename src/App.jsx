import React from 'react';
import { RoleProvider }        from './context/RoleContext';
import Navbar                  from './components/Navbar';
import Hero                    from './components/Hero';
import About                   from './components/About';
import EngineeringPhilosophy   from './components/EngineeringPhilosophy';
import Timeline                from './components/Timeline';
import EngineeringStack        from './components/EngineeringStack';
import Projects                from './components/Projects';
import Achievements            from './components/Achievements';
import Certifications          from './components/Certifications';
import ResumeCTA               from './components/ResumeCTA';
import Contact                 from './components/Contact';
import Footer                  from './components/Footer';

function App() {
  return (
    <RoleProvider>
      <div style={{ background: '#F8F5F1', color: '#111111', minHeight: '100vh' }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <EngineeringPhilosophy />
          <Timeline />
          <EngineeringStack />
          <Projects />
          <Achievements />
          <Certifications />
          <ResumeCTA />
          <Contact />
        </main>
        <Footer />
      </div>
    </RoleProvider>
  );
}

export default App;
