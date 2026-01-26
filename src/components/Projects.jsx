import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar, FiEye, FiCode, FiLayers, FiZap, FiFilter, FiChevronRight, FiPlay, FiPause, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [focusedElement, setFocusedElement] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const containerRef = useRef(null);

  // Auto-rotate projects
  useEffect(() => {
    if (!isPlaying || !containerRef.current) return;

    const interval = setInterval(() => {
      setActiveProject(prev => {
        if (prev === null) return 0;
        return (prev + 1) % projects.length;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const categories = ['all', 'web', 'mobile', 'fullstack', 'ai'];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Store',
      description: 'Online shopping platform with payment processing',
      detailedDescription: 'A full-featured e-commerce platform with user authentication, product management, shopping cart, and Stripe payment integration. Includes admin dashboard for inventory management.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2023',
      status: 'completed',
      features: ['User Authentication', 'Payment Processing', 'Admin Dashboard', 'Product Reviews', 'Order Tracking'],
      stats: { users: '5k+', revenue: '$50k+', rating: '4.8' },
      color: 'from-blue-500 to-cyan-500',
      accentColor: 'bg-blue-500',
      icon: '🛒'
    },
    {
      id: 2,
      title: 'Task Manager',
      description: 'Productivity app with real-time collaboration',
      detailedDescription: 'A collaborative task management application with real-time updates, team workspaces, file attachments, and deadline tracking. Built with Next.js and WebSockets.',
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Socket.io', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2024',
      status: 'live',
      features: ['Real-time Updates', 'Team Collaboration', 'File Attachments', 'Calendar View', 'Progress Tracking'],
      stats: { teams: '200+', tasks: '10k+', rating: '4.9' },
      color: 'from-purple-500 to-pink-500',
      accentColor: 'bg-purple-500',
      icon: '📋'
    },
    {
      id: 3,
      title: 'AI Content Tool',
      description: 'AI-powered content generation platform',
      detailedDescription: 'Advanced AI content generation platform using GPT-4 with features like content optimization, plagiarism checking, tone analysis, and multi-language support.',
      tech: ['React', 'OpenAI', 'Express', 'Redis', 'AWS'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#',
      category: 'ai',
      year: '2024',
      status: 'beta',
      features: ['AI Writing', 'Content Optimization', 'Plagiarism Check', 'Tone Analysis', 'Multi-language'],
      stats: { users: '2k+', content: '50k+', rating: '4.7' },
      color: 'from-green-500 to-emerald-500',
      accentColor: 'bg-green-500',
      icon: '🤖'
    },
    {
      id: 4,
      title: 'Fitness Tracker',
      description: 'Mobile app for workout tracking and planning',
      detailedDescription: 'Cross-platform fitness tracking application with workout plans, progress analytics, social features, and integration with wearables.',
      tech: ['React Native', 'Firebase', 'GraphQL', 'Apple Health', 'Google Fit'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#',
      category: 'mobile',
      year: '2023',
      status: 'completed',
      features: ['Workout Plans', 'Progress Tracking', 'Social Feed', 'Wearable Sync', 'Nutrition Log'],
      stats: { downloads: '10k+', workouts: '100k+', rating: '4.8' },
      color: 'from-orange-500 to-red-500',
      accentColor: 'bg-orange-500',
      icon: '💪'
    },
    {
      id: 5,
      title: 'Travel Planner',
      description: 'Intelligent travel itinerary generator',
      detailedDescription: 'AI-powered travel planning platform that creates personalized itineraries based on preferences, budget, and interests with real-time flight and hotel data.',
      tech: ['Vue.js', 'Python', 'Django', 'Google Maps', 'Weather API'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#',
      category: 'fullstack',
      year: '2023',
      status: 'live',
      features: ['AI Itineraries', 'Real-time Prices', 'Weather Integration', 'Local Guides', 'Trip Sharing'],
      stats: { trips: '5k+', countries: '50+', rating: '4.9' },
      color: 'from-indigo-500 to-blue-500',
      accentColor: 'bg-indigo-500',
      icon: '✈️'
    },
    {
      id: 6,
      title: 'Crypto Dashboard',
      description: 'Real-time cryptocurrency portfolio tracker',
      detailedDescription: 'Comprehensive cryptocurrency dashboard with real-time market data, portfolio tracking, price alerts, and trading insights.',
      tech: ['React', 'WebSocket', 'Chart.js', 'Binance API', 'JWT'],
      image: 'https://images.unsplash.com/photo-1620336655055-bd87c7d1d81a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2024',
      status: 'live',
      features: ['Real-time Data', 'Portfolio Tracking', 'Price Alerts', 'Market Analysis', 'Multi-exchange'],
      stats: { users: '15k+', assets: '100+', rating: '4.6' },
      color: 'from-yellow-500 to-orange-500',
      accentColor: 'bg-yellow-500',
      icon: '💰'
    },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const stats = [
    { label: 'Projects', value: '50+', icon: '🚀' },
    { label: 'Happy Clients', value: '30+', icon: '😊' },
    { label: 'Years Experience', value: '5+', icon: '⏳' },
    { label: 'Tech Stack', value: '20+', icon: '🧩' },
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

  const handleProjectClick = (projectId) => {
    setActiveProject(activeProject === projectId ? null : projectId);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleImageClick = (imageUrl, e) => {
    e.stopPropagation();
    setActiveImage(activeImage === imageUrl ? null : imageUrl);
  };

  return (
    <section id="projects" className="py-8 md:py-16 px-4 relative overflow-hidden">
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

      <div className="max-w-7xl mx-auto relative z-10" ref={containerRef}>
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
              Projects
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
            Showcase of my recent work and{' '}
            <span className="text-blue-400 font-medium">technical implementations</span>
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

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-12 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                type="button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileFocus={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                onFocus={() => handleFocus(`category-${category}`)}
                onBlur={handleBlur}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                } ${
                  focusedElement === `category-${category}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                }`}
                tabIndex={0}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileFocus={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              onFocus={() => handleFocus('play-control')}
              onBlur={handleBlur}
              className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              tabIndex={0}
              aria-label={isPlaying ? "Pause auto-play" : "Play auto-play"}
            >
              {isPlaying ? <FiPause /> : <FiPlay />}
            </motion.button>
            
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileFocus={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleExpand}
              onFocus={() => handleFocus('expand-control')}
              onBlur={handleBlur}
              className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              tabIndex={0}
              aria-label={isExpanded ? "Compact view" : "Expanded view"}
            >
              {isExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
            </motion.button>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className={`grid ${isExpanded ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'} gap-4 md:gap-6`}>
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              data-interactive="true"
              data-id={`project-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileFocus={{ scale: 1.02, y: -4 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onFocus={() => handleFocus(`project-${project.id}`)}
              onBlur={handleBlur}
              onClick={() => handleProjectClick(project.id)}
              className={`glass-effect rounded-2xl overflow-hidden backdrop-blur-sm border border-gray-700/30 relative group cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                focusedElement === `project-${project.id}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              } ${
                activeProject === project.id ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              }`}
              tabIndex={0}
              style={{ outline: 'none' }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 md:h-56 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
                  hoveredProject === project.id || focusedElement === `project-${project.id}` ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${project.accentColor}/20 backdrop-blur-sm border ${project.accentColor}/30`}>
                      {project.status}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className="text-2xl">{project.icon}</span>
                    <span className="text-sm text-gray-300">{project.year}</span>
                  </div>
                </div>

                {/* Zoom Button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileFocus={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleImageClick(project.image, e)}
                  onFocus={() => handleFocus(`project-image-${project.id}`)}
                  onBlur={handleBlur}
                  className={`absolute top-4 left-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 ${
                    activeImage === project.image ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  tabIndex={0}
                  aria-label="Zoom image"
                >
                  <FiMaximize2 />
                </motion.button>
              </div>

              {/* Project Content */}
              <div className="p-4 md:p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-1 flex items-center gap-2">
                      {project.title}
                      <motion.span
                        animate={{ rotate: hoveredProject === project.id ? 360 : 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-lg"
                      >
                        {project.icon}
                      </motion.span>
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base">{project.description}</p>
                  </div>
                  <motion.div
                    animate={{ scale: hoveredProject === project.id || focusedElement === `project-${project.id}` ? 1.1 : 1 }}
                    className={`w-3 h-3 rounded-full ${project.accentColor} ${activeProject === project.id ? 'animate-pulse' : ''}`}
                  />
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="px-3 py-1 bg-gray-800/50 rounded text-xs hover:bg-gray-700/50 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center p-2 bg-gray-800/30 rounded">
                      <div className="text-lg font-bold">{value}</div>
                      <div className="text-xs text-gray-400 capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Project Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileFocus={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onFocus={() => handleFocus(`github-${project.id}`)}
                      onBlur={handleBlur}
                      className={`w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-300 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                        focusedElement === `github-${project.id}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                      }`}
                      tabIndex={0}
                      aria-label="View source code"
                    >
                      <FiGithub />
                    </motion.a>
                    
                    <motion.a
                      href={project.live}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileFocus={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onFocus={() => handleFocus(`live-${project.id}`)}
                      onBlur={handleBlur}
                      className={`w-10 h-10 rounded-full bg-gradient-to-r ${project.color} flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 ${
                        focusedElement === `live-${project.id}` ? 'ring-2 ring-white ring-opacity-50' : ''
                      }`}
                      tabIndex={0}
                      aria-label="View live demo"
                    >
                      <FiExternalLink />
                    </motion.a>
                  </div>
                  
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05, x: 2 }}
                    whileFocus={{ scale: 1.05, x: 2 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-sm text-gray-400 hover:text-white flex items-center gap-1 focus:outline-none focus:text-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProjectClick(project.id);
                    }}
                    onFocus={() => handleFocus(`details-${project.id}`)}
                    onBlur={handleBlur}
                    tabIndex={0}
                    aria-label={activeProject === project.id ? "Hide details" : "Show details"}
                  >
                    {activeProject === project.id ? 'Less' : 'More'} details
                    <motion.span
                      animate={{ rotate: activeProject === project.id ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiChevronRight />
                    </motion.span>
                  </motion.button>
                </div>

                {/* Detailed Information */}
                <AnimatePresence>
                  {activeProject === project.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="pt-4 border-t border-gray-700/30">
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                          <FiLayers className="text-blue-400" />
                          Project Details
                        </h4>
                        <p className="text-gray-400 text-sm mb-4">
                          {project.detailedDescription}
                        </p>
                        
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                          <FiZap className="text-yellow-500" />
                          Key Features
                        </h4>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {project.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                              <FiStar className="text-green-500 text-xs" />
                              <span className="text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 text-center"
        >
          <div className="glass-effect rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/30">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 flex items-center justify-center gap-3">
              <FiCode className="text-blue-400" />
              Want to See More?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              I have many more projects in my portfolio. Let's discuss how I can help bring your ideas to life!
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
              <span className="relative z-10">Discuss a Project</span>
              <FiChevronRight className="relative z-10" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setActiveImage(null)}
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={activeImage}
              alt="Project preview"
              className="max-w-full max-h-full rounded-lg shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 p-2"
              aria-label="Close image"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;