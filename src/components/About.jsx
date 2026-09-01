import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiTarget, FiAward, FiHeart, FiCode, FiTrendingUp, FiCheckCircle, FiChevronRight, FiZap, FiStar, FiLayout } from 'react-icons/fi';
import { useState } from 'react';

const About = () => {
  const [activeFact, setActiveFact] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [showStoryDetail, setShowStoryDetail] = useState(false);
  const [isCTAHovered, setIsCTAHovered] = useState(false);

  // Focus facts
  const facts = [
    { 
      icon: <FiLayout />, 
      value: 'UI/UX & Web', 
      label: 'Specialization',
      detail: 'Creating intuitive, beautiful interfaces',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: <FiTarget />, 
      value: 'Performance', 
      label: 'Core Focus',
      detail: 'Optimizing for speed and SEO efficiency',
      gradient: 'from-emerald-500 to-teal-500'
    },
    { 
      icon: <FiAward />, 
      value: '2+ Years', 
      label: 'Experience',
      detail: 'Modern full-stack & frontend development',
      gradient: 'from-purple-500 to-pink-500'
    },
  ];

  // Core skills
  const skills = [
    { 
      name: 'React / Next.js', 
      level: 90,
      tech: ['React', 'Next.js', 'TypeScript', 'Hooks'],
      gradient: 'from-blue-500 to-indigo-500'
    },
    { 
      name: 'Node.js & Backend', 
      level: 82,
      tech: ['Express', 'REST APIs', 'Socket.io', 'Auth'],
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      name: 'Databases (SQL & NoSQL)', 
      level: 85,
      tech: ['MongoDB', 'MySQL', 'Prisma', 'Indexing'],
      gradient: 'from-emerald-500 to-teal-500'
    },
    { 
      name: 'Responsive & UI Frameworks', 
      level: 92,
      tech: ['Tailwind CSS', 'Mobile First', 'Framer Motion'],
      gradient: 'from-amber-500 to-orange-500'
    },
  ];

  const achievements = [
    { icon: '🚀', label: 'Completed Projects', value: '15+' },
    { icon: '🎨', label: 'UI Implementations', value: '30+' },
    { icon: '⚡', label: 'Code Quality Score', value: '98%' },
  ];

  return (
    <section id="about" className="py-12 md:py-20 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Get To Know Me
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Me & My Journey
          </h2>
          
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base mt-2">
            Crafting engaging web applications with dedication to{' '}
            <span className="text-blue-600 dark:text-blue-400 font-medium">performance</span>,{' '}
            <span className="text-purple-600 dark:text-purple-400 font-medium">clean architecture</span>, and{' '}
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">delightful UX</span>.
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8 md:mb-12">
          {achievements.map((item) => (
            <div
              key={item.label}
              className="glass-effect rounded-xl p-3 sm:p-5 text-center"
            >
              <div className="text-xl sm:text-2xl mb-1">{item.icon}</div>
              <div className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mb-0.5">{item.value}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 font-medium">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Personal Story */}
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                <FiUser className="text-blue-600 dark:text-blue-400" />
                My Background
              </h3>
              
              <div className="glass-effect rounded-2xl p-4 sm:p-6">
                <div className="space-y-3">
                  <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    I am a <strong>4th-year Software Engineering student at Dire Dawa University (DDU)</strong> and an enthusiastic <strong>Full-Stack Web Developer</strong> with a strong foundation in modern web technologies, algorithms, and system design.
                  </p>
                  
                  <AnimatePresence>
                    {showStoryDetail && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden space-y-2 pt-1 text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed"
                      >
                        <p>
                          Throughout my academic journey at Dire Dawa University and practical freelance work, I have architected and deployed production web applications like <strong>WorkBridge</strong> (freelance matching with WebSockets), <strong>DDU Focus Community</strong> (campus developer portal), and dynamic ordering systems.
                        </p>
                        <p>
                          I specialize in building modular React/Next.js frontends styled with Tailwind CSS, backed by performant Node.js/Express APIs, MongoDB, and relational SQL databases. I am deeply committed to clean code, responsive UX, and continuous learning.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <button
                    type="button"
                    onClick={() => setShowStoryDetail(!showStoryDetail)}
                    className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm hover:underline pt-1 focus:outline-none"
                  >
                    <span>{showStoryDetail ? 'Show Less' : 'Read Full Bio'}</span>
                    <FiChevronRight className={`transition-transform ${showStoryDetail ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Key Facts */}
            <div>
              <h4 className="font-bold mb-3 flex items-center gap-2 text-sm sm:text-base text-slate-900 dark:text-white">
                <FiStar className="text-yellow-500" />
                What Sets Me Apart
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {facts.map((fact, index) => (
                  <div
                    key={index}
                    onMouseEnter={() => setActiveFact(index)}
                    onMouseLeave={() => setActiveFact(null)}
                    className="glass-effect rounded-xl p-3.5 text-center cursor-default transition-all hover:scale-[1.02]"
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-r ${fact.gradient} text-white flex items-center justify-center mx-auto mb-2 text-base shadow-sm`}>
                      {fact.icon}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">{fact.value}</div>
                    <div className="text-[11px] text-slate-500 dark:text-gray-400">{fact.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Skills & Progress */}
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                <FiZap className="text-yellow-500" />
                Key Proficiencies
              </h3>
              
              <div className="glass-effect rounded-2xl p-4 sm:p-6 space-y-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setActiveSkill(index)}
                    onMouseLeave={() => setActiveSkill(null)}
                    className="group"
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-semibold text-slate-800 dark:text-gray-200 text-xs sm:text-sm">
                        {skill.name}
                      </span>
                      <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="h-2 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${skill.gradient}`}
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {skill.tech.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 bg-slate-100 dark:bg-gray-800/80 rounded text-[10px] sm:text-xs font-medium text-slate-600 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Development Principles */}
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                <FiTarget className="text-emerald-500" />
                Work Philosophy
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { 
                    title: 'Mobile First', 
                    desc: 'Responsive UX starting from small screens'
                  },
                  { 
                    title: 'Clean Code', 
                    desc: 'Modular, maintainable & well-structured'
                  },
                  { 
                    title: 'User Centered', 
                    desc: 'Accessible and fast for all users'
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="glass-effect rounded-xl p-3 text-center sm:text-left"
                  >
                    <div className="flex sm:block items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">
                        {index + 1}
                      </div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{item.title}</h4>
                    </div>
                    <p className="text-slate-500 dark:text-gray-400 text-[11px] leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10 md:mt-12">
          <a
            href="#contact"
            onMouseEnter={() => setIsCTAHovered(true)}
            onMouseLeave={() => setIsCTAHovered(false)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-7 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 hover:scale-105"
          >
            <span>Let's Build Something Amazing</span>
            <FiChevronRight className="transition-transform" />
          </a>
          <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm mt-2 font-medium">
            Available for freelance projects, internships, and full-time roles
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;