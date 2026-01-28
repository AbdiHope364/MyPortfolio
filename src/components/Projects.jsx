import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar, FiChevronRight, FiTrendingUp } from 'react-icons/fi';
import { useState } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Shopping platform with payment processing',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2023',
      impact: 'Increased conversion by 40%',
      metrics: { revenue: '$50k+', users: '5k+' },
      color: 'from-blue-500 to-cyan-500',
      achievements: [
        'Scalable for 10k+ daily users',
        'Reduced loading time by 60%',
        'Secure payment processing'
      ]
    },
    {
      id: 2,
      title: 'AI Content Generator',
      description: 'GPT-4 for content creation',
      tech: ['React', 'OpenAI', 'Express', 'AWS'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'ai',
      year: '2024',
      impact: 'Reduced creation time by 70%',
      metrics: { users: '2k+', content: '50k+' },
      color: 'from-green-500 to-emerald-500',
      achievements: [
        'Multi-language generation',
        'Real-time plagiarism checking',
        'Brand tone analysis'
      ]
    },
    {
      id: 3,
      title: 'Fitness Tracker App',
      description: 'Mobile app for workout tracking',
      tech: ['React Native', 'Firebase', 'GraphQL'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'mobile',
      year: '2023',
      impact: '10k+ downloads, 4.8 rating',
      metrics: { downloads: '10k+', workouts: '100k+' },
      color: 'from-orange-500 to-red-500',
      achievements: [
        'Cross-platform compatibility',
        'Wearable integration',
        'Social sharing features'
      ]
    },
    {
      id: 4,
      title: 'Crypto Dashboard',
      description: 'Real-time portfolio tracker',
      tech: ['React', 'WebSocket', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1620336655055-bd87c7d1d81a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2024',
      impact: '15k+ active users',
      metrics: { users: '15k+', assets: '100+' },
      color: 'from-yellow-500 to-orange-500',
      achievements: [
        'Real-time price updates',
        'Portfolio analytics',
        'Multi-exchange integration'
      ]
    },
    {
      id: 5,
      title: 'Travel Planner AI',
      description: 'Intelligent itinerary generator',
      tech: ['Vue.js', 'Python', 'Django'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'ai',
      year: '2023',
      impact: '5k+ personalized trips',
      metrics: { trips: '5k+', countries: '50+' },
      color: 'from-purple-500 to-pink-500',
      achievements: [
        'AI itinerary generation',
        'Real-time flight/hotel data',
        'Weather integration'
      ]
    },
    {
      id: 6,
      title: 'Task Management',
      description: 'Team collaboration platform',
      tech: ['Next.js', 'TypeScript', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2024',
      impact: '200+ teams onboarded',
      metrics: { teams: '200+', tasks: '10k+' },
      color: 'from-indigo-500 to-blue-500',
      achievements: [
        'Real-time collaboration',
        'File attachment support',
        'Calendar integration'
      ]
    },
    {
      id: 7,
      title: 'Healthcare Portal',
      description: 'Patient management system',
      tech: ['React', 'Node.js', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2023',
      impact: 'HIPAA compliant solution',
      metrics: { clinics: '20+', patients: '50k+' },
      color: 'from-teal-500 to-cyan-500',
      achievements: [
        'HIPAA compliant architecture',
        'Secure patient data',
        'Appointment scheduling'
      ]
    },
    {
      id: 8,
      title: 'E-Learning Platform',
      description: 'Online course marketplace',
      tech: ['React', 'Express', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'web',
      year: '2024',
      impact: '30k+ course enrollments',
      metrics: { courses: '500+', students: '30k+' },
      color: 'from-red-500 to-pink-500',
      achievements: [
        'Video streaming platform',
        'Progress tracking',
        'Instructor payouts'
      ]
    }
  ];

  const categories = ['all', 'web', 'mobile', 'ai'];
  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const stats = [
    { label: 'Projects', value: '50+', desc: 'Completed' },
    { label: 'Revenue Impact', value: '$200k+', desc: 'Generated' },
    { label: 'User Growth', value: '40% avg', desc: 'Increase' },
  ];

  return (
    <section id="projects" className="py-6 md:py-8 px-3">
      <div className="max-w-7xl mx-auto">
        {/* Header - COMPACT */}
        <div className="text-center mb-4 md:mb-6">
          <h2 className="text-xl md:text-3xl font-bold mb-1">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
            Impactful solutions delivering measurable results
          </p>
        </div>

        {/* Stats - COMPACT */}
        <div className="grid grid-cols-3 gap-1.5 mb-4 md:mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-effect rounded p-2 text-center border border-gray-700/30"
            >
              <div className="text-base md:text-lg font-bold">{stat.value}</div>
              <div className="text-[10px] md:text-xs text-gray-400">{stat.label}</div>
              <div className="text-[9px] md:text-[10px] text-gray-500 mt-0.5">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* Category Filter - COMPACT for mobile */}
        <div className="flex flex-wrap gap-1.5 mb-4 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 text-xs rounded-full transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid - 2 columns on mobile, 3 on tablet, 4 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <div
                className={`glass-effect rounded-lg overflow-hidden border border-gray-700/30 cursor-pointer h-full ${
                  activeProject === project.id ? 'ring-1 ring-blue-500/50 shadow-md' : ''
                }`}
                onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
              >
                {/* Image with Overlay - COMPACT */}
                <div className="relative h-28 sm:h-32 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="text-white font-medium text-xs truncate">
                        {project.title}
                      </div>
                      <div className="text-green-400 text-[10px] flex items-center gap-0.5 mt-0.5">
                        <FiTrendingUp className="text-[8px]" />
                        {project.impact}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-1.5 right-1.5 text-[10px] text-white bg-black/40 px-1.5 py-0.5 rounded">
                    {project.year}
                  </div>
                </div>

                {/* Content - COMPACT for mobile */}
                <div className="p-2 sm:p-3">
                  <p className="text-gray-300 text-[11px] sm:text-xs mb-2 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack - COMPACT */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.tech.slice(0, 2).map((tech, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 bg-gray-800/50 rounded text-[9px] sm:text-[10px]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 2 && (
                      <span className="px-1.5 py-0.5 bg-gray-800/50 rounded text-[9px] sm:text-[10px] text-gray-400">
                        +{project.tech.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Metrics - COMPACT */}
                  <div className="grid grid-cols-2 gap-1.5 mb-2">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div 
                        key={key}
                        className="text-center p-1 bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded"
                      >
                        <div className="text-xs sm:text-sm font-bold truncate">{value}</div>
                        <div className="text-[9px] text-gray-400 uppercase truncate">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Actions - COMPACT */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <a
                        href={project.github}
                        className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:text-white transition-colors text-[10px]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiGithub />
                      </a>
                      <a
                        href={project.live}
                        className={`w-6 h-6 rounded-full bg-gradient-to-r ${project.color} flex items-center justify-center text-white text-[10px]`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiExternalLink />
                      </a>
                    </div>
                    
                    <button
                      className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-0.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(activeProject === project.id ? null : project.id);
                      }}
                    >
                      {activeProject === project.id ? 'Less' : 'More'}
                      <FiChevronRight className={`text-[10px] transition-transform ${
                        activeProject === project.id ? 'rotate-90' : ''
                      }`} />
                    </button>
                  </div>

                  {/* Detailed Info - COMPACT */}
                  <AnimatePresence>
                    {activeProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 pt-2 border-t border-gray-700/30 overflow-hidden"
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          <FiStar className="text-yellow-500 text-[10px]" />
                          <h4 className="font-bold text-[11px]">Achievements</h4>
                        </div>
                        <ul className="space-y-1">
                          {project.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-[10px] text-gray-300 flex items-start gap-1"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-0.5 flex-shrink-0"></div>
                              <span className="leading-tight">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More Button - COMPACT */}
        {filteredProjects.length > 8 && (
          <div className="mt-4 text-center">
            <button className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-full text-xs transition-colors">
              Load More
            </button>
          </div>
        )}

        {/* Case Studies CTA - COMPACT */}
        <div className="mt-6 text-center">
          <div className="glass-effect rounded-lg p-4 border border-gray-700/30 max-w-lg mx-auto">
            <h3 className="font-bold text-sm mb-1">Need Detailed Case Studies?</h3>
            <p className="text-gray-400 text-xs mb-3">
              Each project includes ROI analysis and business impact metrics.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-xs font-medium hover:shadow-md transition-shadow"
            >
              Request Case Studies
              <FiChevronRight className="text-xs" />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .glass-effect {
          background: rgba(30, 41, 59, 0.3);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
        .truncate {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      `}</style>
    </section>
  );
};

export default Projects;