import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechStrip from './components/TechStrip';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import './styles/globals.css';
import { useTheme } from './context/ThemeContext';

function App() {
  const { isDarkMode } = useTheme();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-slate-50 text-slate-900'}`}>
      <Header onOpenResume={() => setIsResumeOpen(true)} />
      <main className="overflow-x-hidden">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <TechStrip />
        <Services />
        <Projects />
        <Skills />
        <About onOpenResume={() => setIsResumeOpen(true)} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      {/* Interactive CV / Résumé Modal */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />
    </div>
  );
}

export default App;
