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
      href: 'https://github.com/Abdi-Hope',
      color: 'text-gray-400 hover:text-white',
    },
    {
      platform: 'LinkedIn',
      icon: <FaLinkedin />,
      href: 'https://linkedin.com/in/abdihope',
      color: 'text-gray-400 hover:text-blue-400',
    },
    {
      platform: 'Twitter',
      icon: <FaTwitter />,
      href: 'https://twitter.com/abdihope_dev',
      color: 'text-gray-400 hover:text-sky-400',
    },
    {
      platform: 'Email',
      icon: <FiMail />,
      href: 'mailto:abdihope24@gmail.com',
      color: 'text-gray-400 hover:text-red-400',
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
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-gray-800/50 bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* COMPACT: Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          {/* Brand Section - COMPACT */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img 
                  src="/Hope.jpg" 
                  alt="Abdi Abiot" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm">Abdi Abiot</h3>
                <p className="text-gray-400 text-xs">Full Stack Developer</p>
              </div>
            </div>
            
            <p className="text-gray-400 text-xs">
              Building digital solutions with modern technologies.
            </p>
            
            {/* Theme Toggle - COMPACT */}
            <button
              onClick={toggleTheme}
              className="mt-2 px-3 py-1.5 bg-gray-800 rounded text-xs flex items-center gap-2"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <FiSun className="text-yellow-500" />
              ) : (
                <FiMoon />
              )}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>

          {/* Quick Links - COMPACT */}
          <div className="space-y-2">
            <h4 className="font-bold text-sm mb-2">Quick Links</h4>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleQuickLinkClick(link.href)}
                    className="text-gray-400 hover:text-white text-xs flex items-center gap-1"
                  >
                    <FiExternalLink className="text-xs" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack - COMPACT */}
          <div className="space-y-2">
            <h4 className="font-bold text-sm mb-2 flex items-center gap-1">
              <FiCode className="text-blue-400" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1">
              {['React', 'Node.js', 'TypeScript', 'Tailwind'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-gray-800/50 rounded text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Connect - COMPACT */}
          <div className="space-y-2">
            <h4 className="font-bold text-sm mb-2">Connect</h4>
            <p className="text-gray-400 text-xs">
              Let's work together on your next project.
            </p>
            <a
              href="mailto:abdihope24@gmail.com"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded text-xs font-medium"
            >
              <FiMail />
              Get in Touch
            </a>
          </div>
        </div>

        {/* Social Links & Copyright - COMPACT */}
        <div className="border-t border-gray-800/50 pt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full bg-gray-800 ${link.color}`}
                  aria-label={`Visit ${link.platform}`}
                >
                  {link.icon}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <div className="text-gray-400 text-xs flex items-center justify-center md:justify-end gap-2">
                <span>© {currentYear} Abdi Abiot</span>
                <button
                  onClick={handleHeartClick}
                  className="flex items-center text-gray-400 hover:text-red-500"
                  aria-label="Made with love"
                >
                  <FaHeart className={`text-xs mx-1 ${heartClickCount > 0 ? 'text-red-500' : ''}`} />
                </button>
              </div>
              <p className="text-gray-500 text-[10px] mt-1">
                Built with React & Tailwind
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button - COMPACT */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg flex items-center justify-center z-40 text-xs"
          aria-label="Back to top"
        >
          <FiArrowUp />
        </button>
      )}
    </footer>
  );
};

export default Footer;