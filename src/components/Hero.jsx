import { motion, AnimatePresence } from "framer-motion";
import {
  FiDownload,
  FiMail,
  FiStar,
  FiCode,
  FiZap,
  FiExternalLink,
  FiChevronRight,
  FiAward,
  FiUsers,
  FiGlobe,
  FiHeart,
  FiGitMerge,
  FiTrendingUp,
  FiCoffee,
  FiMessageSquare,
  FiCloud,
  FiLock,
  FiShield,
} from "react-icons/fi";
import { useEffect, useState } from "react";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [activeStat, setActiveStat] = useState(null);
  const [showTechPopup, setShowTechPopup] = useState(false);
  const [showAchievementPopup, setShowAchievementPopup] = useState(null);
  const [typingText, setTypingText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typingComplete, setTypingComplete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const roles = [
    "Full Stack Developer",
    "React Specialist",
    "Node.js Expert",
    "UI/UX Designer",
    "Problem Solver",
    "Tech Enthusiast",
  ];

  // Improved typing effect with role rotation
  useEffect(() => {
    let timeout;
    
    if (!isDeleting && charIndex < roles[currentRoleIndex].length) {
      timeout = setTimeout(() => {
        setTypingText(prev => prev + roles[currentRoleIndex][charIndex]);
        setCharIndex(prev => prev + 1);
      }, 50);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setTypingText(prev => prev.slice(0, -1));
        setCharIndex(prev => prev - 1);
      }, 30);
    } else if (!isDeleting && charIndex === roles[currentRoleIndex].length) {
      setTimeout(() => {
        setIsDeleting(true);
        setTypingComplete(true);
      }, 1500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingComplete(false);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentRoleIndex]);

  // Track mouse position for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Interactive particle effect on mouse move
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (mousePosition.x && mousePosition.y) {
      const newParticle = {
        id: Date.now(),
        x: mousePosition.x,
        y: mousePosition.y,
      };
      setParticles(prev => [...prev.slice(-20), newParticle]);
    }
  }, [mousePosition]);

  // Achievement data with more items
  const achievements = [
    {
      title: "Top Contributor",
      desc: "Open Source Projects",
      icon: <FiAward />,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      title: "10K+ Users",
      desc: "Apps Developed",
      icon: <FiUsers />,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "Global Reach",
      desc: "International Clients",
      icon: <FiGlobe />,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Secure Code",
      desc: "Zero Vulnerabilities",
      icon: <FiShield />,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  // Enhanced floating elements for right side profile picture
  const floatingElements = [
    {
      icon: <FiStar />,
      delay: 0,
      size: "w-12 h-12 sm:w-14 sm:h-14",
      color: "text-yellow-400",
      position: "top-12 left-8",
      tooltip: "Featured Projects",
      popup: "Check out my featured projects!",
      animation: "spin",
    },
    {
      icon: <FiCode />,
      delay: 0.3,
      size: "w-13 h-13 sm:w-15 sm:h-15",
      color: "text-blue-400",
      position: "bottom-12 right-8",
      tooltip: "Clean Code",
      popup: "I write maintainable and scalable code",
      animation: "bounce",
    },
    {
      icon: <FiZap />,
      delay: 0.6,
      size: "w-12 h-12 sm:w-14 sm:h-14",
      color: "text-purple-400",
      position: "top-1/3 -left-6",
      tooltip: "Fast Delivery",
      popup: "Quick project turnaround time",
      animation: "pulse",
    },
    {
      icon: "🚀",
      delay: 0.9,
      size: "w-13 h-13 sm:w-15 sm:h-15",
      color: "text-orange-400",
      position: "bottom-1/3 -right-6",
      tooltip: "Innovation",
      popup: "Always learning new technologies",
      animation: "float",
    },
  ];

  // Enhanced stats with more details
  const stats = [
    {
      value: "50+",
      label: "Projects",
      icon: "🎯",
      details: "Web apps, mobile apps, and APIs",
      color: "from-blue-500 to-cyan-500",
      trend: "+5 this month",
    },
    {
      value: "5+",
      label: "Years Exp",
      icon: "⏳",
      details: "Full stack development experience",
      color: "from-purple-500 to-pink-500",
      trend: "Continuous learning",
    },
    {
      value: "100%",
      label: "Satisfaction",
      icon: "⭐",
      details: "Client satisfaction rate",
      color: "from-green-500 to-emerald-500",
      trend: "5-star reviews",
    },
    {
      value: "24/7",
      label: "Support",
      icon: "🛡️",
      details: "Round-the-clock availability",
      color: "from-orange-500 to-red-500",
      trend: "Quick response",
    },
  ];

  // Tech stack with categories
  const techStack = {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind", "Redux"],
    Backend: ["Node.js", "Express", "Python", "Java", "Go"],
    Database: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"],
    DevOps: ["Docker", "AWS", "Kubernetes", "CI/CD", "Terraform"],
  };

  const handleStatHover = (index) => {
    setActiveStat(index);
  };

  const handleStatLeave = () => {
    setActiveStat(null);
  };

  // Interactive click counter for easter egg
  const handleNameClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount >= 4) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3000);
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 md:py-12 lg:py-16 overflow-hidden relative z-10"
    >
      {/* Interactive background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ 
              x: particle.x, 
              y: particle.y, 
              opacity: 1, 
              scale: 1 
            }}
            animate={{ 
              x: particle.x + (Math.random() - 0.5) * 100,
              y: particle.y + (Math.random() - 0.5) * 100,
              opacity: 0,
              scale: 0 
            }}
            transition={{ duration: 1 }}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full pointer-events-none"
          />
        ))}

        {/* Background gradient effects */}
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [100, 0, 100], y: [50, 0, 50] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-gradient-to-r from-pink-500/10 via-orange-500/10 to-yellow-500/10 rounded-full blur-3xl"
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[size:50px_50px] bg-grid-white" />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 relative z-10">
        {/* LEFT SECTION: Name and Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full lg:w-1/2 space-y-4 sm:space-y-5 md:space-y-6"
        >
          {/* Greeting with interactive hover */}
          <motion.div whileHover={{ scale: 1.02 }} className="inline-block">
            <motion.h3
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-gray-300 font-medium flex items-center gap-2 group cursor-help"
              onMouseEnter={() => setShowAchievementPopup("greeting")}
              onMouseLeave={() => setShowAchievementPopup(null)}
            >
              Hello there! I'm
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="inline-block group-hover:animate-wave"
              >
                👋
              </motion.span>
              <AnimatePresence>
                {showAchievementPopup === "greeting" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute top-full mt-2 bg-gray-900/95 backdrop-blur-lg border border-gray-700 rounded-xl p-3 shadow-2xl min-w-[200px] z-50"
                  >
                    <div className="text-sm text-gray-300">
                      Nice to meet you! 👋
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      Let's build something amazing together
                    </div>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-l border-t border-gray-700 rotate-45"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.h3>
          </motion.div>

          {/* Name Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-1"
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight cursor-pointer group"
              onClick={handleNameClick}
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-white bg-clip-text bg-gradient-to-r from-white to-gray-300">
                Abdi
              </span>
              <span className="text-primary ml-3 relative">
                <span className="relative">
                  Abiot
                  <motion.span
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-blue-400 transition-all duration-300"
                  />
                </span>
                {/* Easter egg */}
                <AnimatePresence>
                  {showEasterEgg && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -top-12 left-1/2 transform -translate-x-1/2"
                    >
                      <div className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">
                        🎉 You found me! 🎉
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </span>
            </motion.h1>
            
            {/* Subtitle with typing animation */}
            <motion.div
              className="relative h-12 sm:h-14 flex items-center"
              onMouseEnter={() => setShowTechPopup(true)}
              onMouseLeave={() => setShowTechPopup(false)}
            >
              <motion.h2
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-300 inline-flex items-center gap-2 group cursor-pointer"
              >
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                    {typingText}
                    <span className={`animate-pulse ${typingComplete ? 'opacity-0' : 'opacity-100'}`}>
                      |
                    </span>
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
                    className="absolute top-full mt-4 bg-gray-900/95 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 shadow-2xl min-w-[320px] z-50 max-w-sm"
                  >
                    <h4 className="font-bold text-white mb-4 flex items-center gap-2 text-lg">
                      <FiCode className="text-blue-400" /> Tech Stack Mastery
                    </h4>
                    <div className="space-y-4">
                      {Object.entries(techStack).map(([category, techs]) => (
                        <div key={category}>
                          <div className="text-sm font-medium text-gray-400 mb-2">
                            {category}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {techs.map((tech) => (
                              <motion.span
                                key={tech}
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="px-3 py-1.5 bg-gray-800/70 rounded-lg text-sm hover:bg-primary/30 transition-all cursor-default flex items-center gap-2 group/tech"
                              >
                                <span className="w-2 h-2 bg-blue-500 rounded-full group-hover/tech:bg-purple-500 transition-colors"></span>
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-l border-t border-gray-700 rotate-45"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Interactive Description */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative group pt-2"
          >
            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed md:leading-loose">
              I specialize in building{" "}
              <motion.span
                className="relative inline-block"
                whileHover={{ scale: 1.05 }}
                onMouseEnter={() => setShowAchievementPopup("modern")}
                onMouseLeave={() => setShowAchievementPopup(null)}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold cursor-help">
                  cutting-edge digital solutions
                </span>
                <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300"></span>
              </motion.span>{" "}
              that solve real-world problems. With a passion for clean code and 
              user-centric design, I transform ideas into scalable, high-performance applications.
            </p>
            
            {/* Interactive badges */}
            <div className="flex flex-wrap gap-3 mt-4">
              {["🚀 Fast Delivery", "🛡️ Secure", "📈 Scalable", "💡 Innovative"].map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-3 py-1.5 bg-gray-800/40 backdrop-blur-sm rounded-full text-xs sm:text-sm text-gray-300 border border-gray-700/50 cursor-default"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Interactive CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-6 sm:pt-8"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                y: -3,
                boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.4)",
              }}
              whileTap={{ scale: 0.98 }}
              className="relative px-8 sm:px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl text-sm sm:text-base font-medium flex items-center justify-center gap-3 overflow-hidden group"
              onClick={(e) => {
                // Ripple effect
                const button = e.currentTarget;
                const ripple = document.createElement("span");
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = `
                  position: absolute;
                  border-radius: 50%;
                  background: rgba(255,255,255,0.4);
                  transform: scale(0);
                  animation: ripple 0.8s linear;
                  width: ${size}px;
                  height: ${size}px;
                  left: ${x}px;
                  top: ${y}px;
                `;

                button.appendChild(ripple);
                setTimeout(() => ripple.remove(), 800);

                // Navigate to contact
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <FiMail className="text-lg sm:text-xl relative z-10 group-hover:scale-110 transition-transform" />
              <span className="relative z-10">Let's Talk</span>
              <FiExternalLink className="text-sm ml-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all" />
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05,
                y: -3,
                boxShadow: "0 20px 40px -10px rgba(75, 85, 99, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              className="relative px-8 sm:px-10 py-4 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700/50 text-white rounded-xl text-sm sm:text-base font-medium flex items-center justify-center gap-3 border border-gray-700/50 overflow-hidden group"
              onClick={() => {
                // Simulate download
                const link = document.createElement("a");
                link.href = "/resume.pdf";
                link.download = "Abdi_Abiot_Resume.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Show download confirmation
                setShowAchievementPopup("download");
                setTimeout(() => setShowAchievementPopup(null), 2000);
              }}
            >
              <span className="absolute inset-0 bg-gray-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <FiDownload className="text-lg sm:text-xl relative z-10 group-hover:animate-bounce" />
              <span className="relative z-10">Download CV</span>
              <span className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity animate-pulse">
                ✓
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* RIGHT SECTION: Profile Picture */}
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end relative"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem]">
              {/* Floating Elements with Tooltips */}
              {floatingElements.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -15, 0],
                    x: [0, 8, 0],
                    rotate: element.animation === "spin" ? [0, 360] : 0,
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: element.delay },
                    scale: { duration: 0.5, delay: element.delay },
                    y: {
                      duration: 4 + index,
                      repeat: Infinity,
                      delay: element.delay,
                      ease: "easeInOut",
                    },
                    x: {
                      duration: 3 + index,
                      repeat: Infinity,
                      delay: element.delay,
                      ease: "easeInOut",
                    },
                    rotate: element.animation === "spin" ? {
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    } : undefined,
                  }}
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  className={`absolute ${element.position} ${element.size} ${element.color} flex items-center justify-center bg-gray-900/80 backdrop-blur-lg rounded-full border-2 border-white/20 shadow-2xl cursor-help group z-20 ${
                    element.animation === "pulse" ? "animate-pulse" : ""
                  } ${element.animation === "bounce" ? "animate-bounce" : ""}`}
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
                        className="absolute top-full mt-3 bg-gray-900/95 backdrop-blur-lg border border-gray-700 rounded-xl p-4 shadow-2xl min-w-[180px] z-50"
                      >
                        <div className="text-sm font-medium text-white mb-1">
                          {element.tooltip}
                        </div>
                        <div className="text-xs text-gray-300 mt-1">
                          {element.popup}
                        </div>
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
                  rotateY: isHovering ? -10 : 0,
                  rotateX: isHovering ? -10 : 0,
                }}
                transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
                className="relative w-full h-full rounded-full overflow-hidden border-8 border-transparent bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-2 shadow-2xl"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px",
                }}
              >
                <motion.img
                  src="/Hope.jpg"
                  alt="Abdi Abiot"
                  className="w-full h-full object-cover rounded-full"
                  animate={{
                    scale: isHovering ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                  }}
                />

                {/* Interactive Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovering ? 0.9 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-br from-blue-600/40 via-purple-600/40 to-pink-600/40 flex flex-col items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: isHovering ? 1 : 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="text-white text-center p-4"
                  >
                    <div className="text-xl font-bold mb-2">👋 Hi there!</div>
                    <div className="text-sm opacity-90">Let's connect!</div>
                  </motion.div>
                </motion.div>

                {/* Glow effect */}
                <motion.div
                  animate={{
                    boxShadow: isHovering 
                      ? "0 0 60px 20px rgba(59, 130, 246, 0.5), 0 0 100px 40px rgba(147, 51, 234, 0.3)" 
                      : "0 0 30px 10px rgba(59, 130, 246, 0.3), 0 0 60px 20px rgba(147, 51, 234, 0.2)",
                  }}
                  className="absolute inset-0 rounded-full pointer-events-none"
                />
              </motion.div>

              {/* Animated Border Rings with glow */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    rotate: 360,
                    scale: isHovering ? 1.15 : 1,
                    borderColor: [
                      "rgba(59, 130, 246, 0.4)",
                      "rgba(147, 51, 234, 0.4)",
                      "rgba(236, 72, 153, 0.4)",
                      "rgba(59, 130, 246, 0.4)",
                    ],
                  }}
                  transition={{
                    duration: 25 + i * 8,
                    repeat: Infinity,
                    ease: "linear",
                    scale: { duration: 0.3 },
                    borderColor: {
                      duration: 8,
                      repeat: Infinity,
                    },
                  }}
                  style={{
                    borderWidth: `${2 + i * 1.5}px`,
                    padding: `${12 + i * 8}px`,
                  }}
                  className={`absolute inset-0 rounded-full border-dashed opacity-60`}
                />
              ))}
            </div>

            {/* Availability Badge with enhanced animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 0 0 0 rgba(34, 197, 94, 0)",
                  "0 0 0 12px rgba(34, 197, 94, 0.15)",
                  "0 0 0 0 rgba(34, 197, 94, 0)",
                ],
              }}
              transition={{
                scale: { duration: 2, repeat: Infinity },
                boxShadow: { duration: 2, repeat: Infinity },
                delay: 1,
                type: "spring",
              }}
              whileHover={{ scale: 1.1 }}
              className="absolute -bottom-3 -left-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full flex items-center gap-2 z-10 cursor-pointer group shadow-xl"
              onClick={() => {
                setShowAchievementPopup("available");
                setTimeout(() => setShowAchievementPopup(null), 1500);
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              Available for work
              <FiTrendingUp className="ml-1 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Download Success Popup */}
      <AnimatePresence>
        {showAchievementPopup === "download" && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl z-50 flex items-center gap-3"
          >
            <FiDownload className="animate-bounce text-xl" />
            <div>
              <div className="font-medium">Resume downloaded!</div>
              <div className="text-sm opacity-90">Check your downloads folder 📄</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator with enhanced design */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2"
      >
        <div
          className="flex flex-col items-center space-y-2 cursor-pointer group"
          onClick={() => {
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          <span className="text-gray-400 text-xs group-hover:text-white transition-colors">
            Explore more
          </span>
          <div className="w-6 h-10 border-2 border-gray-400/50 rounded-full flex justify-center group-hover:border-white/70 transition-colors p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

// Add CSS for ripple effect
const style = document.createElement("style");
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

  .bg-grid-white {
    background-image: linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px);
  }
`;
document.head.appendChild(style);