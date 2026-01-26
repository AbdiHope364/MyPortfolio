import { motion, AnimatePresence } from 'framer-motion';
import { FiCode, FiDatabase, FiCloud, FiLayers, FiChevronRight, FiStar, FiZap, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import { useState, useEffect } from 'react';

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [focusedElement, setFocusedElement] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  // Handle keyboard navigation
  useEffect(() => {
    const handleFocus = (e) => {
      const id = e.target.closest('[data-interactive]')?.dataset.id;
      if (id) {
        setFocusedElement(id);
        
        // Auto-expand on focus for better accessibility
        if (id.startsWith('category-')) {
          const index = parseInt(id.split('-')[1]);
          setActiveCategory(index);
        } else if (id.startsWith('skill-')) {
          const parts = id.split('-');
          const catIndex = parseInt(parts[1]);
          const skillIndex = parseInt(parts[2]);
          setActiveCategory(catIndex);
          setActiveSkill({ catIndex, skillIndex });
        }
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

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <FiCode />,
      description: 'Building beautiful, responsive user interfaces',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      skills: [
        { 
          name: 'React', 
          level: 95,
          description: 'Building dynamic, component-based UIs',
          projects: '50+ React projects',
          icon: '⚛️',
          proficiency: 'Expert',
          color: 'text-blue-400'
        },
        { 
          name: 'TypeScript', 
          level: 90,
          description: 'Type-safe JavaScript for scalable applications',
          projects: 'TypeScript in all major projects',
          icon: '📘',
          proficiency: 'Advanced',
          color: 'text-blue-500'
        },
        { 
          name: 'Next.js', 
          level: 85,
          description: 'Full-stack React framework with SSR',
          projects: '20+ Next.js applications',
          icon: '⚡',
          proficiency: 'Advanced',
          color: 'text-gray-400'
        },
        { 
          name: 'Tailwind CSS', 
          level: 95,
          description: 'Utility-first CSS framework for rapid UI development',
          projects: 'Used in 90% of projects',
          icon: '🎨',
          proficiency: 'Expert',
          color: 'text-cyan-400'
        },
      ],
      relatedTools: ['Vite', 'Redux', 'React Query', 'Framer Motion']
    },
    {
      title: 'Backend Development',
      icon: <FiDatabase />,
      description: 'Building robust APIs and server-side logic',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      skills: [
        { 
          name: 'Node.js', 
          level: 90,
          description: 'JavaScript runtime for scalable server applications',
          projects: '30+ Node.js backends',
          icon: '🟢',
          proficiency: 'Expert',
          color: 'text-green-500'
        },
        { 
          name: 'Python', 
          level: 85,
          description: 'Versatile language for backend and data processing',
          projects: '15+ Python projects',
          icon: '🐍',
          proficiency: 'Advanced',
          color: 'text-yellow-500'
        },
        { 
          name: 'PostgreSQL', 
          level: 80,
          description: 'Powerful, open-source relational database',
          projects: '20+ database designs',
          icon: '🐘',
          proficiency: 'Intermediate',
          color: 'text-blue-300'
        },
        { 
          name: 'MongoDB', 
          level: 75,
          description: 'NoSQL database for flexible data models',
          projects: '10+ MongoDB implementations',
          icon: '🍃',
          proficiency: 'Intermediate',
          color: 'text-green-400'
        },
      ],
      relatedTools: ['Express', 'FastAPI', 'Prisma', 'Redis']
    },
    {
      title: 'DevOps & Cloud',
      icon: <FiCloud />,
      description: 'Deployment, infrastructure, and cloud services',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      skills: [
        { 
          name: 'AWS', 
          level: 70,
          description: 'Cloud infrastructure and services',
          projects: 'Deployed 15+ projects',
          icon: '☁️',
          proficiency: 'Intermediate',
          color: 'text-orange-500'
        },
        { 
          name: 'Docker', 
          level: 75,
          description: 'Containerization for consistent deployments',
          projects: 'Containerized 20+ applications',
          icon: '🐳',
          proficiency: 'Intermediate',
          color: 'text-blue-400'
        },
        { 
          name: 'Git', 
          level: 95,
          description: 'Version control and collaboration',
          projects: 'Used in 100% of projects',
          icon: '📚',
          proficiency: 'Expert',
          color: 'text-red-500'
        },
        { 
          name: 'CI/CD', 
          level: 70,
          description: 'Automated testing and deployment pipelines',
          projects: 'Set up 10+ pipelines',
          icon: '🔄',
          proficiency: 'Intermediate',
          color: 'text-yellow-400'
        },
      ],
      relatedTools: ['GitHub Actions', 'Nginx', 'Linux', 'PM2']
    },
    {
      title: 'UI/UX Design',
      icon: <FiLayers />,
      description: 'Creating intuitive and beautiful user experiences',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
      skills: [
        { 
          name: 'Figma', 
          level: 85,
          description: 'Collaborative interface design tool',
          projects: '40+ design prototypes',
          icon: '🎨',
          proficiency: 'Advanced',
          color: 'text-purple-400'
        },
        { 
          name: 'Adobe XD', 
          level: 75,
          description: 'UX/UI design and prototyping',
          projects: '25+ XD designs',
          icon: '✏️',
          proficiency: 'Intermediate',
          color: 'text-pink-500'
        },
        { 
          name: 'Prototyping', 
          level: 80,
          description: 'Interactive prototypes for user testing',
          projects: '50+ interactive prototypes',
          icon: '🧪',
          proficiency: 'Intermediate',
          color: 'text-blue-400'
        },
        { 
          name: 'Wireframing', 
          level: 90,
          description: 'Structure and layout planning',
          projects: '100+ wireframes created',
          icon: '📐',
          proficiency: 'Expert',
          color: 'text-gray-400'
        },
      ],
      relatedTools: ['Photoshop', 'Illustrator', 'User Testing', 'Accessibility']
    },
  ];

  const stats = [
    { label: 'Total Skills', value: '20+', icon: '📊' },
    { label: 'Years Experience', value: '5+', icon: '⏳' },
    { label: 'Projects Completed', value: '50+', icon: '🚀' },
    { label: 'Tech Stack Size', value: '15+', icon: '🧩' },
  ];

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

  const toggleCategory = (index) => {
    setExpandedCategory(expandedCategory === index ? null : index);
  };

  return (
    <section id="skills" className="py-8 md:py-16 px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 relative inline-block"
            whileHover={{ scale: 1.02 }}
            tabIndex={0}
            onFocus={() => handleFocus('heading')}
            onBlur={handleBlur}
            style={{ outline: 'none' }}
          >
            My{' '}
            <motion.span 
              className="gradient-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: '200% 100%',
                display: 'inline-block'
              }}
            >
              Skills
            </motion.span>
            <motion.div
              className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-opacity ${
                focusedElement === 'heading' ? 'opacity-100' : 'opacity-80'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8 }}
            />
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg lg:text-xl"
          >
            Technologies and tools I use to{' '}
            <span className="text-blue-400 font-medium">bring ideas to life</span>
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 md:mb-12"
        >
          {stats.map((stat, index) => (
            <motion.button
              key={stat.label}
              type="button"
              data-interactive="true"
              data-id={`stat-${index}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -4,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              whileFocus={{
                scale: 1.05,
                y: -4,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              className={`glass-effect rounded-xl p-4 text-center backdrop-blur-sm border border-gray-700/30 group transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                focusedElement === `stat-${index}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              }`}
              onFocus={() => handleFocus(`stat-${index}`)}
              onBlur={handleBlur}
              tabIndex={0}
            >
              <div className={`text-2xl md:text-3xl mb-2 transition-transform ${
                focusedElement === `stat-${index}` ? 'scale-110' : 'group-hover:scale-110'
              }`}>
                {stat.icon}
              </div>
              <div className="text-xl md:text-2xl font-bold mb-1">
                {stat.value}
              </div>
              <div className={`text-xs md:text-sm transition-colors ${
                focusedElement === `stat-${index}` ? 'text-gray-300' : 'text-gray-400'
              }`}>
                {stat.label}
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileFocus={{ scale: 1.02 }}
              className={`glass-effect rounded-2xl p-4 md:p-6 backdrop-blur-sm border ${category.borderColor} relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                focusedElement === `category-${catIndex}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              }`}
              tabIndex={0}
              data-interactive="true"
              data-id={`category-${catIndex}`}
              onFocus={() => handleFocus(`category-${catIndex}`)}
              onBlur={handleBlur}
              onMouseEnter={() => setActiveCategory(catIndex)}
              onMouseLeave={() => setActiveCategory(null)}
              onClick={() => toggleCategory(catIndex)}
              style={{ outline: 'none' }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color}/5 transition-opacity duration-300 ${
                focusedElement === `category-${catIndex}` || activeCategory === catIndex ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`} />
              
              <div className="relative z-10">
                {/* Category Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileFocus={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-xl mb-3 shadow-lg`}
                    >
                      {category.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold mb-1">{category.title}</h3>
                    <p className="text-sm text-gray-400">{category.description}</p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileFocus={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className={`text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-full p-1 ${
                      expandedCategory === catIndex ? 'rotate-90' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCategory(catIndex);
                    }}
                    onFocus={() => handleFocus(`category-toggle-${catIndex}`)}
                    onBlur={handleBlur}
                    tabIndex={0}
                    aria-label={expandedCategory === catIndex ? "Collapse category" : "Expand category"}
                  >
                    <FiExternalLink />
                  </motion.button>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.button
                      key={skill.name}
                      type="button"
                      data-interactive="true"
                      data-id={`skill-${catIndex}-${skillIndex}`}
                      whileHover={{ scale: 1.01, x: 2 }}
                      whileFocus={{ scale: 1.01, x: 2 }}
                      onMouseEnter={() => setActiveSkill({ catIndex, skillIndex })}
                      onMouseLeave={() => setActiveSkill(null)}
                      onFocus={() => handleFocus(`skill-${catIndex}-${skillIndex}`)}
                      onBlur={handleBlur}
                      className={`w-full text-left p-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                        focusedElement === `skill-${catIndex}-${skillIndex}` ? 'bg-gray-800/50 ring-2 ring-blue-500 ring-opacity-50' : 'hover:bg-gray-800/30'
                      }`}
                      tabIndex={0}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{skill.icon}</span>
                          <span className={`font-medium transition-colors ${
                            focusedElement === `skill-${catIndex}-${skillIndex}` ? 'text-white' : 'text-gray-300'
                          }`}>
                            {skill.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-r ${category.color} ${
                            focusedElement === `skill-${catIndex}-${skillIndex}` ? 'opacity-100' : 'opacity-90'
                          }`}>
                            {skill.level}%
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${category.bgColor} transition-opacity ${
                            focusedElement === `skill-${catIndex}-${skillIndex}` ? 'opacity-100' : 'opacity-80'
                          }`}>
                            {skill.proficiency}
                          </span>
                        </div>
                      </div>
                      
                      {/* Skill Bar */}
                      <div className={`h-1.5 bg-gray-800 rounded-full overflow-hidden transition-all ${
                        focusedElement === `skill-${catIndex}-${skillIndex}` ? 'ring-1 ring-blue-500/30' : ''
                      }`}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 1, 
                            delay: (catIndex + skillIndex) * 0.1 + 0.2,
                            ease: "easeOut"
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.color} relative ${
                            focusedElement === `skill-${catIndex}-${skillIndex}` ? 'opacity-100' : 'opacity-90'
                          }`}
                        >
                          <motion.div
                            animate={{ 
                              x: ['0%', '100%', '0%'],
                              opacity: [0, 1, 0]
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity,
                              ease: "linear"
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          />
                        </motion.div>
                      </div>

                      {/* Skill Detail Popup */}
                      <AnimatePresence>
                        {(activeSkill?.catIndex === catIndex && activeSkill?.skillIndex === skillIndex) || 
                         focusedElement === `skill-${catIndex}-${skillIndex}` && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className={`mt-2 p-3 bg-gray-900/95 backdrop-blur-sm rounded-lg border border-gray-700 shadow-2xl transition-opacity ${
                              focusedElement === `skill-${catIndex}-${skillIndex}` ? 'opacity-100' : 'opacity-90'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">{skill.icon}</span>
                                <div>
                                  <div className="font-bold text-sm">{skill.name}</div>
                                  <div className="text-xs text-gray-400">{skill.proficiency} Level</div>
                                </div>
                              </div>
                              <div className={`text-lg font-bold ${skill.color}`}>
                                {skill.level}%
                              </div>
                            </div>
                            <div className="text-xs text-gray-300 mb-2">
                              {skill.description}
                            </div>
                            <div className="text-xs text-gray-400 flex items-center gap-1">
                              <FiCheckCircle className="text-green-500" />
                              {skill.projects}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  ))}
                </div>

                {/* Expanded Tools Section */}
                <AnimatePresence>
                  {expandedCategory === catIndex && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="pt-4 border-t border-gray-700/30">
                        <div className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                          <FiStar className="text-yellow-500" />
                          Related Tools & Technologies
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {category.relatedTools.map((tool, index) => (
                            <motion.span
                              key={tool}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.05 }}
                              className="px-2 py-1 bg-gray-800/50 rounded text-xs"
                            >
                              {tool}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Progress */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12"
        >
          <div className="glass-effect rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/30">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                  <FiZap className="text-yellow-500" />
                  Currently Learning
                </h3>
                <p className="text-gray-400 mt-1">Skills I'm actively improving</p>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="text-3xl"
              >
                📚
              </motion.div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'GraphQL', progress: 60, color: 'from-pink-500 to-rose-500' },
                { name: 'React Native', progress: 50, color: 'from-blue-500 to-cyan-500' },
                { name: 'AWS Advanced', progress: 40, color: 'from-orange-500 to-yellow-500' },
              ].map((item, index) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-sm text-gray-400">{item.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 text-center"
        >
          <div className="glass-effect rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/30">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Need a specific skill?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              I'm always expanding my skill set. If you need expertise in a particular technology, 
              let's discuss how I can help with your project.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.5)"
              }}
              whileFocus={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.5)"
              }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold text-white relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              tabIndex={0}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10">Discuss Your Project</span>
              <FiChevronRight className="relative z-10" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;