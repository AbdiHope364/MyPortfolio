import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiGithub, FiLinkedin, FiMail, FiCopy, FiCheck,
  FiArrowDown, FiZap, FiExternalLink, FiCode, FiLayers
} from 'react-icons/fi';

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const roles = [
    'Full-Stack Web Developer',
    'React & Next.js Specialist',
    'Node.js & Backend Architect',
    '4th Year Software Engineer @ DDU',
    'Scalable Solutions Builder'
  ];

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }, 90);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }, 45);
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

  const techBadges = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'
  ];

  const floatingBadges = [
    { name: 'React & Next.js', color: 'from-blue-600 to-indigo-600', pos: 'top-2 -left-4 sm:-left-6' },
    { name: 'Node.js & APIs', color: 'from-emerald-500 to-green-600', pos: 'top-10 -right-4 sm:-right-6' },
    { name: 'PostgreSQL & MongoDB', color: 'from-purple-600 to-pink-600', pos: 'bottom-8 -left-4 sm:-left-6' },
    { name: 'TypeScript & Tailwind', color: 'from-cyan-500 to-blue-600', pos: 'bottom-2 -right-4 sm:-right-6' },
  ];

  return (
    <section id="home" className="min-h-[90vh] flex items-center justify-center pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-14">
          {/* Left Column: Freelance Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left space-y-5 mt-2 lg:mt-0"
          >
            {/* Live Availability Status */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for freelance projects & contracts</span>
            </div>

            {/* Headline & Typewriter */}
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

            {/* Core Value Proposition */}
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              I build <strong>modern, scalable web applications</strong> and digital solutions for businesses and startups — from high-converting frontends to robust full-stack architectures.
            </p>

            {/* Key Tech Chips Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 pt-1 font-mono text-xs">
              {techBadges.map((t) => (
                <span 
                  key={t}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-gray-800/80 text-slate-700 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700/60"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <FiZap className="text-base" />
                <span>Hire Me / Let's Talk</span>
              </a>

              <a
                href="#projects"
                className="px-5 py-3 rounded-xl bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 text-slate-800 dark:text-white font-semibold text-sm border border-slate-200 dark:border-gray-700 shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>View Projects</span>
                <FiArrowDown />
              </a>

              <button
                onClick={copyEmail}
                className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-gray-800/80 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-700 dark:text-gray-300 font-semibold text-xs border border-slate-200/80 dark:border-gray-700 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <FiCheck className="text-emerald-500 text-sm" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="text-xs" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Channels */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">Connect:</span>
              <a
                href="https://github.com/AbdiHope364"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center justify-center text-sm border border-slate-200 dark:border-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href="https://linkedin.com/in/abdihope"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center justify-center text-sm border border-slate-200 dark:border-gray-700 transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
              <a
                href="mailto:abdihope24@gmail.com"
                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center justify-center text-sm border border-slate-200 dark:border-gray-700 transition-colors"
                aria-label="Email"
              >
                <FiMail />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Image Treatment with Glow Ring & Orbit Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex-1 flex justify-center lg:justify-end relative mt-6 sm:mt-8 lg:mt-0"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Outer Glowing Gradient Pulse */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 blur-2xl opacity-40 animate-pulse -z-10" />

              {/* Avatar Frame with Gradient Ring */}
              <div className="w-full h-full rounded-full p-1.5 bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 shadow-2xl overflow-hidden aspect-square">
                <img
                  src="/Hope.jpg"
                  alt="Abdi Abiot"
                  className="w-full h-full object-cover object-center rounded-full scale-105 hover:scale-110 transition-transform duration-500"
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
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3 + idx,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut'
                  }}
                  className={`absolute ${badge.pos} px-3 py-1.5 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg border border-slate-200 dark:border-gray-700 text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5 z-20`}
                >
                  <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${badge.color}`} />
                  <span>{badge.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
