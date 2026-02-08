import { motion } from "framer-motion";
import {
  FiDownload,
  FiMail,
  FiStar,
  FiCode,
  FiExternalLink,
  FiChevronRight,
  FiAward,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { useState } from "react";

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isCvHovering, setIsCvHovering] = useState(false);
  const [isTalking, setIsTalking] = useState(false);

  // COMPACT: Simplified stats
  const stats = [
    {
      value: "5+",
      label: "Projects",
      color: "text-blue-400",
      icon: <FiCode className="text-sm" />,
    },
    {
      value: "1+",
      label: "Years Exp",
      color: "text-purple-400",
      icon: <FiTrendingUp className="text-sm" />,
    },
    {
      value: "70%",
      label: "Satisfaction",
      color: "text-green-400",
      icon: <FiStar className="text-sm" />,
    },
  ];

  // COMPACT: Tech stack highlights only
  const techHighlights = ["React", "Node.js", "TypeScript", "Tailwind", "Next.js", "MongoDB","MySQL","Java","C++"];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-4 py-6 md:py-8 lg:py-12 relative overflow-hidden"
      style={{
        paddingTop: 'calc(4rem + 1px)', // Account for header height
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl"
        />
        
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            style={{
              left: `${10 + i * 10}%`,
              top: `${20 + i * 8}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 lg:gap-12 relative z-10">
        {/* LEFT SECTION: Content with horizontal name */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full lg:w-1/2 space-y-4 md:space-y-6"
        >
          {/* Animated Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xl"
              >
                👋
              </motion.div>
              <h3 className="text-sm md:text-base text-gray-300 font-medium">
                Hello there! I'm
              </h3>
            </div>
          </motion.div>

          {/* HORIZONTAL Name Section */}
          <div className="space-y-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-baseline gap-2"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                Abdi
              </h1>
              <motion.span 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-400"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(59, 130, 246, 0)",
                    "0 0 20px rgba(59, 130, 246, 0.5)",
                    "0 0 0px rgba(59, 130, 246, 0)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Abiot
              </motion.span>
            </motion.div>
            
            {/* Role with animated underline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative inline-block pt-2"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-300">
                Frontend Developer
              </h2>
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </motion.div>
          </div>

          {/* COMPACT: Description with staggered animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-4"
          >
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              I build{" "}
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="inline-block text-blue-400 font-medium bg-blue-500/10 px-2 py-0.5 rounded-lg"
              >
                scalable web applications
              </motion.span>{" "}
              with modern technologies. Transforming ideas into high-performance digital solutions.
            </p>
            
            {/* Tech Highlights with hover effects */}
            <motion.div 
              className="flex flex-wrap gap-3 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {techHighlights.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -3,
                    boxShadow: "0 8px 20px rgba(59, 130, 246, 0.3)"
                  }}
                  className="px-4 py-2 bg-gray-800/50 rounded-xl text-sm text-gray-300 border border-gray-700/50 cursor-pointer hover:bg-blue-500/10 hover:text-blue-300 transition-all"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* COMPACT: Animated Stats */}
          <motion.div 
            className="grid grid-cols-3 gap-4 pt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="glass-effect rounded-xl p-4 text-center border border-gray-700/30 hover:border-blue-500/30 cursor-pointer group"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`${stat.color}`}
                  >
                    {stat.icon}
                  </motion.div>
                  <div className={`text-xl md:text-2xl font-bold ${stat.color} group-hover:scale-110 transition-transform`}>
                    {stat.value}
                  </div>
                </div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced CTA Buttons with more animations */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {/* Let's Talk Button */}
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setIsTalking(true)}
              onHoverEnd={() => setIsTalking(false)}
              className="relative px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-base font-medium flex items-center justify-center gap-2 overflow-hidden group"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  // Account for header height when scrolling
                  const headerHeight = 64; // Default header height
                  window.scrollTo({
                    top: contactSection.offsetTop - headerHeight,
                    behavior: 'smooth'
                  });
                }
              }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                initial={{ x: "-100%" }}
                animate={{ x: isTalking ? "100%" : "-100%" }}
                transition={{ duration: 0.6 }}
              />
              <div className="relative z-10 flex items-center gap-3">
                <FiMail className="text-lg" />
                Let's Talk
                <motion.div
                  animate={{ x: isTalking ? [0, 5, 0] : 0 }}
                  transition={{ duration: 0.5, repeat: isTalking ? Infinity : 0 }}
                >
                  <FiChevronRight className="text-lg" />
                </motion.div>
              </div>
              {/* Ripple effect */}
              <motion.div
                className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10"
                initial={false}
                animate={{ scale: isTalking ? [0, 2] : 0 }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>

            {/* Enhanced Download CV Button */}
            <motion.button
              onHoverStart={() => setIsCvHovering(true)}
              onHoverEnd={() => setIsCvHovering(false)}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(139, 92, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl text-base font-medium flex items-center justify-center gap-2 overflow-hidden group download-btn"
              onClick={() => {
                // Simulate download with animation
                const link = document.createElement("a");
                link.href = "/resume.pdf";
                link.download = "Abdi_Abiot_Resume.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Add download animation
                const button = document.querySelector('.download-btn');
                if (button) {
                  button.classList.add('downloaded');
                  setTimeout(() => {
                    button.classList.remove('downloaded');
                  }, 2000);
                }
              }}
            >
              {/* Download progress animation */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20"
                initial={{ width: 0 }}
                animate={{ width: isCvHovering ? "100%" : 0 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Animated download icon */}
              <motion.div
                animate={{
                  y: isCvHovering ? [-2, 2, -2] : 0,
                  rotate: isCvHovering ? 360 : 0
                }}
                transition={{
                  y: { duration: 0.5, repeat: isCvHovering ? Infinity : 0 },
                  rotate: { duration: 0.5 }
                }}
              >
                <FiDownload className="text-lg" />
              </motion.div>
              
              <span className="relative z-10">Download CV</span>
              
              {/* Animated file icon */}
              <motion.div
                className="absolute -right-4 opacity-0 group-hover:opacity-100"
                animate={{ 
                  x: isCvHovering ? [0, 20, 0] : 0,
                  opacity: isCvHovering ? [0, 1, 0] : 0
                }}
                transition={{ duration: 1, repeat: isCvHovering ? Infinity : 0 }}
              >
                <FiExternalLink className="text-sm" />
              </motion.div>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* RIGHT SECTION: Profile Picture - Now side by side with content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ 
            duration: 0.7,
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end pt-6 lg:pt-0"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
              {/* Floating Elements */}
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0, rotate: 0 }}
                  animate={{
                    y: [0, -15, 0],
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    y: {
                      duration: 3 + index,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    rotate: {
                      duration: 10 + index * 2,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className={`absolute ${
                    index === 0 ? "top-2 -left-2" :
                    index === 1 ? "-bottom-2 -right-2" :
                    "top-1/2 -right-8 transform -translate-y-1/2"
                  } w-10 h-10 md:w-12 md:h-12 bg-gray-900/90 backdrop-blur-lg rounded-full border border-white/20 flex items-center justify-center z-20 shadow-xl`}
                >
                  {index === 0 ? <FiStar className="text-yellow-400 text-lg" /> :
                   index === 1 ? <FiCode className="text-blue-400 text-lg" /> :
                   <FiAward className="text-purple-400 text-lg" />}
                </motion.div>
              ))}

              {/* Image Container with enhanced hover */}
              <motion.div
                animate={{
                  scale: isHovering ? 1.05 : 1,
                  rotate: isHovering ? 1 : 0,
                }}
                transition={{ 
                  duration: 0.4,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                className="relative w-full h-full rounded-full overflow-hidden border-[4px] border-transparent bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 group cursor-pointer"
              >
                {/* Animated gradient border */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1"
                  animate={{
                    rotate: isHovering ? 360 : 0,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                
                <motion.img
                  src="/Hope.jpg"
                  alt="Abdi Abiot"
                  className="relative w-full h-full object-cover rounded-full z-10"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Interactive Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovering ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-blue-600/60 via-transparent to-purple-600/60 flex items-center justify-center z-20"
                >
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: isHovering ? 0 : 20, opacity: isHovering ? 1 : 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-center p-4"
                  >
                    <div className="text-lg font-bold mb-1">Hello! 👋</div>
                    <div className="text-sm opacity-90">Ready to build amazing things</div>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Enhanced Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 blur-xl"
                animate={{
                  scale: isHovering ? [1, 1.1, 1] : 1,
                  opacity: isHovering ? [0.3, 0.5, 0.3] : 0.2,
                }}
                transition={{
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                  },
                  opacity: {
                    duration: 2,
                    repeat: Infinity,
                  },
                }}
              />
              
              {/* Pulsing rings */}
              {[...Array(2)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border-2 border-blue-400/30"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>

            {/* Enhanced Availability Badge */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 z-10 shadow-xl cursor-pointer"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="relative flex h-2 w-2"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </motion.span>
              <span className="text-sm">Available</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center cursor-pointer"
          onClick={() => {
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              // Account for header height when scrolling
              const headerHeight = 64;
              window.scrollTo({
                top: aboutSection.offsetTop - headerHeight,
                behavior: 'smooth'
              });
            }
          }}
        >
          <div className="text-xs text-gray-400 mb-2">Scroll to explore</div>
          <div className="w-6 h-10 border-2 border-gray-400/30 rounded-full flex justify-center p-1 hover:border-blue-400 transition-colors">
            <motion.div
              className="w-1 h-3 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        .glass-effect {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        
        .download-btn.downloaded::after {
          content: '✓ Downloaded!';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: green;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.75rem;
          animation: fadeOut 2s forwards;
        }
        
        @keyframes fadeOut {
          0% { opacity: 1; }
          70% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;