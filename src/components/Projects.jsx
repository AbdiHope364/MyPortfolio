import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiGithub, FiExternalLink, FiBriefcase, FiUsers, 
  FiCoffee, FiGift, FiCompass
} from 'react-icons/fi';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 'workbridge',
      title: 'WorkBridge Platform',
      category: 'fullstack',
      year: '2024',
      tag: 'Freelance Marketplace',
      color: 'from-blue-600 to-indigo-600',
      icon: <FiBriefcase />,
      description: 'Full-stack freelance platform featuring real-time client-freelancer messaging with WebSockets, escrow milestone tracking, and dynamic job proposals.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'ddufocus',
      title: 'DDU Focus Community',
      category: 'fullstack',
      year: '2024',
      tag: 'Campus Dev Hub',
      color: 'from-purple-600 to-pink-600',
      icon: <FiUsers />,
      description: 'Central developer portal for Dire Dawa University students featuring discussion forums, shared code repositories, and event announcements.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST API'],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'restaurant-menu',
      title: 'Restaurant Smart Menu',
      category: 'frontend',
      year: '2024',
      tag: 'Interactive Dining & Order',
      color: 'from-amber-500 to-orange-600',
      icon: <FiCoffee />,
      description: 'Fast, high-converting digital dining menu with dynamic category filtering, allergen badges, visual food galleries, and instant cart calculation.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Local Storage'],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'raffle',
      title: 'Raffle Draw System',
      category: 'fullstack',
      year: '2023',
      tag: 'Provably Fair Prize Engine',
      color: 'from-emerald-500 to-teal-600',
      icon: <FiGift />,
      description: 'Transparent prize raffle engine with cryptographic randomization, live countdown timers, and animated winning draw reveals.',
      tech: ['JavaScript (ES6+)', 'Node.js', 'Express', 'HTML5/CSS3', 'Canvas Confetti'],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
    {
      id: 'travel',
      title: 'Travel Guide & Booking',
      category: 'frontend',
      year: '2024',
      tag: 'Tourism & Itineraries',
      color: 'from-cyan-500 to-blue-600',
      icon: <FiCompass />,
      description: 'Immersive travel discovery app exploring Ethiopian tourist destinations, tour package reservations, and responsive itinerary explorers.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'React-Icons', 'Vite'],
      live: '#contact',
      github: 'https://github.com/AbdiHope364'
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects (5)' },
    { id: 'fullstack', label: 'Full-Stack (3)' },
    { id: 'frontend', label: 'Frontend (2)' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-10 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Selected Works
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm max-w-md mx-auto mt-1">
            Real production applications built with clean architectures and responsive UX
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white/80 dark:bg-gray-800 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-gray-750'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-effect rounded-2xl p-5 flex flex-col justify-between transition-all hover:border-blue-400/50 dark:hover:border-blue-500/30 hover:scale-[1.01]"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-white text-base shadow-sm shrink-0`}>
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                        {project.title}
                      </h3>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                        {project.tag} • {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-gray-300 text-xs leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-slate-100 dark:bg-gray-800/80 rounded text-[10px] font-medium text-slate-600 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200/80 dark:border-gray-800">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <FiGithub />
                  <span>Code</span>
                </a>
                <a
                  href={project.live}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>Inquire / Demo</span>
                  <FiExternalLink className="text-[10px]" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal GitHub Bar */}
        <div className="text-center mt-6">
          <a
            href="https://github.com/AbdiHope364"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <FiGithub className="text-sm" />
            <span>View all repositories on GitHub (@AbdiHope364) →</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
