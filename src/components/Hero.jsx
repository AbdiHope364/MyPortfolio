import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiMail, FiStar, FiCode, FiZap, FiExternalLink, FiChevronRight, FiAward, FiUsers, FiGlobe } from 'react-icons/fi';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [activeStat, setActiveStat] = useState(null);
  const [showTechPopup, setShowTechPopup] = useState(false);
  const [showAchievementPopup, setShowAchievementPopup] = useState(null);
  const [typingText, setTypingText] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  const roles = [
    "Full Stack Developer",
    "React Specialist",
    "Node.js Expert",
    "UI/UX Designer",
    "Problem Solver"
  ];

  // Typing effect for role
  useEffect(() => {
    if (charIndex < roles[0].length) {
      const timeout = setTimeout(() => {
        setTypingText(prev => prev + roles[0][charIndex]);
        setCharIndex(prev => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [charIndex]);

  // Track mouse position for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Achievement data
  const achievements = [
    { 
      title: "Top Contributor", 
      desc: "Open Source Projects",
      icon: <FiAward />,
      color: "text-yellow-500"
    },
    { 
      title: "10K+ Users", 
      desc: "Apps Developed",
      icon: <FiUsers />,
      color: "text-green-500"
    },
    { 
      title: "Global Reach", 
      desc: "International Clients",
      icon: <FiGlobe />,
      color: "text-blue-500"
    }
  ];

  // Floating elements with hover effects
  const floatingElements = [
    { 
      icon: <FiStar />, 
      delay: 0, 
      size: 'w-8 h-8', 
      color: 'text-yellow-400', 
      position: 'top-0 right-0',
      tooltip: "Featured Projects",
      popup: "Check out my featured projects!"
    },
    { 
      icon: <FiCode />, 
      delay: 0.3, 
      size: 'w-10 h-10', 
      color: 'text-blue-400', 
      position: 'bottom-0 left-0',
      tooltip: "Clean Code",
      popup: "I write maintainable and scalable code"
    },
    { 
      icon: <FiZap />, 
      delay: 0.6, 
      size: 'w-9 h-9', 
      color: 'text-purple-400', 
      position: 'top-1/4 left-0',
      tooltip: "Fast Delivery",
      popup: "Quick project turnaround time"
    },
    { 
      icon: "🚀", 
      delay: 0.9, 
      size: 'w-12 h-12', 
      color: 'text-orange-400', 
      position: 'bottom-1/4 right-0',
      tooltip: "Innovation",
      popup: "Always learning new technologies"
    },
  ];

  // Stats with detailed popups
  const stats = [
    { 
      value: "50+", 
      label: "Projects", 
      icon: "🎯",
      details: "Web apps, mobile apps, and APIs",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      value: "5+", 
      label: "Years Exp", 
      icon: "⏳",
      details: "Full stack development experience",
      color: "from-purple-500 to-pink-500"
    },
    { 
      value: "100%", 
      label: "Satisfaction", 
      icon: "⭐",
      details: "Client satisfaction rate",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const handleStatHover = (index) => {
    setActiveStat(index);
  };

  const handleStatLeave = () => {
    setActiveStat(null);
  };

  return (
    <section id="home" className="min-h-screen flex items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 md:py-16 lg:py-20 overflow-hidden relative">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [100, 0, 100], y: [50, 0, 50] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center relative z-10">
        {/* Left Side - Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 md:space-y-6 lg:space-y-8 order-2 lg:order-1 text-center lg:text-left"
        >
          {/* Greeting with interactive hover */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-block"
          >
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base sm:text-lg md:text-xl text-primary font-medium flex items-center gap-2 group cursor-help"
              onMouseEnter={() => setShowAchievementPopup('greeting')}
              onMouseLeave={() => setShowAchievementPopup(null)}
            >
              Hello, I'm
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="inline-block group-hover:animate-wave"
              >
                👋
              </motion.span>
              <AnimatePresence>
                {showAchievementPopup === 'greeting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute left-0 top-full mt-2 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[200px] z-50"
                  >
                    <div className="text-sm text-gray-300">Nice to meet you! 👋</div>
                    <div className="text-xs text-gray-400 mt-1">Let's build something amazing together</div>
                    <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-l border-t border-gray-700 rotate-45"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.h3>
          </motion.div>
          
          {/* Name with typing effect */}
          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              <span className="text-white">Abdi </span>
              <motion.span 
                className="text-primary relative group"
                whileHover={{ scale: 1.05 }}
              >
                Abiot
                <motion.span
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  className="absolute bottom-0 left-0 h-1 bg-primary"
                />
              </motion.span>
            </motion.h1>
            
            {/* Interactive role title */}
            <motion.div
              className="relative"
              onMouseEnter={() => setShowTechPopup(true)}
              onMouseLeave={() => setShowTechPopup(false)}
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-300 inline-flex items-center gap-2 group cursor-pointer"
              >
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    {typingText}
                    <span className="animate-pulse">|</span>
                  </span>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute -right-6 top-1/2 transform -translate-y-1/2 text-blue-400 opacity-0 group-hover:opacity-100"
                  >
                    <FiChevronRight />
                  </motion.span>
                </span>
              </motion.h2>
              
              {/* Tech Stack Popup */}
              <AnimatePresence>
                {showTechPopup && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute left-0 top-full mt-3 bg-gray-900/95 backdrop-blur-lg border border-gray-700 rounded-xl p-4 shadow-2xl min-w-[300px] z-50"
                  >
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                      <FiCode /> Tech Stack
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {['React', 'Node.js', 'Next.js', 'TypeScript', 'MongoDB', 'Tailwind', 'AWS', 'Docker'].map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.05, x: 2 }}
                          className="px-3 py-1.5 bg-gray-800/50 rounded-lg text-sm hover:bg-primary/20 transition-all cursor-default flex items-center gap-2"
                        >
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                    <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-l border-t border-gray-700 rotate-45"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Description with interactive highlight */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative group"
          >
            <p className="text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl max-w-md lg:max-w-lg mx-auto lg:mx-0 leading-relaxed md:leading-loose">
              Building 
              <span className="relative inline-block mx-1">
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold cursor-help"
                  whileHover={{ scale: 1.1 }}
                  onMouseEnter={() => setShowAchievementPopup('modern')}
                  onMouseLeave={() => setShowAchievementPopup(null)}
                >
                  modern
                </motion.span>
                <AnimatePresence>
                  {showAchievementPopup === 'modern' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl z-50 min-w-[200px]"
                    >
                      <div className="text-sm text-gray-300">Modern Stack</div>
                      <div className="text-xs text-gray-400 mt-1">Using latest technologies and best practices</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </span>
              , scalable web applications with cutting-edge technologies
            </p>
          </motion.div>

          {/* Interactive Buttons with Ripple Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col xs:flex-row gap-3 sm:gap-4 md:gap-6 pt-4 sm:pt-6 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.5)"
              }}
              whileTap={{ scale: 0.98 }}
              className="relative px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm sm:text-base md:text-lg font-medium flex items-center justify-center gap-2 overflow-hidden group"
              onClick={(e) => {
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
                
                // Navigate to contact
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <FiMail className="text-base sm:text-lg md:text-xl relative z-10 group-hover:scale-110 transition-transform" />
              <span className="relative z-10">Contact Me</span>
              <span className="absolute right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <FiExternalLink className="text-sm" />
              </span>
            </motion.button>
            
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 10px 25px -5px rgba(75, 85, 99, 0.5)"
              }}
              whileTap={{ scale: 0.98 }}
              className="relative px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 bg-gray-800/50 backdrop-blur-sm text-white rounded-lg text-sm sm:text-base md:text-lg font-medium flex items-center justify-center gap-2 border border-gray-700/50 overflow-hidden group"
              onClick={() => {
                // Simulate download
                const link = document.createElement('a');
                link.href = '/resume.pdf';
                link.download = 'Abdi_Abiot_Resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Show download confirmation
                setShowAchievementPopup('download');
                setTimeout(() => setShowAchievementPopup(null), 2000);
              }}
            >
              <span className="absolute inset-0 bg-gray-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <FiDownload className="text-base sm:text-lg md:text-xl relative z-10 group-hover:animate-bounce" />
              <span className="relative z-10">Download CV</span>
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                ✓
              </span>
            </motion.button>
          </motion.div>

          {/* Interactive Stats with Popups */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 pt-6 sm:pt-8 md:pt-10"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -4,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                onMouseEnter={() => handleStatHover(index)}
                onMouseLeave={handleStatLeave}
                className="relative text-center p-3 sm:p-4 md:p-5 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 hover:border-primary/30 transition-all duration-300 cursor-help group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                
                <div className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                
                <div className="text-xs sm:text-sm md:text-base text-gray-400 mt-1 sm:mt-2">
                  {stat.label}
                </div>
                
                {/* Stat Details Popup */}
                <AnimatePresence>
                  {activeStat === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[200px] z-50"
                    >
                      <div className="text-sm font-medium text-white mb-1">{stat.label} Details</div>
                      <div className="text-xs text-gray-400">{stat.details}</div>
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-b border-r border-gray-700 rotate-45"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievements Carousel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-6 md:pt-8"
          >
            <h4 className="text-gray-300 text-lg mb-4 flex items-center gap-2">
              <FiAward className="text-yellow-500" />
              Notable Achievements
            </h4>
            <div className="flex flex-col sm:flex-row gap-3">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 p-3 bg-gray-800/30 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-gray-600 transition-all cursor-pointer group"
                  onClick={() => {
                    setShowAchievementPopup(`achievement-${index}`);
                    setTimeout(() => setShowAchievementPopup(null), 1500);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className={`text-xl ${achievement.color} group-hover:scale-125 transition-transform`}>
                      {achievement.icon}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{achievement.title}</div>
                      <div className="text-xs text-gray-400">{achievement.desc}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side - Enhanced Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative flex justify-center order-1 lg:order-2"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem]">
              
              {/* Floating Elements with Tooltips */}
              {floatingElements.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: [0, -20, 0],
                    x: [0, 10, 0]
                  }}
                  transition={{ 
                    opacity: { duration: 0.5, delay: element.delay },
                    scale: { duration: 0.5, delay: element.delay },
                    y: { 
                      duration: 3 + index, 
                      repeat: Infinity, 
                      delay: element.delay,
                      ease: "easeInOut"
                    },
                    x: { 
                      duration: 2 + index, 
                      repeat: Infinity, 
                      delay: element.delay,
                      ease: "easeInOut"
                    }
                  }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className={`absolute ${element.position} ${element.size} ${element.color} flex items-center justify-center bg-gray-900/70 backdrop-blur-md rounded-full border-2 border-white/10 cursor-help group z-20`}
                  onMouseEnter={() => setShowAchievementPopup(`float-${index}`)}
                  onMouseLeave={() => setShowAchievementPopup(null)}
                >
                  {element.icon}
                  
                  {/* Floating Element Tooltip */}
                  <AnimatePresence>
                    {showAchievementPopup === `float-${index}` && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute top-full mt-2 bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-2xl min-w-[150px] z-50"
                      >
                        <div className="text-sm font-medium text-white">{element.tooltip}</div>
                        <div className="text-xs text-gray-400 mt-1">{element.popup}</div>
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-t border-l border-gray-700 rotate-45"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
              
              {/* Image Container with Interactive Effects */}
              <motion.div
                animate={{ 
                  scale: isHovering ? 1.05 : 1,
                  rotateY: isHovering ? 5 : 0,
                  rotateX: isHovering ? -5 : 0
                }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1"
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                <motion.img
                  src="/public/Hope.jpg"
                  alt="Abdi Abiot"
                  className="w-full h-full object-cover rounded-full"
                  animate={{ 
                    scale: isHovering ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                  }}
                />
                
                {/* Interactive Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovering ? 0.7 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: isHovering ? 1 : 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="text-white text-lg font-bold bg-black/50 p-3 rounded-full"
                  >
                    👋 Hi!
                  </motion.div>
                </motion.div>
              </motion.div>
              
              {/* Animated Border Rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    rotate: 360,
                    scale: isHovering ? 1.1 : 1
                  }}
                  transition={{ 
                    duration: 20 + i * 5,
                    repeat: Infinity,
                    ease: "linear",
                    scale: { duration: 0.3 }
                  }}
                  style={{ 
                    borderWidth: `${2 + i * 1}px`,
                    padding: `${10 + i * 5}px`
                  }}
                  className={`absolute inset-0 rounded-full border-dashed ${
                    i === 0 ? 'border-blue-400/40' : 
                    i === 1 ? 'border-purple-400/40' : 
                    'border-pink-400/40'
                  }`}
                />
              ))}
            </div>
            
            {/* Availability Badge */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                boxShadow: ["0 0 0 0 rgba(34, 197, 94, 0)", "0 0 0 10px rgba(34, 197, 94, 0.1)", "0 0 0 0 rgba(34, 197, 94, 0)"]
              }}
              transition={{ 
                scale: { duration: 2, repeat: Infinity },
                boxShadow: { duration: 2, repeat: Infinity }
              }}
              className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 z-10 cursor-pointer group"
              onClick={() => {
                setShowAchievementPopup('available');
                setTimeout(() => setShowAchievementPopup(null), 1500);
              }}
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              Available
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Download Success Popup */}
      <AnimatePresence>
        {showAchievementPopup === 'download' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 right-8 bg-green-500 text-white px-4 py-3 rounded-lg shadow-2xl z-50 flex items-center gap-2"
          >
            <FiDownload className="animate-bounce" />
            <span>Resume downloaded successfully! 📄</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <div className="flex flex-col items-center space-y-2 cursor-pointer group"
             onClick={() => {
               const aboutSection = document.getElementById('about');
               if (aboutSection) {
                 aboutSection.scrollIntoView({ behavior: 'smooth' });
               }
             }}
        >
          <span className="text-gray-400 text-sm group-hover:text-white transition-colors">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center group-hover:border-white transition-colors">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-3 bg-gray-400 rounded-full mt-2 group-hover:bg-white transition-colors"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  @keyframes wave {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(10deg); }
    75% { transform: rotate(-10deg); }
  }
  
  .animate-wave {
    animation: wave 1s ease-in-out;
  }
`;
document.head.appendChild(style);