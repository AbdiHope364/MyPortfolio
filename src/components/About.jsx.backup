import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiTarget, FiAward, FiHeart, FiCode, FiTrendingUp, FiCheckCircle, FiChevronRight, FiZap, FiStar } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const About = () => {
  const [activeFact, setActiveFact] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [showStoryDetail, setShowStoryDetail] = useState(false);
  const [isCTAHovered, setIsCTAHovered] = useState(false);

  // COMPACT: Removed unnecessary data arrays and kept only essential
  const facts = [
    { 
      icon: <FiUser />, 
      value: 'Full Stack', 
      label: 'Specialization',
      detail: 'Frontend & backend expertise',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: <FiTarget />, 
      value: 'Problem Solver', 
      label: 'Approach',
      detail: 'Solving complex technical challenges',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      icon: <FiAward />, 
      value: '5+ Years', 
      label: 'Experience',
      detail: 'Multiple industry experience',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
  ];

  const skills = [
    { 
      name: 'Frontend', 
      level: 95,
      tech: ['React', 'Vue', 'TypeScript'],
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'Backend', 
      level: 90,
      tech: ['Node.js', 'Python', 'Express'],
      color: 'green',
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      name: 'UI/UX', 
      level: 85,
      tech: ['Figma', 'Prototyping'],
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
  ];

  const achievements = [
    { icon: '🚀', label: 'Projects', value: '50+' },
    { icon: '👥', label: 'Clients', value: '30+' },
    { icon: '🔄', label: 'Reusability', value: '85%' },
  ];

  // COMPACT: Removed typing effect for faster load
  useEffect(() => {
    // Any necessary effects here
  }, []);

  return (
    <section id="about" className="py-8 md:py-12 px-4 relative overflow-hidden">
      {/* COMPACT: Simplified background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-xl" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* COMPACT: Header with less spacing */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold mb-3">
            About Me
          </h2>
          
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Full Stack Developer creating digital experiences that combine{' '}
            <span className="text-blue-400 font-medium">functionality</span> with{' '}
            <span className="text-purple-400 font-medium">aesthetics</span>
          </p>
        </div>

        {/* COMPACT: Achievement Stats - tighter grid */}
        <div className="grid grid-cols-3 gap-2 mb-6 md:mb-8">
          {achievements.map((item, index) => (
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
          {/* Left Column - COMPACT Personal Story */}
          <div className="space-y-6">
            {/* Personal Story */}
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
                <FiUser className="text-blue-400" />
                My Journey
              </h3>
              
              <div className="glass-effect backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                <div className="space-y-3">
                  <p className="text-gray-300 text-sm">
                    Full Stack Developer with 5+ years building modern web applications. 
                    Passionate about solving complex problems through clean code and intuitive design.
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
                          Expertise across entire development stack, taking projects from concept to deployment.
                          Strong in team collaboration and mentoring.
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

            {/* COMPACT: Key Facts - reduced to 3 items */}
            <div>
              <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
                <FiStar className="text-yellow-500" />
                Key Facts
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

          {/* Right Column - COMPACT Skills */}
          <div className="space-y-6">
            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
                <FiZap className="text-yellow-500" />
                Expertise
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
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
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

            {/* COMPACT: Approach */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                <FiTarget className="text-green-500" />
                Approach
              </h3>
              
              <div className="space-y-2">
                {[
                  { title: 'User-Centric', desc: 'Intuitive, accessible interfaces' },
                  { title: 'Clean Code', desc: 'Maintainable, scalable solutions' },
                  { title: 'Continuous Learning', desc: 'Stay updated with latest tech' }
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

        {/* COMPACT: Call to Action */}
        <div className="mt-6 md:mt-8 text-center">
          <div className="glass-effect rounded-xl p-4 backdrop-blur-sm border border-gray-700/30">
            <h3 className="text-lg font-bold mb-2">
              Let's Build Something Amazing
            </h3>
            <p className="text-gray-400 text-sm mb-4 max-w-md mx-auto">
              Have a project? Let's collaborate to bring your ideas to life.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-medium text-sm text-white hover:scale-105 transition-transform focus:outline-none"
            >
              Start a Conversation
              <FiChevronRight />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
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