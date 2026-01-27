import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiTarget, FiAward, FiHeart, FiCode, FiTrendingUp, FiCheckCircle, FiExternalLink, FiChevronRight, FiZap, FiStar, FiGlobe, FiBookOpen, FiBriefcase } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const About = () => {
  const [activeFact, setActiveFact] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [showStoryDetail, setShowStoryDetail] = useState(false);
  const [activeApproach, setActiveApproach] = useState(null);
  const [isCTAHovered, setIsCTAHovered] = useState(false);
  const [focusedElement, setFocusedElement] = useState(null);
  const [typingEffect, setTypingEffect] = useState('');
  const [activeExperience, setActiveExperience] = useState(null);
  const aboutRef = useRef(null);

  const facts = [
    { 
      icon: <FiUser />, 
      value: 'Full Stack', 
      label: 'Specialization',
      detail: 'Proficient in both frontend and backend technologies',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: <FiTarget />, 
      value: 'Problem Solver', 
      label: 'Approach',
      detail: 'Analyzing and solving complex technical challenges',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      icon: <FiAward />, 
      value: '5+ Years', 
      label: 'Experience',
      detail: 'Professional development experience across multiple industries',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      icon: <FiHeart />, 
      value: 'Passionate', 
      label: 'Mindset',
      detail: 'Genuine enthusiasm for creating impactful digital solutions',
      color: 'red',
      gradient: 'from-red-500 to-orange-500'
    },
  ];

  const skills = [
    { 
      name: 'Frontend Development', 
      level: 95,
      tech: ['React', 'Vue', 'TypeScript', 'Tailwind'],
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'Backend Development', 
      level: 90,
      tech: ['Node.js', 'Python', 'Express', 'MongoDB'],
      color: 'green',
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      name: 'UI/UX Design', 
      level: 85,
      tech: ['Figma', 'Adobe XD', 'Prototyping', 'Wireframing'],
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      name: 'Database Management', 
      level: 80,
      tech: ['MySQL', 'PostgreSQL', 'Redis', 'Firebase'],
      color: 'orange',
      gradient: 'from-orange-500 to-red-500'
    },
  ];

  const approaches = [
    {
      number: '01',
      title: 'User-Centric Design',
      description: 'I always start with the user in mind, creating intuitive and accessible interfaces.',
      color: 'green',
      icon: <FiUser />,
      details: ['User research', 'Wireframing', 'Prototyping', 'Usability testing']
    },
    {
      number: '02',
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code with best practices and modern patterns.',
      color: 'blue',
      icon: <FiCode />,
      details: ['DRY principles', 'Code reviews', 'Testing', 'Documentation']
    },
    {
      number: '03',
      title: 'Continuous Learning',
      description: 'Staying updated with latest technologies and constantly improving my skills.',
      color: 'purple',
      icon: <FiTrendingUp />,
      details: ['Online courses', 'Tech conferences', 'Open source', 'Experimentation']
    }
  ];

  const experiences = [
    {
      year: '2021 - Present',
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading development of enterprise web applications',
      tech: ['React', 'Node.js', 'AWS', 'Docker'],
      color: 'blue'
    },
    {
      year: '2019 - 2021',
      role: 'Frontend Developer',
      company: 'Digital Solutions Ltd.',
      description: 'Built responsive web applications for various clients',
      tech: ['Vue.js', 'TypeScript', 'Sass', 'Webpack'],
      color: 'green'
    },
    {
      year: '2018 - 2019',
      role: 'Web Developer',
      company: 'Creative Agency',
      description: 'Developed custom websites and e-commerce solutions',
      tech: ['JavaScript', 'PHP', 'WordPress', 'MySQL'],
      color: 'purple'
    },
  ];

  const achievements = [
    { icon: '🚀', label: 'Projects Delivered', value: '50+' },
    { icon: '👥', label: 'Happy Clients', value: '30+' },
    { icon: '⏱️', label: 'Avg Delivery Time', value: '2-4 weeks' },
    { icon: '🔄', label: 'Code Reusability', value: '85%' },
  ];

  // Typing effect for heading
  useEffect(() => {
    const text = "About Me";
    let index = 0;
    
    const interval = setInterval(() => {
      setTypingEffect(text.substring(0, index));
      index++;
      if (index > text.length) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Handle focus management
  useEffect(() => {
    const handleFocus = (e) => {
      const id = e.target.closest('[data-interactive]')?.dataset.id;
      if (id) {
        setFocusedElement(id);
        
        // Auto-show details for focused elements
        if (id.startsWith('fact-')) {
          const index = parseInt(id.split('-')[1]);
          setActiveFact(index);
        } else if (id.startsWith('skill-')) {
          const index = parseInt(id.split('-')[1]);
          setActiveSkill(index);
        } else if (id.startsWith('approach-')) {
          const index = parseInt(id.split('-')[1]);
          setActiveApproach(index);
        } else if (id.startsWith('exp-')) {
          const index = parseInt(id.split('-')[1]);
          setActiveExperience(index);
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

  // Ripple effect function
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
    <section id="about" ref={aboutRef} className="py-12 md:py-16 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            {typingEffect}
            <span className="animate-pulse">|</span>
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
            Crafting digital experiences that combine{' '}
            <span className="text-blue-400 font-medium">functionality</span> with{' '}
            <span className="text-purple-400 font-medium">aesthetics</span>
          </motion.p>
        </motion.div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 md:mb-12"
        >
          {achievements.map((item, index) => (
            <motion.button
              key={item.label}
              type="button"
              data-interactive="true"
              data-id={`achievement-${index}`}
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
                focusedElement === `achievement-${index}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              }`}
              onClick={() => {
                setActiveFact(`achievement-${index}`);
                setTimeout(() => setActiveFact(null), 1500);
              }}
              onFocus={() => handleFocus(`achievement-${index}`)}
              onBlur={handleBlur}
              tabIndex={0}
            >
              <div className={`text-2xl md:text-3xl mb-2 transition-transform ${
                focusedElement === `achievement-${index}` ? 'scale-110' : 'group-hover:scale-110'
              }`}>
                {item.icon}
              </div>
              <div className="text-xl md:text-2xl font-bold mb-1">
                {item.value}
              </div>
              <div className={`text-xs md:text-sm transition-colors ${
                focusedElement === `achievement-${index}` ? 'text-gray-300' : 'text-gray-400'
              }`}>
                {item.label}
              </div>
            </motion.button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column - Personal Story & Experience */}
          <div className="space-y-8">
            {/* Personal Story */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
                  <FiUser className="text-blue-400" />
                  My Journey
                </h3>
                
                <div className="glass-effect backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-gray-700/30">
                  <div className="space-y-4">
                    <p className="text-gray-300">
                      I'm a passionate Full Stack Developer with a strong background in building modern web applications. 
                      My journey in tech started 5 years ago, and since then I've been obsessed with creating digital 
                      solutions that make a difference.
                    </p>
                    
                    <p className="text-gray-300">
                      What drives me is the opportunity to solve complex problems through code. I believe in writing 
                      clean, maintainable code and creating interfaces that are not just functional, but delightful to use.
                    </p>
                    
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: showStoryDetail ? 1 : 0, height: showStoryDetail ? 'auto' : 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-300 mb-3">
                        My expertise spans across the entire development stack, allowing me to take projects 
                        from concept to deployment. I thrive in collaborative environments and enjoy mentoring 
                        junior developers.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <FiCheckCircle className="text-green-500" />
                          <span className="text-gray-300">Full-stack development</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <FiCheckCircle className="text-green-500" />
                          <span className="text-gray-300">Team leadership & mentorship</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <FiCheckCircle className="text-green-500" />
                          <span className="text-gray-300">Project architecture & planning</span>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileFocus={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowStoryDetail(!showStoryDetail)}
                      onFocus={() => handleFocus('story-toggle')}
                      onBlur={handleBlur}
                      className="flex items-center gap-2 text-blue-400 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg px-3 py-2 -mx-3"
                      tabIndex={0}
                    >
                      {showStoryDetail ? 'Show Less' : 'Read More'}
                      <FiChevronRight className={`transition-transform ${showStoryDetail ? 'rotate-90' : ''}`} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Key Facts */}
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-3">
                <FiStar className="text-yellow-500" />
                Key Facts
              </h4>
              
              <div className="grid grid-cols-2 gap-3">
                {facts.map((fact, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    data-interactive="true"
                    data-id={`fact-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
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
                    onMouseEnter={() => setActiveFact(index)}
                    onMouseLeave={() => setActiveFact(null)}
                    onFocus={() => handleFocus(`fact-${index}`)}
                    onBlur={handleBlur}
                    className={`glass-effect rounded-xl p-3 md:p-4 text-center backdrop-blur-sm border border-gray-700/30 relative transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                      focusedElement === `fact-${index}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                    }`}
                    tabIndex={0}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${fact.gradient}/10 rounded-xl transition-opacity duration-300 ${
                      focusedElement === `fact-${index}` || activeFact === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`} />
                    
                    <div className="relative z-10">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        whileFocus={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`w-12 h-12 rounded-full bg-gradient-to-r ${fact.gradient}/20 flex items-center justify-center mx-auto mb-3 transition-all ${
                          focusedElement === `fact-${index}` || activeFact === index ? 'shadow-lg' : 'group-hover:shadow-lg'
                        }`}
                      >
                        <div className="text-xl text-white">
                          {fact.icon}
                        </div>
                      </motion.div>
                      <div className={`text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r ${fact.gradient} bg-clip-text text-transparent transition-colors`}>
                        {fact.value}
                      </div>
                      <div className={`text-sm transition-colors ${
                        focusedElement === `fact-${index}` || activeFact === index ? 'text-gray-300' : 'text-gray-400'
                      }`}>
                        {fact.label}
                      </div>
                    </div>

                    {/* Fact Detail Popup */}
                    <AnimatePresence>
                      {(activeFact === index || focusedElement === `fact-${index}`) && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[200px] z-50 transition-opacity ${
                            focusedElement === `fact-${index}` ? 'opacity-100' : 'opacity-90'
                          }`}
                        >
                          <div className="text-sm font-medium text-white mb-1">{fact.label}</div>
                          <div className="text-xs text-gray-400">{fact.detail}</div>
                          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-b border-r border-gray-700 rotate-45"></div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Approach */}
          <div className="space-y-8">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
                  <FiZap className="text-yellow-500" />
                  My Expertise
                </h3>
                
                <div className="glass-effect backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-gray-700/30">
                  <div className="space-y-4">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        onMouseEnter={() => setActiveSkill(index)}
                        onMouseLeave={() => setActiveSkill(null)}
                        onFocus={() => handleFocus(`skill-${index}`)}
                        onBlur={handleBlur}
                        className={`group cursor-help focus:outline-none rounded-lg p-2 -m-2 transition-all ${
                          focusedElement === `skill-${index}` ? 'bg-gray-800/30 ring-2 ring-blue-500 ring-opacity-50' : ''
                        }`}
                        tabIndex={0}
                        data-interactive="true"
                        data-id={`skill-${index}`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className={`font-medium transition-colors ${
                            focusedElement === `skill-${index}` ? 'text-white' : 'text-gray-300'
                          }`}>
                            {skill.name}
                          </span>
                          <motion.span 
                            className={`font-bold bg-gradient-to-r ${skill.gradient} bg-clip-text text-transparent transition-all ${
                              focusedElement === `skill-${index}` ? 'scale-110' : ''
                            }`}
                            initial={{ scale: 0.8 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        
                        <div className={`h-2 bg-gray-800 rounded-full overflow-hidden relative transition-all ${
                          focusedElement === `skill-${index}` ? 'ring-1 ring-blue-500/50' : ''
                        }`}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ 
                              duration: 1, 
                              delay: index * 0.1 + 0.2,
                              ease: "easeOut"
                            }}
                            className={`h-full rounded-full bg-gradient-to-r ${skill.gradient} relative ${
                              focusedElement === `skill-${index}` || activeSkill === index ? 'opacity-100' : 'opacity-90'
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

                        {/* Skill Tech Popup */}
                        <AnimatePresence>
                          {(activeSkill === index || focusedElement === `skill-${index}`) && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              className={`mt-2 p-3 bg-gray-800/50 rounded-lg transition-opacity ${
                                focusedElement === `skill-${index}` || activeSkill === index ? 'opacity-100' : 'opacity-90'
                              }`}
                            >
                              <div className="text-xs text-gray-400 mb-2">Technologies:</div>
                              <div className="flex flex-wrap gap-2">
                                {skill.tech.map((tech, i) => (
                                  <span 
                                    key={i} 
                                    className="px-2 py-1 bg-gray-700/50 rounded text-xs"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Development Approach */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
                  <FiTarget className="text-green-500" />
                  My Approach
                </h3>
                
                <div className="space-y-4">
                  {approaches.map((approach, index) => (
                    <motion.button
                      key={approach.number}
                      type="button"
                      data-interactive="true"
                      data-id={`approach-${index}`}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileFocus={{ scale: 1.02, x: 5 }}
                      onMouseEnter={() => setActiveApproach(index)}
                      onMouseLeave={() => setActiveApproach(null)}
                      onFocus={() => handleFocus(`approach-${index}`)}
                      onBlur={handleBlur}
                      className={`glass-effect rounded-lg p-4 backdrop-blur-sm border border-gray-700/30 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 w-full text-left ${
                        focusedElement === `approach-${index}` ? 'ring-2 ring-blue-500 ring-opacity-50' : 'hover:border-gray-600/50'
                      }`}
                      tabIndex={0}
                    >
                      <div className="flex items-start gap-4">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 360 }}
                          whileFocus={{ scale: 1.1, rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={`w-12 h-12 rounded-lg bg-${approach.color}-500/20 flex items-center justify-center flex-shrink-0 transition-all ${
                            focusedElement === `approach-${index}` || activeApproach === index ? 'shadow-lg' : 'group-hover:shadow-lg'
                          }`}
                        >
                          <span className="font-bold text-lg">{approach.number}</span>
                        </motion.div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-bold text-lg md:text-xl mb-2 transition-colors ${
                              focusedElement === `approach-${index}` || activeApproach === index ? 'text-white' : 'text-gray-300'
                            }`}>
                              {approach.title}
                            </h4>
                            <motion.div
                              animate={{ x: (activeApproach === index || focusedElement === `approach-${index}`) ? 5 : 0 }}
                              className={`transition-colors ${
                                focusedElement === `approach-${index}` || activeApproach === index ? 'text-blue-400' : 'text-gray-500'
                              }`}
                            >
                              <FiChevronRight />
                            </motion.div>
                          </div>
                          <p className={`text-gray-400 text-sm md:text-base transition-colors ${
                            focusedElement === `approach-${index}` || activeApproach === index ? 'text-gray-300' : ''
                          }`}>
                            {approach.description}
                          </p>
                          
                          <AnimatePresence>
                            {(activeApproach === index || focusedElement === `approach-${index}`) && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className={`mt-3 overflow-hidden transition-opacity ${
                                  focusedElement === `approach-${index}` || activeApproach === index ? 'opacity-100' : 'opacity-90'
                                }`}
                              >
                                <div className="text-xs text-gray-400 mb-2">Key Practices:</div>
                                <div className="flex flex-wrap gap-2">
                                  {approach.details.map((detail, i) => (
                                    <motion.span
                                      key={i}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: i * 0.1 }}
                                      className="px-2 py-1 bg-gray-700/30 rounded text-xs"
                                    >
                                      {detail}
                                    </motion.span>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 text-center"
        >
          <div className="glass-effect rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/30">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Let's Build Something Amazing
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear about it. Let's collaborate to bring your ideas to life.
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
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full font-semibold text-white relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              onClick={createRipple}
              onFocus={() => handleFocus('cta-button')}
              onBlur={handleBlur}
              tabIndex={0}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transition-opacity duration-300 opacity-0 group-hover:opacity-100 group-focus:opacity-100"></span>
              <span className="relative z-10">Start a Conversation</span>
              <FiChevronRight className="relative z-10" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;