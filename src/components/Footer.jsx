import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { FiMail, FiCode, FiArrowUp, FiExternalLink, FiSun, FiMoon } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [heartClickCount, setHeartClickCount] = useState(0);
  const { theme, toggleTheme } = useTheme();

  const socialLinks = [
    {
      platform: 'GitHub',
      icon: <FaGithub />,
      href: 'https://github.com/AbdiHope364',
    },
    {
      platform: 'LinkedIn',
      icon: <FaLinkedin />,
      href: 'https://linkedin.com/in/abdihope',
    },
    {
      platform: 'Twitter',
      icon: <FaTwitter />,
      href: 'https://twitter.com/abdihope_dev',
    },
    {
      platform: 'Email',
      icon: <FiMail />,
      href: 'mailto:abdihope24@gmail.com',
    },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleHeartClick = () => {
    setHeartClickCount(prev => prev + 1);
  };

  const handleQuickLinkClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 64;
      window.scrollTo({
        top: element.offsetTop - headerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="border-t border-slate-200 dark:border-gray-800/80 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Brand Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500/30">
                <img 
                  src="/Hope.jpg" 
                  alt="Abdi Abiot" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Abdi Abiot</h3>
                <p className="text-slate-500 dark:text-gray-400 text-xs">4th Year SE @ DDU • Full-Stack Dev</p>
              </div>
            </div>
            
            <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed">
              Building impactful, high-performance digital products with modern web technologies.
            </p>
            
            {/* Theme Toggle in Footer */}
            <button
              onClick={toggleTheme}
              className="mt-2 px-3 py-1.5 bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-700 dark:text-gray-300 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors border border-slate-200/80 dark:border-gray-700"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <FiSun className="text-yellow-500 text-sm" />
              ) : (
                <FiMoon className="text-blue-600 text-sm" />
              )}
              <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">Navigation</h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleQuickLinkClick(link.href)}
                    className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <FiExternalLink className="text-[10px] text-blue-500" />
                    <span>{link.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-1">
              <FiCode className="text-blue-600 dark:text-blue-400" />
              Primary Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['React', 'Node.js', 'TypeScript', 'Tailwind', 'MongoDB', 'Next.js', 'Express'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-slate-100 dark:bg-gray-800/80 rounded text-[11px] font-medium text-slate-700 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">Let's Collaborate</h4>
            <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed">
              Available for full-time roles, contracts, and innovative ideas.
            </p>
            <a
              href="mailto:abdihope24@gmail.com"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity"
            >
              <FiMail />
              <span>abdihope24@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-slate-200 dark:border-gray-800/80 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-gray-700 transition-colors border border-slate-200/60 dark:border-gray-700"
                  aria-label={`Visit ${link.platform}`}
                >
                  {link.icon}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center sm:text-right">
              <div className="text-slate-600 dark:text-gray-400 text-xs flex items-center justify-center sm:justify-end gap-1">
                <span>© {currentYear} Abdi Abiot. Built with passion</span>
                <button
                  onClick={handleHeartClick}
                  className="flex items-center text-slate-400 hover:text-red-500 transition-colors ml-1"
                  aria-label="Made with love"
                >
                  <FaHeart className={`text-xs ${heartClickCount > 0 ? 'text-red-500' : ''}`} />
                </button>
              </div>
              <p className="text-slate-400 dark:text-gray-500 text-[11px] mt-0.5">
                React • Tailwind CSS • Framer Motion
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl flex items-center justify-center z-40 text-sm hover:scale-110 transition-transform"
          aria-label="Back to top"
        >
          <FiArrowUp />
        </button>
      )}
    </footer>
  );
};

export default Footer;