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
import './styles/globals.css';
import { useTheme } from './context/ThemeContext';

function App() {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-slate-50 text-slate-900'}`}>
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <TechStrip />
        <Services />
        <Projects />
        <Skills />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
