import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiGithub, FiExternalLink, FiSearch, FiLayers, FiCode, 
  FiStar, FiCheck, FiCoffee, FiGift, FiBriefcase, FiUsers, FiCompass,
  FiChevronRight, FiMaximize2, FiX, FiActivity
} from 'react-icons/fi';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);
  const [previewModalProject, setPreviewModalProject] = useState(null);

  const projects = [
    {
      id: 'workbridge',
      title: 'WorkBridge Platform',
      category: 'fullstack',
      year: '2024',
      impact: 'Freelance & Employment Hub',
      color: 'from-blue-600 to-indigo-600',
      icon: <FiBriefcase />,
      description: 'Full-stack platform connecting local freelancers and businesses with real-time job posting, direct messaging via WebSockets, and escrow payment workflows.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS', 'JWT'],
      metrics: {
        'Users / Month': '500+',
        'Chat Latency': '<50ms',
        'Architecture': 'REST + WS',
        'Security': 'JWT + Bcrypt'
      },
      achievements: [
        'Implemented bidirectional real-time messaging with typing indicators using Socket.io.',
        'Engineered responsive applicant dashboard with job status filtering and proposal submission.',
        'Integrated role-based access control (Client vs Freelancer) with protected API routes.'
      ],
      challenges: [
        'Prevented race conditions during concurrent proposal updates via optimistic locking.',
        'Optimized MongoDB aggregate queries for fast full-text job search and location radius matching.'
      ],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'ddufocus',
      title: 'DDU Focus Community',
      category: 'fullstack',
      year: '2023 - 2024',
      impact: 'Campus Tech Ecosystem',
      color: 'from-purple-600 to-pink-600',
      icon: <FiUsers />,
      description: 'An interactive hub for Dire Dawa University tech students featuring student profiles, coding resource hubs, categorized discussion forums, and university hackathon announcements.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST API'],
      metrics: {
        'Active Students': '300+',
        'Study Resources': '150+',
        'Discussion Threads': '80+',
        'Load Time': '0.8s'
      },
      achievements: [
        'Built full CRUD discussion boards with rich text markdown formatting and upvoting systems.',
        'Created centralized academic repository where students can share code samples and lecture notes.',
        'Crafted smooth mobile-first interface optimized for varying campus Wi-Fi bandwidths.'
      ],
      challenges: [
        'Designed lightweight image compression before Cloudinary upload to save user mobile data.',
        'Structured modular MongoDB schemas for discussions, nested comments, and user reputation.'
      ],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'restaurant-menu',
      title: 'Restaurant Interactive Menu',
      category: 'frontend',
      year: '2024',
      impact: 'Smart Dining & Ordering',
      color: 'from-amber-500 to-orange-600',
      icon: <FiCoffee />,
      description: 'A lightning-fast, high-converting digital dining menu with dynamic category filtering, allergen tags, visual food galleries, and instant local storage cart calculation.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Local Storage', 'Responsive UI'],
      metrics: {
        'Lighthouse Score': '99/100',
        'Menu Items': '60+',
        'Ordering Time': '<2 min',
        'Mobile Ready': '100%'
      },
      achievements: [
        'Designed interactive visual menu cards with custom dietary filters (Vegan, Gluten-Free, Chef Specials).',
        'Built persistent cart state with animated drawer preview and automatic tax/total calculation.',
        'Implemented zero-layout-shift image loading with smooth skeleton placeholders.'
      ],
      challenges: [
        'Achieved sub-second initial load on low-end smartphones with optimized assets.',
        'Delivered seamless touch gesture navigation for horizontal food category scrolling.'
      ],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'raffle',
      title: 'Raffle Draw System',
      category: 'fullstack',
      year: '2023',
      impact: 'Provably Fair Prize Engine',
      color: 'from-emerald-500 to-teal-600',
      icon: <FiGift />,
      description: 'A transparent digital raffle and lucky draw system featuring cryptographic randomization, ticket tracking, countdown timers, and animated winning draw reveals.',
      tech: ['JavaScript (ES6+)', 'Node.js', 'Express', 'HTML5/CSS3', 'Canvas Confetti'],
      metrics: {
        'Random Algorithm': 'CSPRNG',
        'Draw Speed': 'Instant',
        'Ticket Range': '10,000+',
        'UI Animations': '60 FPS'
      },
      achievements: [
        'Engineered provably fair random selection algorithm with immutable audit logs.',
        'Built animated wheel / lottery ticket reveal sequences with Canvas celebratory confetti.',
        'Designed administrative control dashboard for ticket batch creation and winner verification.'
      ],
      challenges: [
        'Prevented duplicate ticket issuance during concurrent draw requests.',
        'Maintained smooth 60fps animations across all screen sizes.'
      ],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'travel',
      title: 'Travel Guide & Booking',
      category: 'frontend',
      year: '2024',
      impact: 'Tourism Itinerary Explorer',
      color: 'from-cyan-500 to-blue-600',
      icon: <FiCompass />,
      description: 'An immersive travel discovery web application showcasing Ethiopian and East African tourist destinations, interactive tour package booking, and customer review showcases.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Lucide/React-Icons', 'Vite'],
      metrics: {
        'Destinations': '20+',
        'Interactive Maps': 'Integrated',
        'User Ratings': '4.9/5',
        'Page Speed': '0.7s'
      },
      achievements: [
        'Built dynamic destination exploration with filterable tags by climate, activity, and price range.',
        'Created interactive step-by-step itinerary reservation wizard with instant price breakdowns.',
        'Designed ambient photo carousels highlighting cultural landmarks and natural attractions.'
      ],
      challenges: [
        'Optimized heavy high-resolution imagery using modern responsive image srcset formats.',
        'Constructed fluid interactive transitions between destination list and detail views.'
      ],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
  ];

  // Search and filter logic
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-12 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Showcase & Case Studies
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-2">
            Real production applications with clean architectures, responsive design, and real-time capabilities
          </p>
        </div>

        {/* Interactive Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                    : 'bg-white/80 dark:bg-gray-800 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-gray-750'
                }`}
              >
                {cat.label} ({cat.id === 'all' ? projects.length : projects.filter(p => p.category === cat.id).length})
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech or title (e.g. React)..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <FiX />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group"
              >
                <div
                  className={`glass-effect rounded-2xl overflow-hidden cursor-pointer h-full transition-all duration-300 hover:scale-[1.01] hover:border-blue-400/50 dark:hover:border-blue-500/30 ${
                    activeProject === project.id ? 'ring-2 ring-blue-500/40 shadow-xl' : ''
                  }`}
                  onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
                >
                  {/* Project Top Bar */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-white text-lg shadow-md shrink-0`}>
                          {project.icon}
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">{project.title}</h3>
                          <p className="text-slate-500 dark:text-gray-400 text-xs mt-0.5">{project.year} • {project.impact}</p>
                        </div>
                      </div>
                      <div className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-gray-800 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-gray-700 shrink-0">
                        {project.category === 'fullstack' ? 'Full-Stack' : 'Frontend'}
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-gray-800/80 rounded-md text-xs font-medium text-slate-700 dark:text-gray-300 border border-slate-200/70 dark:border-gray-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div 
                          key={key}
                          className="bg-slate-50/80 dark:bg-gray-800/40 rounded-xl p-2 text-center border border-slate-200/60 dark:border-gray-750"
                        >
                          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{value}</div>
                          <div className="text-[9px] sm:text-[10px] text-slate-500 dark:text-gray-400 uppercase font-semibold">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Actions Bar */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-gray-800 flex items-center justify-center text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 border border-slate-200/70 dark:border-gray-700 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                          title="View Repository on GitHub"
                        >
                          <FiGithub className="text-base" />
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewModalProject(project);
                          }}
                          className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${project.color} flex items-center gap-1.5 text-xs font-semibold text-white shadow-sm hover:opacity-90 transition-opacity cursor-pointer`}
                          title="Preview Details & Architecture"
                        >
                          <FiMaximize2 className="text-xs" />
                          <span>Deep Dive</span>
                        </button>
                      </div>
                      
                      <button
                        type="button"
                        className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveProject(activeProject === project.id ? null : project.id);
                        }}
                      >
                        <span>{activeProject === project.id ? 'Hide Details' : 'Key Features'}</span>
                        <FiChevronRight className={`transition-transform duration-300 ${
                          activeProject === project.id ? 'rotate-90' : ''
                        }`} />
                      </button>
                    </div>
                  </div>

                  {/* Expandable Feature Accordion */}
                  <AnimatePresence>
                    {activeProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-slate-200 dark:border-gray-800 overflow-hidden bg-slate-50/60 dark:bg-gray-900/40"
                      >
                        <div className="p-5 sm:p-6 space-y-4">
                          <div>
                            <h4 className="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">
                              <FiStar className="text-yellow-500" />
                              Key Deliverables & Functionality
                            </h4>
                            <ul className="space-y-1.5 text-xs">
                              {project.achievements.map((item, i) => (
                                <li key={i} className="text-slate-600 dark:text-gray-300 flex items-start gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">
                              <FiCode className="text-blue-500" />
                              Technical Challenges Solved
                            </h4>
                            <ul className="space-y-1.5 text-xs">
                              {project.challenges.map((item, i) => (
                                <li key={i} className="text-slate-600 dark:text-gray-300 flex items-start gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 glass-effect rounded-2xl p-8 max-w-md mx-auto">
            <p className="text-slate-600 dark:text-gray-400 text-sm mb-3">
              No projects found matching "<strong>{searchQuery}</strong>"
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* GitHub Repository CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base mb-4 font-medium">
            Explore all open source code, repositories, and commits
          </p>
          <a
            href="https://github.com/AbdiHope364"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-7 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 hover:scale-105"
          >
            <FiGithub className="text-lg" />
            <span>View All Repositories on GitHub</span>
          </a>
        </motion.div>
      </div>

      {/* Simulated Browser Deep Dive Modal */}
      <AnimatePresence>
        {previewModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="bg-slate-100 dark:bg-slate-950 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                  <span className="ml-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {previewModalProject.title} — System Overview
                  </span>
                </div>
                <button
                  onClick={() => setPreviewModalProject(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <FiX className="text-lg" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${previewModalProject.color} flex items-center justify-center text-white text-xl shadow-md`}>
                    {previewModalProject.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {previewModalProject.title}
                    </h3>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                      {previewModalProject.impact} • {previewModalProject.year}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                  {previewModalProject.description}
                </p>

                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                    Technologies & Libraries
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {previewModalProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievements List */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                    Implementation Highlights
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {previewModalProject.achievements.map((item, i) => (
                      <li key={i} className="text-slate-600 dark:text-gray-300 flex items-start gap-2">
                        <FiCheck className="text-emerald-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal Footer Links */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                  <a
                    href={previewModalProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5"
                  >
                    <FiGithub />
                    <span>View Repository</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setPreviewModalProject(null)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs flex items-center gap-1.5"
                  >
                    <span>Inquire About Project</span>
                    <FiExternalLink />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
