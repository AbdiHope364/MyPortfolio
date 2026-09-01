import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { FiMail, FiSun, FiMoon, FiArrowUp } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const socialLinks = [
    { platform: 'GitHub', icon: <FaGithub />, href: 'https://github.com/AbdiHope364' },
    { platform: 'LinkedIn', icon: <FaLinkedin />, href: 'https://linkedin.com/in/abdihope' },
    { platform: 'Twitter', icon: <FaTwitter />, href: 'https://twitter.com/abdihope_dev' },
    { platform: 'Email', icon: <FiMail />, href: 'mailto:abdihope24@gmail.com' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-gray-800/80 bg-white/80 dark:bg-gray-950/80 py-6 px-4 transition-colors">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-blue-500/40">
            <img src="/Hope.jpg" alt="Abdi Abiot" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-bold text-slate-900 dark:text-white">Abdi Abiot</div>
            <div className="text-slate-500 dark:text-gray-400">© {currentYear} • 4th Year SE @ DDU • Full-Stack Dev</div>
          </div>
        </div>

        {/* Social Links & Theme Button */}
        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center justify-center text-sm transition-colors border border-slate-200/60 dark:border-gray-700"
              aria-label={link.platform}
            >
              {link.icon}
            </a>
          ))}

          <button
            onClick={toggleTheme}
            className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 flex items-center gap-1 font-semibold border border-slate-200/60 dark:border-gray-700 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <FiSun className="text-yellow-500" /> : <FiMoon className="text-blue-600" />}
          </button>
        </div>
      </div>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl flex items-center justify-center z-40 text-sm hover:scale-110 transition-transform cursor-pointer"
          aria-label="Back to top"
        >
          <FiArrowUp />
        </button>
      )}
    </footer>
  );
};

export default Footer;
