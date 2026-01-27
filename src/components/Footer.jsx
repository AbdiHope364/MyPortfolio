import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaRegHeart, FaCoffee } from 'react-icons/fa';
import { FiMail, FiCoffee, FiCode, FiArrowUp, FiExternalLink, FiSun, FiMoon } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext'; // Add this import

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isHovered, setIsHovered] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [focusedElement, setFocusedElement] = useState(null);
  
  // Use theme from context
  const { theme, toggleTheme } = useTheme(); // Add this

  const socialLinks = [
    {
      platform: 'GitHub',
      icon: <FaGithub />,
      href: 'https://github.com/Abdi-Hope',
      color: 'hover:text-gray-300',
      bgColor: 'hover:bg-gray-900',
      label: 'Check out my GitHub repositories',
      username: '@Abdi-Hope'
    },
    {
      platform: 'LinkedIn',
      icon: <FaLinkedin />,
      href: 'https://linkedin.com/in/abdihope',
      color: 'hover:text-blue-400',
      bgColor: 'hover:bg-blue-900/20',
      label: 'Connect with me on LinkedIn',
      username: '@abdihope'
    },
    {
      platform: 'Twitter',
      icon: <FaTwitter />,
      href: 'https://twitter.com/abdihope_dev',
      color: 'hover:text-sky-400',
      bgColor: 'hover:bg-sky-900/20',
      label: 'Follow me on Twitter',
      username: '@abdihope_dev'
    },
    {
      platform: 'Email',
      icon: <FiMail />,
      href: 'mailto:abdihope24@gmail.com',
      color: 'hover:text-red-400',
      bgColor: 'hover:bg-red-900/20',
      label: 'Send me an email',
      username: 'abdihope24@gmail.com'
    },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  // Handle scroll to show/hide back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleFocus = (e) => {
      const id = e.target.closest('[data-interactive]')?.dataset.id;
      if (id) {
        setFocusedElement(id);
      }
    };

    const handleBlur = () => {
      setTimeout(() => {
        if (!document.activeElement.closest('[data-interactive]')) {
          setFocusedElement(null);
        }
      }, 100);
    };

    document.addEventListener('focusin', handleFocus);
    document.addEventListener('focusout', handleBlur);

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('focusout', handleBlur);
    };
  }, []);

  const handleFocus = (id) => {
    setFocusedElement(id);
  };

  const handleBlur = () => {
    setTimeout(() => {
      if (!document.activeElement?.closest('[data-interactive]')) {
        setFocusedElement(null);
      }
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleHeartClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 3) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3000);
      setClickCount(0);
    }
  };

  const handleQuickLinkClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const createRipple = (e) => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      transform: scale(0);
      animation: ripple 0.6s linear;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
    `;
    
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <footer className="border-t border-white/10 bg-gradient-to-t from-gray-900/50 to-transparent relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3 mb-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center cursor-pointer"
                onClick={() => scrollToTop()}
                tabIndex={0}
                onFocus={() => handleFocus('logo')}
                onBlur={handleBlur}
                data-interactive="true"
                data-id="logo"
                aria-label="Scroll to top"
              >
                <span className="font-bold text-white text-sm">
              <img 
                src="/Hope.jpg" 
                alt="Abdi Hope" 
                className="w-15 h-15 sm:w-12 sm:h-12 rounded-full object-cover"
              />
            </span>
              </motion.div>
              <div>
                <h3 className="text-xl font-bold">Abdi Abiot</h3>
                <p className="text-gray-400 text-sm">Full Stack Developer</p>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting exceptional digital experiences with modern technologies. 
              Passionate about building solutions that make a difference.
            </p>
            
            {/* Theme Toggle - Updated to use context */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, rotate: 15 }}
              whileFocus={{ scale: 1.05, rotate: 15 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme} // Use toggleTheme from context
              onFocus={() => handleFocus('theme-toggle')}
              onBlur={handleBlur}
              className="mt-4 px-4 py-2 bg-gray-800/50 backdrop-blur-sm rounded-lg text-gray-300 hover:text-white transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              tabIndex={0}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              data-interactive="true"
              data-id="theme-toggle"
            >
              {theme === 'dark' ? (
                <FiSun className="text-yellow-500" />
              ) : (
                <FiMoon className="text-gray-700" />
              )}
              <span className="text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </motion.button>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.button
                    type="button"
                    whileHover={{ x: 5 }}
                    whileFocus={{ x: 5 }}
                    onClick={() => handleQuickLinkClick(link.href)}
                    onFocus={() => handleFocus(`link-${link.name}`)}
                    onBlur={handleBlur}
                    className={`text-gray-400 hover:text-white transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded px-2 py-1 -mx-2 ${
                      focusedElement === `link-${link.name}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                    }`}
                    tabIndex={0}
                    data-interactive="true"
                    data-id={`link-${link.name}`}
                  >
                    <FiExternalLink className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </motion.button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <FiCode className="text-blue-400" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'TypeScript', 'MongoDB', 'Tailwind', 'AWS', 'Next.js', 'Express'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-3 py-1 bg-gray-800/50 rounded-full text-sm hover:bg-gray-700/50 transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
            
            {/* Currently Learning */}
            <div className="mt-6">
              <h5 className="text-sm font-medium text-gray-400 mb-2">Currently Learning</h5>
              <div className="flex flex-wrap gap-2">
                {['GraphQL', 'React Native', 'Docker'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-blue-900/20 rounded text-xs border border-blue-500/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-bold mb-4">Let's Connect</h4>
            <p className="text-gray-400 text-sm">
              Have a project in mind? Let's work together to bring your ideas to life.
            </p>
            
            <motion.a
              href="mailto:hello@abdiabiot.dev"
              whileHover={{ scale: 1.05, y: -2 }}
              whileFocus={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={createRipple}
              onFocus={() => handleFocus('contact-email')}
              onBlur={handleBlur}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-medium text-white relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              tabIndex={0}
              data-interactive="true"
              data-id="contact-email"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <FiMail className="relative z-10" />
              <span className="relative z-10">Get in Touch</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-4 md:space-x-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileFocus={{ scale: 1.2, y: -3 }}
                  onMouseEnter={() => setIsHovered(link.platform)}
                  onMouseLeave={() => setIsHovered(null)}
                  onFocus={() => {
                    handleFocus(`social-${link.platform}`);
                    setIsHovered(link.platform);
                  }}
                  onBlur={() => {
                    handleBlur();
                    setIsHovered(null);
                  }}
                  className={`relative p-3 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                    link.color
                  } ${
                    link.bgColor
                  } ${
                    focusedElement === `social-${link.platform}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                  }`}
                  tabIndex={0}
                  data-interactive="true"
                  data-id={`social-${link.platform}`}
                  aria-label={`Visit my ${link.platform} profile`}
                >
                  <span className="text-xl">{link.icon}</span>
                  
                  {/* Tooltip */}
                  <AnimatePresence>
                    {isHovered === link.platform && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[200px] z-50"
                      >
                        <div className="text-sm font-medium text-white mb-1">{link.platform}</div>
                        <div className="text-xs text-gray-400">{link.label}</div>
                        <div className="text-xs text-blue-400 mt-1">{link.username}</div>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-b border-r border-gray-700 rotate-45"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm flex flex-col md:flex-row items-center justify-center md:justify-end space-y-2 md:space-y-0 md:space-x-4"
              >
                <span>© {currentYear} Abdi Abiot. All rights reserved.</span>
                
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileFocus={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleHeartClick}
                  onFocus={() => handleFocus('heart-button')}
                  onBlur={handleBlur}
                  className="flex items-center text-gray-400 hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 rounded-full p-1"
                  tabIndex={0}
                  data-interactive="true"
                  data-id="heart-button"
                  aria-label="Made with love"
                >
                  Made with
                  <motion.span
                    animate={{ 
                      scale: clickCount > 0 ? [1, 1.2, 1] : 1,
                      rotate: clickCount > 0 ? [0, 10, -10, 0] : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="mx-2"
                  >
                    {clickCount >= 3 ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-red-500" />}
                  </motion.span>
                  by Abdi
                </motion.button>
              </motion.p>
              
              <p className="text-gray-500 text-xs mt-2">
                Built with React, Tailwind CSS & Framer Motion
              </p>
            </div>
          </div>
        </div>

        {/* Easter Egg */}
        <AnimatePresence>
          {showEasterEgg && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-6 text-center"
            >
              <div className="inline-block bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <FaCoffee className="text-yellow-500 text-xl" />
                  <div>
                    <p className="text-yellow-300 font-medium">Thanks for the love! ☕</p>
                    <p className="text-yellow-400/70 text-sm">This website was crafted with care and dedication.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileFocus={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              scrollToTop();
              createRipple(event);
            }}
            onFocus={() => handleFocus('back-to-top')}
            onBlur={handleBlur}
            className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-2xl flex items-center justify-center z-40 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            tabIndex={0}
            aria-label="Back to top"
            data-interactive="true"
            data-id="back-to-top"
          >
            <FiArrowUp className="text-lg" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;