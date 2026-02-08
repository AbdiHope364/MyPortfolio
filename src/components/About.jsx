import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiTarget, FiAward, FiHeart, FiCode, FiTrendingUp, FiCheckCircle, FiChevronRight, FiZap, FiStar, FiLayout } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const About = () => {
  const [activeFact, setActiveFact] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [showStoryDetail, setShowStoryDetail] = useState(false);
  const [isCTAHovered, setIsCTAHovered] = useState(false);

  // Frontend focused facts
  const facts = [
    { 
      icon: <FiLayout />, 
      value: 'UI/UX', 
      label: 'Specialization',
      detail: 'Creating intuitive user interfaces',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: <FiTarget />, 
      value: 'Performance', 
      label: 'Focus',
      detail: 'Optimizing for speed and efficiency',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      icon: <FiAward />, 
      value: '2+ Years', 
      label: 'Frontend Experience',
      detail: 'Modern frontend development',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
  ];

  // Frontend focused skills
  const skills = [
    { 
      name: 'React/Next.js', 
      level: 85,
      tech: ['React', 'Next.js', 'TypeScript'],
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'UI Frameworks', 
      level: 80,
      tech: ['Tailwind', ],
      color: 'green',
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      name: 'Responsive Design', 
      level: 90,
      tech: ['Mobile First', 'Cross-browser'],
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
  ];

  const achievements = [
    { icon: '🚀', label: 'Frontend Projects', value: '10+' },
    { icon: '🎨', label: 'UI Designs', value: '50+' },
    { icon: '⚡', label: 'Performance', value: '95+' },
  ];

  return (
    <section id="about" className="py-8 md:py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-xl" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold mb-3">
            Frontend Developer
          </h2>
          
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Crafting engaging user interfaces with focus on{' '}
            <span className="text-blue-400 font-medium">performance</span>,{' '}
            <span className="text-purple-400 font-medium">accessibility</span>, and{' '}
            <span className="text-green-400 font-medium">user experience</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-6 md:mb-8">
          {achievements.map((item) => (
            <div
              key={item.label}
              className="glass-effect rounded-lg p-3 text-center backdrop-blur-sm border border-gray-700/30"
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <div className="text-lg font-bold mb-0.5">{item.value}</div>
              <div className="text-xs text-gray-400">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Personal Story */}
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
                <FiUser className="text-blue-400" />
                My Frontend Journey
              </h3>
              
              <div className="glass-effect backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                <div className="space-y-3">
                  <p className="text-gray-300 text-sm">
                    Frontend Developer with 2+ years specializing in modern web technologies. 
                    Passionate about creating pixel-perfect, responsive interfaces that provide exceptional user experiences.
                  </p>
                  
                  <AnimatePresence>
                    {showStoryDetail && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-gray-300 text-sm mb-2">
                          I focus on writing clean, maintainable code while staying updated with the latest frontend technologies. 
                          My approach combines design thinking with technical excellence to build products that users love.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <button
                    type="button"
                    onClick={() => setShowStoryDetail(!showStoryDetail)}
                    className="flex items-center gap-1 text-blue-400 font-medium text-sm focus:outline-none"
                  >
                    {showStoryDetail ? 'Show Less' : 'Read More'}
                    <FiChevronRight className={`transition-transform ${showStoryDetail ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Key Facts */}
            <div>
              <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
                <FiStar className="text-yellow-500" />
                Frontend Focus
              </h4>
              
              <div className="grid grid-cols-3 gap-2">
                {facts.map((fact, index) => (
                  <button
                    key={index}
                    type="button"
                    onMouseEnter={() => setActiveFact(index)}
                    onMouseLeave={() => setActiveFact(null)}
                    className="glass-effect rounded-lg p-3 text-center backdrop-blur-sm border border-gray-700/30 relative transition-all hover:scale-105 focus:outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-2">
                      {fact.icon}
                    </div>
                    <div className="text-base font-bold mb-0.5">{fact.value}</div>
                    <div className="text-xs text-gray-400">{fact.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
                <FiZap className="text-yellow-500" />
                Frontend Skills
              </h3>
              
              <div className="glass-effect backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                <div className="space-y-3">
                  {skills.map((skill, index) => (
                    <div
                      key={skill.name}
                      onMouseEnter={() => setActiveSkill(index)}
                      onMouseLeave={() => setActiveSkill(null)}
                      className="group cursor-help"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-gray-300 text-sm">
                          {skill.name}
                        </span>
                        <span className="font-bold text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full rounded-full bg-gradient-to-r ${skill.gradient}`}
                        />
                      </div>

                      <AnimatePresence>
                        {activeSkill === index && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="mt-2"
                          >
                            <div className="flex flex-wrap gap-1">
                              {skill.tech.map((tech, i) => (
                                <span 
                                  key={i} 
                                  className="px-2 py-0.5 bg-gray-700/50 rounded text-xs"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Frontend Principles */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                <FiTarget className="text-green-500" />
                Development Principles
              </h3>
              
              <div className="space-y-2">
                {[
                  { 
                    title: 'Mobile First', 
                    desc: 'Responsive design starting from mobile'
                  },
                  { 
                    title: 'Performance', 
                    desc: 'Fast loading and smooth interactions'
                  },
                  { 
                    title: 'Accessibility', 
                    desc: 'Inclusive design for all users'
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="glass-effect rounded-lg p-3 backdrop-blur-sm border border-gray-700/30"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded bg-gradient-to-r from-blue-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm mb-0.5">{item.title}</h4>
                        <p className="text-gray-400 text-xs">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-8">
          <a
            href="#contact"
            onMouseEnter={() => setIsCTAHovered(true)}
            onMouseLeave={() => setIsCTAHovered(false)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span>Let's Build Something Amazing</span>
            <FiChevronRight className="transition-transform" />
          </a>
          <p className="text-gray-400 text-sm mt-2">
            Need a frontend developer for your project?
          </p>
        </div>
      </div>

      <style>{`
        .glass-effect {
          background: rgba(30, 41, 59, 0.3);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
      `}</style>
    </section>
  );
};

export default About;