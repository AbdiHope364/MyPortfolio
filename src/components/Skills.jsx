import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCode, FiDatabase, FiLayers, FiChevronRight, FiStar, FiZap, 
  FiCpu, FiGitBranch, FiCheckCircle, FiInfo
} from 'react-icons/fi';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSkill, setActiveSkill] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(0);

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      icon: <FiCode />,
      description: 'React, Next.js, TypeScript, Tailwind',
      color: 'from-blue-500 to-indigo-600',
      skills: [
        { 
          name: 'React.js', 
          level: 92,
          description: 'Component architecture, Hooks, Context, State management',
          proficiency: 'Expert',
          projectUsage: 'WorkBridge, DDU Community, Restaurant Menu'
        },
        { 
          name: 'JavaScript / ES6+', 
          level: 90,
          description: 'Async/Await, DOM manipulation, closures, event loop',
          proficiency: 'Expert',
          projectUsage: 'All projects'
        },
        { 
          name: 'Tailwind CSS', 
          level: 95,
          description: 'Responsive utilities, custom design systems, dark mode',
          proficiency: 'Expert',
          projectUsage: 'All projects'
        },
        { 
          name: 'Next.js & TypeScript', 
          level: 80,
          description: 'Server-side rendering, API routes, type safety',
          proficiency: 'Advanced',
          projectUsage: 'Full-stack architectures'
        },
      ],
      tools: ['HTML5', 'CSS3', 'Framer Motion', 'Vite', 'Redux Toolkit']
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      icon: <FiDatabase />,
      description: 'Node.js, Express, RESTful & WebSocket Services',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { 
          name: 'Node.js', 
          level: 85,
          description: 'Server runtime, asynchronous I/O, event-driven backends',
          proficiency: 'Advanced',
          projectUsage: 'WorkBridge, DDU Focus, Raffle Draw'
        },
        { 
          name: 'Express.js', 
          level: 88,
          description: 'REST API routing, middleware chaining, JWT auth',
          proficiency: 'Advanced',
          projectUsage: 'WorkBridge, DDU Focus'
        },
        { 
          name: 'Socket.io', 
          level: 80,
          description: 'Bi-directional live communication, chat events, real-time sync',
          proficiency: 'Advanced',
          projectUsage: 'WorkBridge Chat'
        },
        { 
          name: 'Java & OOP', 
          level: 75,
          description: 'Object-oriented patterns, classes, inheritance, robust architecture',
          proficiency: 'Intermediate',
          projectUsage: 'Academic software engineering'
        },
      ],
      tools: ['JWT', 'REST APIs', 'Postman', 'CORS', 'MVC Patterns']
    },
    {
      id: 'database',
      title: 'Databases & Storage',
      icon: <FiDatabase />,
      description: 'MongoDB, MySQL, Schema Architecture',
      color: 'from-emerald-500 to-teal-500',
      skills: [
        { 
          name: 'MongoDB', 
          level: 88,
          description: 'NoSQL document schemas, Mongoose ODM, aggregation pipelines',
          proficiency: 'Advanced',
          projectUsage: 'WorkBridge, DDU Community'
        },
        { 
          name: 'MySQL', 
          level: 82,
          description: 'Relational data modeling, indexing, ACID transactions, complex queries',
          proficiency: 'Advanced',
          projectUsage: 'Academic & enterprise systems'
        },
      ],
      tools: ['Mongoose', 'Prisma', 'Indexing', 'CRUD', 'Schema Validation']
    },
    {
      id: 'tools',
      title: 'Dev Tools & Workflow',
      icon: <FiLayers />,
      description: 'Git, GitHub, Linux, Deployment',
      color: 'from-amber-500 to-orange-500',
      skills: [
        { 
          name: 'Git & GitHub', 
          level: 90,
          description: 'Branch management, pull requests, collaborative version control',
          proficiency: 'Expert',
          projectUsage: 'All repositories'
        },
        { 
          name: 'C++ & Algorithms', 
          level: 75,
          description: 'Data structures, algorithm complexity, memory awareness',
          proficiency: 'Intermediate',
          projectUsage: 'Competitive & university coursework'
        },
      ],
      tools: ['Git', 'VS Code', 'NPM / Yarn', 'Linux', 'Vercel / Netlify']
    },
  ];

  const stats = [
    { label: 'Core Technologies', value: '15+' },
    { label: 'Years Experience', value: '2+' },
    { label: 'Production Apps', value: '5+' },
    { label: 'Code Quality', value: '98%+' },
  ];

  const filteredCategories = selectedCategory === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-12 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Technical Arsenal
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills & Technical Proficiency
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Interactive breakdown of technologies and tools I utilize to engineer scalable digital products
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-effect rounded-2xl p-3 sm:p-4 text-center"
            >
              <div className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">{stat.value}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
            { id: 'all', label: 'All Domains' },
            { id: 'frontend', label: 'Frontend' },
            { id: 'backend', label: 'Backend' },
            { id: 'database', label: 'Databases' },
            { id: 'tools', label: 'Tools & Languages' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white/80 dark:bg-gray-800 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-gray-750'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className={`glass-effect rounded-2xl p-4 sm:p-5 transition-all cursor-pointer hover:border-blue-400/50 dark:hover:border-blue-500/30 ${
                expandedCategory === catIndex ? 'ring-2 ring-blue-500/40 shadow-lg' : ''
              }`}
              onClick={() => setExpandedCategory(expandedCategory === catIndex ? null : catIndex)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white text-lg shadow-sm shrink-0`}>
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{category.title}</h3>
                    <p className="text-[11px] text-slate-500 dark:text-gray-400">{category.description}</p>
                  </div>
                </div>
                <FiChevronRight className={`text-slate-400 dark:text-gray-500 transition-transform mt-1 ${
                  expandedCategory === catIndex ? 'rotate-90 text-blue-500' : ''
                }`} />
              </div>

              {/* Progress bars with interactive hover */}
              <div className="space-y-3 mb-3">
                {category.skills.slice(0, 3).map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group"
                    onMouseEnter={() => setActiveSkill(skill)}
                    onMouseLeave={() => setActiveSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-semibold text-slate-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </div>
                ))}
                {category.skills.length > 3 && (
                  <div className="text-[11px] text-blue-600 dark:text-blue-400 text-center font-medium pt-1">
                    +{category.skills.length - 3} more (tap to view)
                  </div>
                )}
              </div>

              {/* Expanded details */}
              {expandedCategory === catIndex && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 pt-3 border-t border-slate-200 dark:border-gray-800"
                >
                  <div className="mb-3">
                    <div className="text-xs font-bold text-slate-700 dark:text-gray-300 mb-2 flex items-center gap-1">
                      <FiStar className="text-yellow-500 text-xs" />
                      Skills Breakdown
                    </div>
                    <div className="space-y-2">
                      {category.skills.map((skill, i) => (
                        <div key={i} className="flex justify-between items-start text-xs">
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-gray-200">{skill.name}</div>
                            <div className="text-[10px] text-slate-500 dark:text-gray-400 leading-tight">{skill.description}</div>
                            {skill.projectUsage && (
                              <div className="text-[9px] text-blue-600 dark:text-blue-400 mt-0.5">
                                Used in: {skill.projectUsage}
                              </div>
                            )}
                          </div>
                          <div className="text-[10px] font-medium px-2 py-0.5 bg-blue-50 dark:bg-gray-800 text-blue-700 dark:text-blue-300 rounded shrink-0 ml-2">
                            {skill.proficiency}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs font-bold text-slate-700 dark:text-gray-300 mb-1.5">Related Tools & Ecosystem</div>
                    <div className="flex flex-wrap gap-1">
                      {category.tools.map((tool, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-100 dark:bg-gray-800 rounded text-[10px] font-medium text-slate-600 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Continuous Learning Card */}
        <div className="mt-8">
          <div className="glass-effect rounded-2xl p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <FiZap className="text-yellow-500" />
                  Currently Learning & Advancing
                </h3>
                <p className="text-xs text-slate-500 dark:text-gray-400">Emerging technologies and cloud ecosystems</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'TypeScript & Strict Types', progress: 80, color: 'from-blue-500 to-indigo-600' },
                { name: 'Next.js 14 App Router & SSR', progress: 75, color: 'from-purple-500 to-indigo-600' },
                { name: 'Docker & Microservices', progress: 60, color: 'from-cyan-500 to-blue-500' },
              ].map((item, index) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-gray-200">{item.name}</span>
                    <span className="text-slate-500 dark:text-gray-400 font-medium">{item.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
