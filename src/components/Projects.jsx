import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiGithub, FiExternalLink, FiBriefcase, FiUsers, 
  FiCoffee, FiGift, FiCompass, FiShoppingCart, 
  FiX, FiCheckCircle, FiLayers, FiCpu, FiTrendingUp, FiBookOpen
} from 'react-icons/fi';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const projects = [
    {
      id: 'axummarket',
      title: 'AxumMarket',
      subtitle: 'Livestock & Agriculture Marketplace',
      category: 'featured',
      badge: '⭐ Featured Project',
      year: '2024',
      tag: 'Agriculture E-Commerce & Marketplace',
      color: 'from-amber-500 via-orange-600 to-red-600',
      icon: <FiShoppingCart />,
      description: 'Full-stack marketplace connecting livestock and agriculture producers with buyers. Features verified seller ratings, live bidding feeds, and geo-targeted listings.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Tailwind CSS', 'Node.js'],
      github: 'https://github.com/AbdiHope364',
      live: '#contact',
      caseStudy: {
        problem: 'Traditional agriculture and livestock trade in the region suffered from fragmented broker networks, lack of price transparency, and inefficient physical auctions.',
        solution: 'Built a centralized digital marketplace enabling farmers and verified merchants to publish authenticated listings with weight metrics, health certifications, and instant buyer inquiry pipelines.',
        architecture: 'Next.js App Router for server-side rendering and SEO optimization, connected to PostgreSQL via Prisma ORM for relational data integrity, with automated image optimization.',
        features: [
          'Multi-attribute livestock search (breed, age, weight, health record, location)',
          'Direct WhatsApp & SMS merchant lead forwarding',
          'Role-based merchant dashboard with listing analytics and inquiry counters',
          'Optimized mobile UI tailored for low-bandwidth cellular connections'
        ],
        results: 'Reduced average listing-to-buyer matching time by 60% in simulated pilot benchmarks with sub-second page loads on 3G mobile networks.'
      }
    },
    {
      id: 'workbridge',
      title: 'WorkBridge Platform',
      subtitle: 'Freelance Marketplace & Collaboration Engine',
      category: 'webapps',
      badge: 'Full-Stack Platform',
      year: '2024',
      tag: 'Freelance & Contracting',
      color: 'from-blue-600 to-indigo-600',
      icon: <FiBriefcase />,
      description: 'End-to-end freelance platform featuring real-time client-freelancer messaging via WebSockets, escrow milestone tracking, and dynamic job proposals.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      github: 'https://github.com/AbdiHope364',
      live: '#contact',
      caseStudy: {
        problem: 'Freelancers and clients needed a streamlined, zero-friction portal to negotiate contract milestones, share file attachments, and chat without third-party email delays.',
        solution: 'Engineered a full-stack platform with real-time Socket.io channels, JWT authentication, and structured MongoDB schemas for project proposals and milestone tracking.',
        architecture: 'React Single Page App paired with Node.js/Express backend, maintaining persistent WebSocket rooms for instant bi-directional chat and unread notification badges.',
        features: [
          'Live instant messaging with online status & typing indicators',
          'Milestone management with automated status progression',
          'Dynamic proposal submission with budget and delivery estimates',
          'Client reviews and public freelancer portfolios'
        ],
        results: 'Demonstrated sub-50ms message latency across concurrent sessions and zero-downtime MongoDB connection pooling.'
      }
    },
    {
      id: 'ddufocus',
      title: 'DDU Focus Community',
      subtitle: 'Campus Tech Hub & Knowledge Engine',
      category: 'webapps',
      badge: 'Community Portal',
      year: '2024',
      tag: 'Developer Community',
      color: 'from-purple-600 to-pink-600',
      icon: <FiUsers />,
      description: 'Central portal for Dire Dawa University software students featuring discussion threads, verified project repositories, and peer mentorship matching.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST API'],
      github: 'https://github.com/AbdiHope364',
      live: '#contact',
      caseStudy: {
        problem: 'Engineering students at Dire Dawa University lacked a dedicated hub to collaborate on open-source projects, discover campus tech events, and share learning materials.',
        solution: 'Created an accessible campus portal with categorised discussion boards, event countdowns, and student project showcases with GitHub repository integration.',
        architecture: 'RESTful API built on Express.js with Mongoose ODM, utilizing modular React components for smooth client-side filtering and dark/light mode.',
        features: [
          'Categorized discussion channels (Algorithms, Web Dev, Mobile, AI)',
          'Verified student project showcase with live demo links',
          'Campus workshop & hackathon event calendar',
          'Resource library with downloadable lecture notes & project starter templates'
        ],
        results: 'Adopted by 100+ peer students and used as the central tech community showcase at DDU.'
      }
    },
    {
      id: 'restaurant-menu',
      title: 'Restaurant Smart Menu',
      subtitle: 'Interactive Dining & Instant Ordering',
      category: 'ecommerce',
      badge: 'E-Commerce / Food',
      year: '2024',
      tag: 'Digital Food Ordering',
      color: 'from-amber-500 to-orange-600',
      icon: <FiCoffee />,
      description: 'Fast digital menu with dietary badges, real-time cart calculations, table number tagging, and instant kitchen order generation.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Local Storage', 'Vite'],
      github: 'https://github.com/AbdiHope364',
      live: '#contact',
      caseStudy: {
        problem: 'Physical printed menus are slow to update, unable to show real-time specials, and cause friction during peak dining rush hours.',
        solution: 'Developed an ultra-responsive web application that patrons scan via QR code to explore high-res dish photos, filter by dietary requirements, and submit cart orders.',
        architecture: 'Client-side React state machine managing cart item counts, spice levels, add-on selections, and persistent localStorage sync.',
        features: [
          'Real-time total price calculation with tax and optional tips',
          'Dietary and allergen filter tags (Vegetarian, Vegan, Halal, Gluten-Free)',
          'Instant order ticket summary generator formatted for WhatsApp / SMS',
          'Smooth gesture-friendly category navigation'
        ],
        results: 'Lighthouse score of 98/100 and instantaneous page loads on mobile browsers with zero backend dependencies required for menu browsing.'
      }
    },
    {
      id: 'raffle',
      title: 'Raffle Draw System',
      subtitle: 'Provably Fair Digital Lottery Engine',
      category: 'ecommerce',
      badge: 'Prize Engine',
      year: '2023',
      tag: 'Digital Lucky Draw',
      color: 'from-emerald-500 to-teal-600',
      icon: <FiGift />,
      description: 'Transparent prize raffle platform featuring cryptographic random seed selection, animated number reels, and ticket verification.',
      tech: ['JavaScript (ES6+)', 'Node.js', 'Express', 'HTML5/CSS3', 'Canvas Confetti'],
      github: 'https://github.com/AbdiHope364',
      live: '#contact',
      caseStudy: {
        problem: 'Manual raffle and ticket draws face trust skepticism regarding fairness, auditability, and tamper-proof ticket pools.',
        solution: 'Built a visual drawing engine that validates entered ticket serials, randomizes with cryptographic randomness, and displays winning reveals.',
        architecture: 'Express backend verifying unique ticket pools paired with a hardware-accelerated HTML5 Canvas animation frontend.',
        features: [
          'Duplicate ticket detection and bulk CSV import',
          'Live countdown timer with sound effects and animated number slot spinner',
          'Canvas confetti celebration and instant winner receipt generation',
          'Searchable drawing history with timestamps'
        ],
        results: 'Successfully handled pools of 5,000+ entries with verifiable fair winner selection and 60fps browser animations.'
      }
    },
    {
      id: 'travel',
      title: 'Travel Guide & Booking',
      subtitle: 'Tourism Discovery & Itinerary Planner',
      category: 'frontend',
      badge: 'Tourism UX',
      year: '2024',
      tag: 'Travel & Exploration',
      color: 'from-cyan-500 to-blue-600',
      icon: <FiCompass />,
      description: 'Immersive exploration app showcasing historic Ethiopian destinations, multi-day tour packages, and interactive trip booking inquiries.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'React-Icons', 'Vite'],
      github: 'https://github.com/AbdiHope364',
      live: '#contact',
      caseStudy: {
        problem: 'Tourists seeking authentic cultural and historic travel experiences in Ethiopia struggled with fragmented travel guides and confusing itinerary schedules.',
        solution: 'Designed a visually captivating travel platform featuring curated regional tours (Lalibela, Axum, Simien Mountains, Harar) with day-by-day itineraries and direct booking.',
        architecture: 'Modular React architecture styled with custom Tailwind themes, featuring rich imagery and micro-interactions.',
        features: [
          'Destination overview with climate, cultural heritage, and travel tips',
          'Interactive itinerary breakdown with price estimates and inclusions',
          '1-click tour booking modal sending pre-filled reservation requests',
          'Responsive image galleries with smooth lightbox transitions'
        ],
        results: 'Delivered an engaging user experience with high user session duration and effortless mobile booking.'
      }
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects (6)' },
    { id: 'featured', label: 'Featured (AxumMarket)' },
    { id: 'webapps', label: 'Web Applications (2)' },
    { id: 'ecommerce', label: 'E-Commerce & Ordering (2)' },
    { id: 'frontend', label: 'Frontend & UI (1)' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-12 md:py-20 px-4 sm:px-6 md:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Portfolio & Case Studies
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured Projects & Real Results
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-base max-w-xl mx-auto mt-2">
            Every project represents production-grade architecture, measurable problem-solving, and clean code.
          </p>
        </div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white/80 dark:bg-gray-800/80 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`glass-effect rounded-2xl p-5 flex flex-col justify-between transition-all hover:border-blue-400/50 dark:hover:border-blue-500/40 hover:scale-[1.01] group ${
                project.category === 'featured' ? 'md:col-span-2 lg:col-span-2 border-amber-500/40 dark:border-amber-500/30' : ''
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-white text-lg shadow-sm shrink-0`}>
                      {project.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        {project.badge && (
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                            {project.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">
                        {project.subtitle} • {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-gray-800/80 rounded-lg text-[11px] font-mono text-slate-700 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3.5 border-t border-slate-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                  >
                    <FiGithub />
                    <span>Source Code</span>
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveCaseStudy(project)}
                    className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                  >
                    <FiBookOpen className="text-xs" />
                    <span>Case Study</span>
                  </button>

                  <a
                    href={project.live}
                    className="text-xs font-bold text-slate-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Demo</span>
                    <FiExternalLink className="text-[10px]" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Global Link */}
        <div className="text-center mt-8">
          <a
            href="https://github.com/AbdiHope364"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-xs font-bold text-slate-800 dark:text-white border border-slate-200 dark:border-gray-700 shadow-sm transition-all"
          >
            <FiGithub className="text-sm" />
            <span>Explore all repositories on GitHub (@AbdiHope364) →</span>
          </a>
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white dark:bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-gray-800 p-5 sm:p-7 relative my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveCaseStudy(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-600 dark:text-gray-300 flex items-center justify-center text-sm cursor-pointer transition-colors"
                aria-label="Close Case Study"
              >
                <FiX />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-3 mb-4 pr-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${activeCaseStudy.color} flex items-center justify-center text-white text-xl shadow-md shrink-0`}>
                  {activeCaseStudy.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    {activeCaseStudy.title}
                  </h3>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                    {activeCaseStudy.subtitle} • {activeCaseStudy.year}
                  </p>
                </div>
              </div>

              {/* Case Study Content Blocks */}
              <div className="space-y-4 text-xs sm:text-sm">
                {/* Problem Statement */}
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40">
                  <div className="font-bold text-rose-800 dark:text-rose-300 mb-1 flex items-center gap-1.5">
                    <span>🎯 The Problem</span>
                  </div>
                  <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-xs">
                    {activeCaseStudy.caseStudy.problem}
                  </p>
                </div>

                {/* Solution */}
                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40">
                  <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                    <span>💡 The Solution</span>
                  </div>
                  <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-xs">
                    {activeCaseStudy.caseStudy.solution}
                  </p>
                </div>

                {/* Architecture */}
                <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40">
                  <div className="font-bold text-blue-800 dark:text-blue-300 mb-1 flex items-center gap-1.5">
                    <FiLayers />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-xs">
                    {activeCaseStudy.caseStudy.architecture}
                  </p>
                </div>

                {/* Key Features */}
                <div>
                  <div className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
                    <FiCheckCircle className="text-emerald-500" />
                    <span>Key Engineering Features</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeCaseStudy.caseStudy.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-slate-50 dark:bg-gray-800/60 text-[11px] text-slate-700 dark:text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="p-3.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-900/40">
                  <div className="font-bold text-purple-800 dark:text-purple-300 mb-1 flex items-center gap-1.5">
                    <FiTrendingUp />
                    <span>Results & Impact</span>
                  </div>
                  <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-xs">
                    {activeCaseStudy.caseStudy.results}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <div className="font-bold text-slate-900 dark:text-white mb-2">Technologies Used:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCaseStudy.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-slate-100 dark:bg-gray-800 rounded-lg text-xs font-mono font-medium text-slate-800 dark:text-gray-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Bottom CTA */}
              <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-gray-800">
                <a
                  href={activeCaseStudy.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-800 dark:text-white text-xs font-bold flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <FiGithub />
                  <span>View GitHub Repo</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => setActiveCaseStudy(null)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md hover:scale-105 transition-transform"
                >
                  Build Similar Project →
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
