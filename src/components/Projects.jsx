import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar, FiChevronRight, FiCode, FiShoppingCart, FiBookOpen, FiUsers } from 'react-icons/fi';
import { useState } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'MarketLink',
      description: 'Online marketplace connecting buyers and sellers with real-time chat',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'fullstack',
      year: '2024',
      impact: 'Real-time communication system',
      metrics: { features: '8+', days: '30' },
      color: 'from-blue-500 to-cyan-500',
      icon: <FiShoppingCart className="text-lg" />,
      achievements: [
        'User authentication & authorization',
        'Real-time chat with Socket.io',
        'Product listing & search system',
        'Secure payment gateway integration'
      ],
      challenges: [
        'Implemented WebSocket for live chat',
        'Handled file uploads for product images',
        'Optimized database queries for performance'
      ]
    },
    {
      id: 2,
      title: 'DevTutorialHub',
      description: 'Learning platform with coding tutorials and interactive examples',
      tech: ['React', 'JavaScript', 'Markdown', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'frontend',
      year: '2023',
      impact: 'Interactive learning experience',
      metrics: { tutorials: '20+', days: '25' },
      color: 'from-purple-500 to-pink-500',
      icon: <FiBookOpen className="text-lg" />,
      achievements: [
        'Markdown-based content system',
        'Code editor with live preview',
        'Progress tracking for users',
        'Responsive design for all devices'
      ],
      challenges: [
        'Built custom markdown parser',
        'Implemented code syntax highlighting',
        'Created user progress persistence'
      ]
    },
    {
      id: 3,
      title: 'E-Commerce Store',
      description: 'Complete online shopping platform with cart and checkout system',
      tech: ['React', 'Redux', 'Node.js', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'fullstack',
      year: '2024',
      impact: 'Full shopping cart implementation',
      metrics: { pages: '10+', days: '40' },
      color: 'from-green-500 to-emerald-500',
      icon: <FiShoppingCart className="text-lg" />,
      achievements: [
        'Shopping cart with Redux state management',
        'User authentication and profile management',
        'Product filtering and sorting',
        'Order tracking system'
      ],
      challenges: [
        'Managed complex state with Redux',
        'Integrated Stripe payment system',
        'Implemented product search functionality'
      ]
    },
    {
      id: 4,
      title: 'Campus Connect',
      description: 'University platform for students to connect and share resources',
      tech: ['React', 'Express', 'MongoDB', 'Socket.io'],
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'fullstack',
      year: '2024',
      impact: 'Student community platform',
      metrics: { modules: '6+', days: '35' },
      color: 'from-orange-500 to-red-500',
      icon: <FiUsers className="text-lg" />,
      achievements: [
        'Forum for student discussions',
        'File sharing system for study materials',
        'Event management and RSVP system',
        'Real-time notifications'
      ],
      challenges: [
        'Built real-time notification system',
        'Implemented file upload and storage',
        'Created event scheduling features'
      ]
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing my projects and skills',
      tech: ['React', 'Tailwind', 'Framer Motion'],
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      github: '#',
      live: '#',
      category: 'frontend',
      year: '2024',
      impact: 'Modern portfolio design',
      metrics: { sections: '5', days: '15' },
      color: 'from-yellow-500 to-orange-500',
      icon: <FiCode className="text-lg" />,
      achievements: [
        'Smooth animations with Framer Motion',
        'Responsive design for all screen sizes',
        'Dark/light mode toggle',
        'Optimized performance and SEO'
      ],
      challenges: [
        'Implemented complex animations',
        'Ensured cross-browser compatibility',
        'Optimized images for fast loading'
      ]
    },
  ];

  const categories = ['all', 'fullstack', 'frontend'];
  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const stats = [
    { label: 'Projects', value: '5+', desc: 'Completed', icon: '🚀' },
    { label: 'Technologies', value: '10+', desc: 'Used', icon: '⚡' },
    { label: 'Code Lines', value: '50k+', desc: 'Written', icon: '💻' },
  ];

  return (
    <section id="projects" className="py-12 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            My Projects
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Full-stack applications built with modern technologies and best practices
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 md:mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-xl p-4 md:p-6 text-center border border-gray-700/30"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-300 font-medium mb-1">{stat.label}</div>
              <div className="text-gray-500 text-sm">{stat.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full transition-all font-medium ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category === 'all' ? 'All Projects' : 
               category === 'fullstack' ? 'Full-Stack' : 'Frontend'}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div
                className={`glass-effect rounded-2xl overflow-hidden border border-gray-700/30 cursor-pointer h-full transition-all duration-300 hover:scale-[1.02] hover:border-gray-600/50 ${
                  activeProject === project.id ? 'ring-2 ring-blue-500/30 shadow-xl' : ''
                }`}
                onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
              >
                {/* Project Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-white`}>
                        {project.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{project.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">{project.year}</p>
                      </div>
                    </div>
                    <div className="text-sm font-medium px-3 py-1 rounded-full bg-gray-800">
                      {project.category === 'fullstack' ? 'Full-Stack' : 'Frontend'}
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-800/50 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Info */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div 
                        key={key}
                        className="glass-effect rounded-lg p-3 text-center"
                      >
                        <div className="text-lg font-bold mb-1">{value}</div>
                        <div className="text-xs text-gray-400 uppercase">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:text-white transition-colors hover:bg-gray-700"
                        onClick={(e) => e.stopPropagation()}
                        title="View Code"
                      >
                        <FiGithub />
                      </a>
                      <a
                        href={project.live}
                        className={`w-10 h-10 rounded-full bg-gradient-to-r ${project.color} flex items-center justify-center text-white hover:opacity-90`}
                        onClick={(e) => e.stopPropagation()}
                        title="Live Demo"
                      >
                        <FiExternalLink />
                      </a>
                    </div>
                    
                    <button
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(activeProject === project.id ? null : project.id);
                      }}
                    >
                      {activeProject === project.id ? 'Show Less' : 'View Details'}
                      <FiChevronRight className={`transition-transform duration-300 ${
                        activeProject === project.id ? 'rotate-90' : ''
                      }`} />
                    </button>
                  </div>
                </div>

                {/* Detailed Info */}
                <AnimatePresence>
                  {activeProject === project.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gray-700/30 overflow-hidden"
                    >
                      <div className="p-6">
                        {/* Achievements */}
                        <div className="mb-6">
                          <h4 className="flex items-center gap-2 font-bold text-lg mb-3">
                            <FiStar className="text-yellow-500" />
                            Key Features
                          </h4>
                          <ul className="space-y-2">
                            {project.achievements.map((achievement, i) => (
                              <li
                                key={i}
                                className="text-gray-300 flex items-start gap-2"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Challenges Solved */}
                        <div>
                          <h4 className="flex items-center gap-2 font-bold text-lg mb-3">
                            <FiCode className="text-blue-500" />
                            Technical Challenges
                          </h4>
                          <ul className="space-y-2">
                            {project.challenges.map((challenge, i) => (
                              <li
                                key={i}
                                className="text-gray-300 flex items-start gap-2"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                                <span>{challenge}</span>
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
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-gray-400 text-lg mb-6">
            Want to see more of my work?
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3.5 rounded-xl font-bold transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20"
          >
            <FiGithub />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>

      <style>{`
        .glass-effect {
          background: rgba(30, 41, 59, 0.3);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
      `}</style>
    </section>
  );
};

export default Projects;