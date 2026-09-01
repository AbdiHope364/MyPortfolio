import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiGithub, FiLinkedin, FiMail, FiPhone, FiCopy, FiCheck,
  FiArrowDown, FiCode, FiExternalLink, FiStar
} from 'react-icons/fi';

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [timeString, setTimeString] = useState('');

  const roles = [
    '4th Year Software Engineering Student',
    'Full-Stack Web Developer',
    'React & Next.js Specialist',
    'Node.js & Backend Architect',
    'Creative Problem Solver'
  ];

  // Local time in Ethiopia (GMT+3)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString('en-US', {
        timeZone: 'Africa/Addis_Ababa',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }, 100);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }, 50);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('abdihope24@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const stats = [
    { label: 'Academic Standing', value: '4th Year', icon: '🎓' },
    { label: 'Completed Projects', value: '5+', icon: '🚀' },
    { label: 'Technologies', value: '12+', icon: '⚡' },
    { label: 'Client / Code Rating', value: '100%', icon: '⭐' },
  ];

  const floatingBadges = [
    { name: 'DDU SE 4th Year', color: 'from-blue-600 to-indigo-600', pos: 'top-2 -left-4 sm:-left-6' },
    { name: 'Full-Stack Dev', color: 'from-emerald-500 to-green-600', pos: 'top-10 -right-4 sm:-right-6' },
    { name: 'React & Node', color: 'from-cyan-500 to-blue-600', pos: 'bottom-8 -left-4 sm:-left-6' },
    { name: 'MongoDB & SQL', color: 'from-sky-500 to-indigo-600', pos: 'bottom-2 -right-4 sm:-right-6' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Background Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">
          {/* Left Column: Bio & Interactive Controls */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left space-y-5"
          >
            {/* Live Status & University Pill */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                4th Year Software Engineering Student @ DDU
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-gray-800/80 border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-gray-300 text-xs font-medium">
                <span>📍 Dire Dawa (EAT)</span>
                {timeString && <span className="font-semibold text-slate-800 dark:text-white">• {timeString}</span>}
              </span>
            </div>

            {/* Name & Dynamic Typewriter Headline */}
            <div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Hi, I'm <span className="gradient-text">Abdi Abiot</span>
              </h1>
              <div className="h-10 sm:h-12 mt-2 flex items-center justify-center lg:justify-start">
                <span className="text-lg sm:text-2xl lg:text-3xl font-bold text-slate-700 dark:text-slate-200">
                  I'm a{' '}
                  <span className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-500 pb-0.5">
                    {displayText}
                  </span>
                  <span className="inline-block w-0.5 h-6 bg-blue-600 ml-1 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Engaging Subtitle */}
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              4th-year Software Engineering student at <strong>Dire Dawa University</strong> and a passionate <strong>Full-Stack Developer</strong> building modern, high-performance web applications with React, Next.js, Node.js, Express, and MongoDB.
            </p>

            {/* Interactive CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <span>Explore Featured Work</span>
                <FiArrowDown />
              </a>

              <a
                href="#contact"
                className="px-5 py-3 rounded-xl bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 text-slate-800 dark:text-white font-semibold text-sm border border-slate-200 dark:border-gray-700 shadow-sm transition-all hover:scale-105 active:scale-95"
              >
                Let's Talk
              </a>

              <button
                onClick={copyEmail}
                className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-gray-800/80 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-700 dark:text-gray-300 font-semibold text-xs border border-slate-200/80 dark:border-gray-700 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <FiCheck className="text-emerald-500 text-sm" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="text-xs" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Channels Strip */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-3">
              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">Follow & Connect:</span>
              <a
                href="https://github.com/AbdiHope364"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 flex items-center justify-center text-base border border-slate-200 dark:border-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href="https://linkedin.com/in/abdihope"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 flex items-center justify-center text-base border border-slate-200 dark:border-gray-700 transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
              <a
                href="mailto:abdihope24@gmail.com"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 flex items-center justify-center text-base border border-slate-200 dark:border-gray-700 transition-colors"
                aria-label="Email"
              >
                <FiMail />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Hero Profile Picture & Floating Dynamic Tech Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Interactive Outer Glow Ring */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-purple-600 to-indigo-600 p-1 shadow-2xl animate-spin-slow">
                <div className="w-full h-full rounded-full bg-slate-50 dark:bg-slate-900" />
              </div>

              {/* Profile Image */}
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-inner">
                <img
                  src="/Hope.jpg"
                  alt="Abdi Abiot"
                  className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                  }}
                />
              </div>

              {/* Floating Badges */}
              {floatingBadges.map((badge, idx) => (
                <motion.div
                  key={badge.name}
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    duration: 3 + idx,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut'
                  }}
                  className={`absolute ${badge.pos} px-3 py-1.5 rounded-xl bg-white/95 dark:bg-slate-850/95 backdrop-blur-md shadow-xl border border-slate-200 dark:border-gray-700 text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5 z-20`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${badge.color}`} />
                  <span>{badge.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hero Bottom Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-effect rounded-2xl p-4 sm:p-5 text-center transition-all hover:border-blue-400/40 dark:hover:border-blue-500/30"
            >
              <div className="text-xl sm:text-2xl mb-1">{stat.icon}</div>
              <div className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-gray-400 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
