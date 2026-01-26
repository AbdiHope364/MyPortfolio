import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiTarget, FiAward, FiHeart, FiCode, FiMessageSquare, FiGlobe, FiTrendingUp, FiZap, FiCheckCircle, FiExternalLink, FiChevronRight } from 'react-icons/fi';
import { useState, useEffect } from 'react';

const About = () => {
  const [activeFact, setActiveFact] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [showStoryDetail, setShowStoryDetail] = useState(false);
  const [activeApproach, setActiveApproach] = useState(null);
  const [isCTAHovered, setIsCTAHovered] = useState(false);
  const [focusedElement, setFocusedElement] = useState(null);

  // Handle keyboard navigation and focus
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

  const facts = [
    { 
      icon: <FiUser />, 
      value: 'Full Stack', 
      label: 'Specialization',
      detail: 'Proficient in both frontend and backend technologies',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: <FiTarget />, 
      value: 'Problem Solver', 
      label: 'Approach',
      detail: 'Analyzing and solving complex technical challenges',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: <FiAward />, 
      value: '5+ Years', 
      label: 'Experience',
      detail: 'Professional development experience across multiple industries',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      icon: <FiHeart />, 
      value: 'Passionate', 
      label: 'Mindset',
      detail: 'Genuine enthusiasm for creating impactful digital solutions',
      color: 'from-red-500 to-orange-500'
    },
  ];

  const skills = [
    { 
      name: 'Frontend Development', 
      level: 95,
      tech: ['React', 'Vue', 'TypeScript', 'Tailwind'],
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'Backend Development', 
      level: 90,
      tech: ['Node.js', 'Python', 'Express', 'MongoDB'],
      color: 'from-green-500 to-emerald-500'
    },
    { 
      name: 'UI/UX Design', 
      level: 85,
      tech: ['Figma', 'Adobe XD', 'Prototyping', 'Wireframing'],
      color: 'from-purple-500 to-pink-500'
    },
    { 
      name: 'Database Management', 
      level: 80,
      tech: ['MySQL', 'PostgreSQL', 'Redis', 'Firebase'],
      color: 'from-orange-500 to-red-500'
    },
  ];

  const approaches = [
    {
      number: '01',
      title: 'User-Centric Design',
      description: 'I always start with the user in mind, creating intuitive and accessible interfaces.',
      color: 'text-green-500 bg-green-500/20',
      icon: <FiUser />,
      details: ['User research', 'Wireframing', 'Prototyping', 'Usability testing']
    },
    {
      number: '02',
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code with best practices and modern patterns.',
      color: 'text-blue-500 bg-blue-500/20',
      icon: <FiCode />,
      details: ['DRY principles', 'Code reviews', 'Testing', 'Documentation']
    },
    {
      number: '03',
      title: 'Continuous Learning',
      description: 'Staying updated with latest technologies and constantly improving my skills.',
      color: 'text-purple-500 bg-purple-500/20',
      icon: <FiTrendingUp />,
      details: ['Online courses', 'Tech conferences', 'Open source', 'Experimentation']
    }
  ];

  const achievements = [
    { icon: '🚀', label: 'Projects Delivered', value: '50+' },
    { icon: '👥', label: 'Happy Clients', value: '30+' },
    { icon: '⏱️', label: 'Avg Delivery Time', value: '2-4 weeks' },
    { icon: '🔄', label: 'Code Reusability', value: '85%' },
  ];

  // Handle focus for interactive elements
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
    <section id="about" className="py-8 md:py-16 px-4 relative overflow-hidden">
      {/* Animated background elements */}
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

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-6 md:mb-12"
        >
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 relative inline-block"
            whileHover={{ scale: 1.02 }}
            tabIndex={0}
            onFocus={() => handleFocus('heading')}
            onBlur={handleBlur}
            style={{
              outline: 'none'
            }}
          >
            About{' '}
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
              Me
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
            className="text-gray-400 max-w-3xl mx-auto text-base md:text-lg lg:text-xl"
          >
            Crafting digital experiences that combine{' '}
            <button
              type="button"
              className={`text-blue-400 font-medium cursor-help relative focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded px-1 -mx-1 transition-all ${
                focusedElement === 'functionality' ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              }`}
              onMouseEnter={() => setActiveFact('functionality')}
              onMouseLeave={() => setActiveFact(null)}
              onFocus={() => handleFocus('functionality')}
              onBlur={handleBlur}
              tabIndex={0}
            >
              functionality
              <AnimatePresence>
                {(activeFact === 'functionality' || focusedElement === 'functionality') && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[200px] z-50 transition-opacity ${
                      focusedElement === 'functionality' ? 'opacity-100' : 'opacity-90'
                    }`}
                  >
                    <div className="text-sm font-medium text-white">Robust & Efficient</div>
                    <div className="text-xs text-gray-400 mt-1">Building systems that work flawlessly</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>{' '}
            with{' '}
            <button
              type="button"
              className={`text-purple-400 font-medium cursor-help relative focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 rounded px-1 -mx-1 transition-all ${
                focusedElement === 'aesthetics' ? 'ring-2 ring-purple-500 ring-opacity-50' : ''
              }`}
              onMouseEnter={() => setActiveFact('aesthetics')}
              onMouseLeave={() => setActiveFact(null)}
              onFocus={() => handleFocus('aesthetics')}
              onBlur={handleBlur}
              tabIndex={0}
            >
              aesthetics
              <AnimatePresence>
                {(activeFact === 'aesthetics' || focusedElement === 'aesthetics') && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[200px] z-50 transition-opacity ${
                      focusedElement === 'aesthetics' ? 'opacity-100' : 'opacity-90'
                    }`}
                  >
                    <div className="text-sm font-medium text-white">Beautiful Design</div>
                    <div className="text-xs text-gray-400 mt-1">Creating visually stunning interfaces</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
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

        <div className="grid lg:grid-cols-2 gap-4 md:gap-8">
          {/* Left Column - Personal Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 md:space-y-6"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileFocus={{ scale: 1.02 }}
              tabIndex={0}
              className="glass-effect rounded-2xl p-4 md:p-6 backdrop-blur-sm border border-gray-700/30 relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              onFocus={() => handleFocus('story')}
              onBlur={handleBlur}
              style={{
                outline: 'none'
              }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 transition-opacity duration-300 ${
                focusedElement === 'story' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`} />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      whileFocus={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center"
                    >
                      <FiUser className="text-blue-400 text-xl" />
                    </motion.div>
                    My Journey
                  </h3>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileFocus={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-full p-1"
                    onClick={() => setShowStoryDetail(!showStoryDetail)}
                    onFocus={() => handleFocus('story-toggle')}
                    onBlur={handleBlur}
                    tabIndex={0}
                    aria-label={showStoryDetail ? "Show less details" : "Show more details"}
                  >
                    <FiExternalLink />
                  </motion.button>
                </div>
                
                <div className="space-y-4 text-gray-300">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`transition-opacity ${focusedElement === 'story' ? 'opacity-100' : ''}`}
                  >
                    I'm a passionate Full Stack Developer with a strong background in building modern web applications. 
                    My journey in tech started 5 years ago, and since then I've been obsessed with creating digital 
                    solutions that make a difference.
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`transition-opacity ${focusedElement === 'story' ? 'opacity-100' : ''}`}
                  >
                    What drives me is the opportunity to solve complex problems through code. I believe in writing 
                    clean, maintainable code and creating interfaces that are not just functional, but delightful to use.
                  </motion.p>
                  
                  <AnimatePresence>
                    {showStoryDetail && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mb-3">
                          My expertise spans across the entire development stack, allowing me to take projects 
                          from concept to deployment. I thrive in collaborative environments and enjoy mentoring 
                          junior developers.
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <FiCheckCircle className="text-green-500" />
                            <span>Full-stack development</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <FiCheckCircle className="text-green-500" />
                            <span>Team leadership & mentorship</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <FiCheckCircle className="text-green-500" />
                            <span>Project architecture & planning</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Key Facts with Interactive Popups */}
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
                  aria-label={`${fact.label}: ${fact.value}. Click for details.`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 transition-opacity duration-300 rounded-xl ${
                    focusedElement === `fact-${index}` ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} />
                  
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileFocus={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-r ${fact.color}/20 flex items-center justify-center mx-auto mb-3 transition-all ${
                        focusedElement === `fact-${index}` ? 'shadow-lg' : 'group-hover:shadow-lg'
                      }`}
                    >
                      <div className="text-xl text-white">
                        {fact.icon}
                      </div>
                    </motion.div>
                    <div className={`text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 transition-colors ${
                      focusedElement === `fact-${index}` ? 'text-white' : ''
                    }`}>
                      {fact.value}
                    </div>
                    <div className={`text-sm transition-colors ${
                      focusedElement === `fact-${index}` ? 'text-gray-300' : 'text-gray-400'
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
          </motion.div>

          {/* Right Column - Skills & Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 md:space-y-6"
          >
            {/* Skills with Interactive Bars */}
            <div 
              className="glass-effect rounded-2xl p-4 md:p-6 backdrop-blur-sm border border-gray-700/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              tabIndex={0}
              onFocus={() => handleFocus('skills-section')}
              onBlur={handleBlur}
              style={{ outline: 'none' }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl md:text-3xl font-bold">My Expertise</h3>
                <div className={`text-sm transition-colors ${
                  focusedElement === 'skills-section' ? 'text-gray-300' : 'text-gray-400'
                } flex items-center gap-1`}>
                  <FiZap className="text-yellow-500" />
                  <span>Proficiency Levels</span>
                </div>
              </div>
              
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
                        className={`font-bold bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 transition-all ${
                          focusedElement === `skill-${index}` ? 'text-white scale-110' : ''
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
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative ${
                          focusedElement === `skill-${index}` ? 'opacity-100' : 'opacity-90'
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
                            focusedElement === `skill-${index}` ? 'opacity-100' : 'opacity-90'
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

            {/* Interactive Approach Cards */}
            <div 
              className="glass-effect rounded-2xl p-4 md:p-6 backdrop-blur-sm border border-gray-700/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              tabIndex={0}
              onFocus={() => handleFocus('approach-section')}
              onBlur={handleBlur}
              style={{ outline: 'none' }}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4">My Approach</h3>
              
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
                    className={`flex items-start gap-4 p-3 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 w-full text-left ${
                      focusedElement === `approach-${index}` ? 'ring-2 ring-blue-500 ring-opacity-50 bg-gray-800/30' : 'hover:bg-gray-800/30'
                    }`}
                    tabIndex={0}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileFocus={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 rounded-lg ${approach.color} flex items-center justify-center flex-shrink-0 transition-all ${
                        focusedElement === `approach-${index}` ? 'shadow-lg' : 'group-hover:shadow-lg'
                      }`}
                    >
                      <span className="font-bold text-lg">{approach.number}</span>
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-bold text-lg md:text-xl mb-2 transition-colors ${
                          focusedElement === `approach-${index}` ? 'text-white' : 'text-gray-300'
                        }`}>
                          {approach.title}
                        </h4>
                        <motion.div
                          animate={{ x: (activeApproach === index || focusedElement === `approach-${index}`) ? 5 : 0 }}
                          className={`transition-colors ${
                            focusedElement === `approach-${index}` ? 'text-blue-400' : 'text-gray-500'
                          }`}
                        >
                          <FiChevronRight />
                        </motion.div>
                      </div>
                      <p className={`text-gray-400 text-sm md:text-base transition-colors ${
                        focusedElement === `approach-${index}` ? 'text-gray-300' : ''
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
                              focusedElement === `approach-${index}` ? 'opacity-100' : 'opacity-90'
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
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileFocus={{ scale: 1.02 }}
            onMouseEnter={() => setIsCTAHovered(true)}
            onMouseLeave={() => setIsCTAHovered(false)}
            className="glass-effect rounded-2xl p-6 md:p-8 max-w-3xl mx-auto backdrop-blur-sm border border-gray-700/30 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            tabIndex={0}
            onFocus={() => handleFocus('cta')}
            onBlur={handleBlur}
            style={{ outline: 'none' }}
          >
            {/* Animated background on hover/focus */}
            <motion.div
              animate={{ 
                backgroundPosition: (isCTAHovered || focusedElement === 'cta') ? ['0% 50%', '100% 50%', '0% 50%'] : '0% 50%'
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "linear"
              }}
              className={`absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 transition-opacity duration-300 ${
                focusedElement === 'cta' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
              style={{
                backgroundSize: '200% 100%'
              }}
            />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 flex items-center justify-center gap-3">
                <motion.div
                  animate={{ rotate: (isCTAHovered || focusedElement === 'cta') ? 360 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <FiMessageSquare className="text-blue-400" />
                </motion.div>
                Let's Build Something Amazing
              </h3>
              
              <p className={`text-gray-400 mb-6 max-w-2xl mx-auto text-base md:text-lg transition-colors ${
                focusedElement === 'cta' ? 'text-gray-300' : ''
              }`}>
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
                <span className={`absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transition-opacity duration-300 ${
                  focusedElement === 'cta-button' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}></span>
                <span className="relative z-10">Start a Conversation</span>
                <motion.span
                  animate={{ x: (isCTAHovered || focusedElement === 'cta-button') ? 5 : 0 }}
                  className="relative z-10"
                >
                  <FiChevronRight />
                </motion.span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;