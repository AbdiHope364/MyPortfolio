import { useState, useEffect, useRef } from 'react';
import { 
  FiMenu, FiX, FiHome, FiUser, FiCode, FiMail, FiFolder, 
  FiSun, FiMoon, FiGithub, FiLinkedin, FiChevronDown
} from 'react-icons/fi';
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef(null);
  
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();

  const navItems = [
    { name: 'Home', icon: <FiHome />, href: '#home' },
    { name: 'About', icon: <FiUser />, href: '#about' },
    { name: 'Skills', icon: <FiCode />, href: '#skills' },
    { name: 'Experience', icon: <FiCode />, href: '#experience' },
    { name: 'Projects', icon: <FiFolder />, href: '#projects' },
    { name: 'Contact', icon: <FiMail />, href: '#contact' },
  ];

  const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com/AbdiHope364' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com/in/abdihope' },
  ];

  // Spring animation for cursor follower
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 200, damping: 20 });
  const springY = useSpring(cursorY, { stiffness: 200, damping: 20 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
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

  // Cursor animation effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const header = menuRef.current;
      if (header) {
        const rect = header.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cursorX.set(x);
        cursorY.set(y);
      }
    };

    const headerElement = menuRef.current;
    if (headerElement) {
      headerElement.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (headerElement) {
        headerElement.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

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

  const handleLogoClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Add a floating animation for the mobile menu button
  const floatingAnimation = {
    y: [0, -5, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  return (
    <header 
      ref={menuRef}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'h-14 shadow-md backdrop-blur-xl bg-white/90 dark:bg-gray-950/90 border-b border-slate-200/80 dark:border-gray-800/80' 
          : 'h-16 backdrop-blur-md bg-white/75 dark:bg-gray-950/75'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated cursor follower */}
      {isHovered && (
        <motion.div
          className="absolute pointer-events-none w-64 h-64 bg-gradient-radial from-blue-500/10 to-transparent blur-xl"
          style={{
            x: springX,
            y: springY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full relative z-10">
        <div className="flex justify-between items-center h-full">
          {/* Logo with enhanced interaction */}
          <motion.div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={handleLogoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ 
                duration: 0.6,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="relative w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden group"
            >
              {/* Animated gradient border */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              <img 
                src="/Hope.jpg" 
                alt="Abdi Abiot"
                className="relative z-10 w-[90%] h-[90%] object-cover rounded-full"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                }}
              />
              {/* Pulsing ring effect */}
              <motion.div
                className="absolute inset-0 border-2 border-blue-400 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            <motion.span 
              className="font-bold text-sm sm:text-base bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent relative"
              whileHover={{ x: 5 }}
            >
              Abdi Abiot
              {/* Underline animation */}
              <motion.div
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.span>
          </motion.div>

          {/* Desktop Navigation with enhanced animations */}
          <nav className="hidden md:flex items-center space-x-1 relative">
            {/* Background highlight that follows active item */}
            <motion.div
              className="absolute top-0 bottom-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg -z-10"
              layoutId="navBackground"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-all group ${
                    isActive 
                      ? 'text-blue-600 dark:text-blue-400 shadow-sm' 
                      : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100'
                  }`}
                  whileHover={{ 
                    y: -3,
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 400, damping: 20 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => {
                    if (!isActive) {
                      // Add subtle scale effect on hover
                    }
                  }}
                >
                  <motion.span 
                    className="text-sm"
                    animate={isActive ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {item.icon}
                  </motion.span>
                  <motion.span 
                    className="text-sm font-medium"
                    animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {item.name}
                  </motion.span>
                  
                  {/* Ripple effect on click */}
                  {isActive && (
                    <>
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    </>
                  )}
                  
                  {/* Hover effect trail */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg opacity-0 group-hover:opacity-100"
                    initial={false}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              );
            })}
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle with enhanced animation */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                toggleTheme();
                // Add a spring effect on toggle
              }}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors overflow-hidden group"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-blue-500 opacity-0 group-hover:opacity-20"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  {theme === 'dark' ? (
                    <FiSun className="text-yellow-500 text-sm" />
                  ) : (
                    <FiMoon className="text-gray-700 text-sm" />
                  )}
                </motion.div>
              </AnimatePresence>
              
              {/* Pulsing glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-transparent"
                animate={{
                  borderColor: theme === 'dark' ? ['rgba(251, 191, 36, 0)', 'rgba(251, 191, 36, 0.5)', 'rgba(251, 191, 36, 0)'] 
                              : ['rgba(59, 130, 246, 0)', 'rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0)']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.button>

            {/* Social Links - Desktop with enhanced animations */}
            <div className="hidden md:flex items-center gap-2">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    y: -3, 
                    scale: 1.1,
                    transition: { type: "spring", stiffness: 400, damping: 20 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="relative w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 overflow-hidden group"
                >
                  {/* Floating animation */}
                  <motion.div
                    animate={floatingAnimation}
                  >
                    {link.icon}
                  </motion.div>
                  
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-blue-500 rounded-full opacity-0 group-hover:opacity-10"
                    initial={false}
                    transition={{ duration: 0.2 }}
                  />
                  
                  {/* Ring animation on hover */}
                  <motion.div
                    className="absolute inset-0 border-2 border-blue-400 rounded-full opacity-0 group-hover:opacity-50"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button with enhanced animation */}
            <motion.button
              animate={floatingAnimation}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 text-gray-700 dark:text-gray-300 shadow-sm overflow-hidden group"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {/* Animated gradient background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100"
                animate={{
                  x: ['-100%', '200%']
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOpen ? "close" : "menu"}
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 180, scale: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  {isOpen ? <FiX className="text-sm" /> : <FiMenu className="text-sm" />}
                </motion.div>
              </AnimatePresence>
              
              {/* Bounce indicator for open state */}
              {isOpen && (
                <motion.div
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu with enhanced animations */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 25,
                mass: 0.8 
              }}
              className="md:hidden absolute top-full left-3 right-3 sm:left-4 sm:right-4 mt-2 rounded-2xl shadow-2xl backdrop-blur-xl bg-white/95 dark:bg-gray-950/95 border border-slate-200 dark:border-gray-800 overflow-hidden"
              style={{
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)"
              }}
            >
              {/* Decorative elements */}
              <motion.div
                className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -translate-x-1/2 -translate-y-1/2"
                animate={{
                  x: [0, 100, 0],
                  y: [0, 50, 0]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <div className="relative p-3 space-y-1 z-10">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(item.href, e)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 200,
                        damping: 20
                      }}
                      whileHover={{ x: 10 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold shadow-sm'
                          : 'text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {/* Animated icon */}
                      <motion.span 
                        className="text-sm"
                        whileHover={{ rotate: 15, scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {item.icon}
                      </motion.span>
                      
                      <span className="font-medium">{item.name}</span>
                      
                      {/* Animated chevron for active item */}
                      {isActive && (
                        <>
                          <motion.div
                            layoutId="mobileActiveIndicator"
                            className="ml-auto w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                            initial={false}
                            animate={{
                              scale: [1, 1.5, 1]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                          <motion.div
                            className="absolute -right-2 text-blue-500"
                            animate={{
                              x: [0, 5, 0]
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <FiChevronDown className="rotate-90" />
                          </motion.div>
                        </>
                      )}
                      
                      {/* Slide-in underline on hover */}
                      <motion.div
                        className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={false}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                  );
                })}
                
                {/* Social Links in Mobile Menu */}
                <motion.div 
                  className="pt-4 border-t border-gray-200/20 dark:border-gray-700/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex justify-center space-x-4">
                    {socialLinks.map((link, index) => (
                      <motion.a
                        key={index}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ 
                          delay: 0.6 + index * 0.1,
                          type: "spring",
                          stiffness: 200,
                          damping: 15
                        }}
                        whileHover={{ 
                          scale: 1.2,
                          rotate: 15,
                          transition: { type: "spring", stiffness: 400 }
                        }}
                        whileTap={{ scale: 0.9 }}
                        className="relative w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 text-gray-700 dark:text-gray-300 shadow-md group"
                      >
                        {link.icon}
                        
                        {/* Glow effect */}
                        <motion.div
                          className="absolute inset-0 rounded-full bg-blue-500 opacity-0 group-hover:opacity-20"
                          whileHover={{ scale: 1.5 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Scroll Reading Progress Indicator */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
};

export default Header;