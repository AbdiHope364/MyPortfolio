import { useState, useEffect, useRef } from 'react';
import { 
  FiMenu, FiX, FiHome, FiUser, FiCode, FiMail, FiFolder, 
  FiSun, FiMoon, FiZap, FiBriefcase, FiLayers, FiCheckCircle
} from 'react-icons/fi';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Header = ({ onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuRef = useRef(null);
  
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();

  const navItems = [
    { name: 'Home', icon: <FiHome />, href: '#home' },
    { name: 'About', icon: <FiUser />, href: '#about' },
    { name: 'Services', icon: <FiLayers />, href: '#services' },
    { name: 'Projects', icon: <FiFolder />, href: '#projects' },
    { name: 'Contact', icon: <FiMail />, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'services', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleNavClick = (href, event) => {
    if (event) event.preventDefault();
    setIsOpen(false);
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 70;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <header 
      ref={menuRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'backdrop-blur-xl bg-white/90 dark:bg-gray-950/90 border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm' 
          : 'bg-white/60 dark:bg-gray-950/60 backdrop-blur-md border-b border-transparent'
      }`}
    >
      {/* Top Reading Progress Bar */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a 
          href="#home"
          onClick={(e) => handleNavClick('#home', e)}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                  
            <img src="/Hope.jpg" alt="" />   
                  </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-1">
              Abdi Abiot
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" title="Available for hire" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-gray-400 -mt-0.5">
              Full-Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-gray-900/60 px-3 py-1.5 rounded-full border border-slate-200/60 dark:border-gray-800/60">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive 
                    ? 'text-blue-600 dark:text-white' 
                    : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbarActiveIndicator"
                    className="absolute inset-0 bg-white dark:bg-gray-800 rounded-full shadow-sm -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action Controls: Theme + Hire Me Button + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-700 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700 transition-colors cursor-pointer"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={theme}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? (
                  <FiSun className="text-yellow-400 text-sm" />
                ) : (
                  <FiMoon className="text-slate-700 text-sm" />
                )}
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Resume / CV Modal Trigger & Download */}
          <button
            onClick={() => onOpenResume?.()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-800 dark:text-gray-200 text-xs font-bold border border-slate-200/80 dark:border-gray-700 transition-all cursor-pointer"
            title="View & Download Full CV / Resume"
          >
            <span>CV</span>
          </button>

          {/* Primary CTA: Hire Me */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick('#contact', e)}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <FiZap className="text-xs" />
            <span>Hire Me</span>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <FiX className="text-base" /> : <FiMenu className="text-base" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Anchored to the Far Right) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="md:hidden absolute top-full right-3 w-56 mt-2 rounded-2xl shadow-2xl backdrop-blur-xl bg-white/95 dark:bg-gray-950/95 border border-slate-200 dark:border-gray-800 overflow-hidden origin-top-right z-50 p-2 space-y-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className={`flex items-center justify-end gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-right ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold'
                      : 'text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span>{item.name}</span>
                  <span className="text-sm shrink-0">{item.icon}</span>
                </a>
              );
            })}

            <div className="pt-2 border-t border-slate-200/80 dark:border-gray-800 space-y-1.5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume?.();
                }}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-800 dark:text-white text-xs font-bold border border-slate-200 dark:border-gray-700 cursor-pointer"
              >
                <span>View & Download CV</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleNavClick('#contact', e)}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-sm"
              >
                <FiZap className="text-xs" />
                <span>Hire Me</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
