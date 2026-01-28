import { motion } from "framer-motion";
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
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";
import { useState } from "react";

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false);

  // COMPACT: Simplified stats
  const stats = [
    {
      value: "50+",
      label: "Projects",
      color: "text-blue-400",
    },
    {
      value: "5+",
      label: "Years Exp",
      color: "text-purple-400",
    },
    {
      value: "100%",
      label: "Satisfaction",
      color: "text-green-400",
    },
  ];

  // COMPACT: Tech stack highlights only
  const techHighlights = ["React", "Node.js", "TypeScript", "Tailwind"];

  return (
    <section
      id="home"
      className="min-h-[80vh] md:min-h-screen flex items-center px-4 py-6 md:py-8 lg:py-12 relative"
    >
      {/* Simplified background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 lg:gap-12 relative z-10">
        {/* LEFT SECTION: Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full lg:w-1/2 space-y-3 md:space-y-4"
        >
          {/* Greeting */}
          <motion.div>
            <h3 className="text-sm md:text-base text-gray-300 font-medium">
              Hello there! 👋
            </h3>
          </motion.div>

          {/* Name Section - COMPACT */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              <span className="text-white">Abdi</span>
              <span className="text-blue-400 ml-2">Abiot</span>
            </h1>
            
            {/* Role */}
            <h2 className="text-lg sm:text-xl md:text-2xl text-gray-300">
              Full Stack Developer
            </h2>
          </div>

          {/* COMPACT: Description */}
          <div className="pt-1">
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              I build <span className="text-blue-400 font-medium">scalable web applications</span> with modern technologies. 
              Transforming ideas into high-performance digital solutions.
            </p>
            
            {/* Tech Highlights */}
            <div className="flex flex-wrap gap-2 mt-3">
              {techHighlights.map((tech, i) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-gray-800/40 rounded text-xs text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* COMPACT: Stats */}
          <div className="grid grid-cols-3 gap-2 md:gap-3 pt-2">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="glass-effect rounded-lg p-2 md:p-3 text-center border border-gray-700/30"
              >
                <div className={`text-lg md:text-xl font-bold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* COMPACT: CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2 md:pt-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              <FiMail />
              Let's Talk
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 bg-gray-800/50 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 border border-gray-700/50"
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/resume.pdf";
                link.download = "Abdi_Abiot_Resume.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
            >
              <FiDownload />
              Download CV
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT SECTION: Profile Picture - COMPACT for mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end pt-4 lg:pt-0"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80">
              {/* Floating Elements - Reduced for mobile */}
              {[0, 1].map((index) => (
                <motion.div
                  key={index}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3 + index,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${
                    index === 0 ? "top-2 -left-2" : "-bottom-2 -right-2"
                  } w-8 h-8 md:w-10 md:h-10 bg-gray-900/80 backdrop-blur-lg rounded-full border border-white/20 flex items-center justify-center z-20`}
                >
                  {index === 0 ? <FiStar className="text-yellow-400" /> : <FiCode className="text-blue-400" />}
                </motion.div>
              ))}

              {/* Image Container */}
              <motion.div
                animate={{
                  scale: isHovering ? 1.05 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-br from-blue-500 to-purple-500 p-1"
              >
                <motion.img
                  src="/Hope.jpg"
                  alt="Abdi Abiot"
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";
                  }}
                />

                {/* Interactive Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovering ? 0.9 : 0 }}
                  className="absolute inset-0 bg-gradient-to-br from-blue-600/40 to-purple-600/40 flex items-center justify-center"
                >
                  <div className="text-white text-center p-2">
                    <div className="text-sm font-bold">👋 Hi there!</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-lg" />
            </div>

            {/* Availability Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="absolute -bottom-2 -left-2 md:-bottom-3 md:-left-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-3 py-1.5 md:px-4 md:py-2 rounded-full flex items-center gap-1 z-10 shadow-lg"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="hidden sm:inline">Available</span>
              <span className="sm:hidden">Open</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator - Simplified for mobile */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-2 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center">
          <div className="w-5 h-8 border border-gray-400/50 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full" />
          </div>
        </div>
      </motion.div>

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

export default Hero;