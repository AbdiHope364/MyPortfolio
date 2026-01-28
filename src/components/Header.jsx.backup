import { useState, useEffect, useRef } from 'react';
import { 
  FiMenu, FiX, FiHome, FiUser, FiCode, FiMail, FiFolder, 
  FiSun, FiMoon, FiGithub, FiLinkedin, FiChevronRight
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuRef = useRef(null);
  
  // Use theme from context
  const { theme, toggleTheme } = useTheme(); // Add this

  const navItems = [
    { name: 'Home', icon: <FiHome />, href: '#home' },
    { name: 'About', icon: <FiUser />, href: '#about' },
    { name: 'Skills', icon: <FiCode />, href: '#skills' },
    { name: 'Projects', icon: <FiFolder />, href: '#projects' },
    { name: 'Contact', icon: <FiMail />, href: '#contact' },
  ];

  const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com/Abdi-Hope' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com/in/abdihope' },
  ];

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside mobile menu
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

  // Smooth scroll for navigation
  const handleNavClick = (href, event) => {
    event.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 64,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <header 
      ref={menuRef}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'h-14 shadow-lg backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/20 dark:border-gray-700/20' 
          : 'h-16 backdrop-blur-md bg-white/60 dark:bg-gray-900/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo with animation */}
          <div className="flex items-center gap-3 space-x-2">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-12 h-12 sm:w-9 sm:h-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center gap-3 justify-center cursor-pointer" object-cover border-2 border-gray-200
            >
              <span className="font-bold text-white text-sm">
              <img 
                src="/Hope.jpg" 
                alt="Abdi Hope" 
                className="w-12 h-12 sm:w-9 sm:h-9 rounded-full object-cover" object-cover border-2 border-gray-200
              />
            </span>
            </motion.div>
            <span className="font-bold text-sm sm:text-base bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Abdi Abiot
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-3 space-x-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex items-center gap-3 space-x-2 px-3 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-sm font-medium">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" object-cover border-2 border-gray-200
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3 space-x-4">
            {/* Theme Toggle - Updated to use context */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme} // Use toggleTheme from context
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center gap-3 justify-center bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" object-cover border-2 border-gray-200
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <FiSun className="text-yellow-500 text-sm" />
              ) : (
                <FiMoon className="text-gray-700 text-sm" />
              )}
            </motion.button>

            {/* Social Links - Desktop */}
            <div className="hidden md:flex items-center gap-3 space-x-2">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full flex items-center gap-3 justify-center bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all" object-cover border-2 border-gray-200
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden w-9 h-9 rounded-full flex items-center gap-3 justify-center bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300" object-cover border-2 border-gray-200
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="text-sm" /> : <FiMenu className="text-sm" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 rounded-xl shadow-2xl backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border border-gray-200/20 dark:border-gray-700/20 overflow-hidden"
          >
            <div className="p-3 space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(item.href, e)}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 space-x-3 p-3 rounded-full transition-all ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="mobileActiveIndicator"
                        className="ml-auto w-2 h-2 rounded-full bg-blue-500" object-cover border-2 border-gray-200
                        initial={false}
                      />
                    )}
                  </motion.a>
                );
              })}
              
              {/* Social Links in Mobile Menu */}
              <div className="pt-4 border-t border-gray-200/20 dark:border-gray-700/20">
                <div className="flex justify-center space-x-4">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 rounded-full flex items-center gap-3 justify-center bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300" object-cover border-2 border-gray-200
                    >
                      {link.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;