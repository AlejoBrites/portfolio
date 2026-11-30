import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './sections/About';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Technologies } from './sections/Technologies';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenido-principal"
        className="fixed -top-full left-4 z-[2000] rounded-xl bg-accent px-5 py-3 font-semibold text-text-inverse transition-[top] duration-200 focus:top-4"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="contenido-principal">
        <Hero />
        <About />
        <Technologies />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
