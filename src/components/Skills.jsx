import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiCloud, FiLayers, FiChevronRight, FiStar, FiZap, FiCheckCircle } from 'react-icons/fi';
import { useState } from 'react';

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const skillCategories = [
    {
      title: 'Frontend',
      icon: <FiCode />,
      description: 'React, TypeScript, Next.js, Tailwind',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { 
          name: 'React', 
          level: 95,
          description: 'Component-based UIs',
          proficiency: 'Expert'
        },
        { 
          name: 'TypeScript', 
          level: 90,
          description: 'Type-safe JavaScript',
          proficiency: 'Advanced'
        },
        { 
          name: 'Next.js', 
          level: 85,
          description: 'Full-stack React framework',
          proficiency: 'Advanced'
        },
        { 
          name: 'Tailwind CSS', 
          level: 95,
          description: 'Utility-first CSS',
          proficiency: 'Expert'
        },
      ],
      tools: ['Vite', 'Redux', 'React Query', 'Framer Motion']
    },
    {
      title: 'Backend',
      icon: <FiDatabase />,
      description: 'Node.js, Python, PostgreSQL, MongoDB',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { 
          name: 'Node.js', 
          level: 90,
          description: 'Scalable server applications',
          proficiency: 'Expert'
        },
        { 
          name: 'Python', 
          level: 85,
          description: 'Backend & data processing',
          proficiency: 'Advanced'
        },
        { 
          name: 'PostgreSQL', 
          level: 80,
          description: 'Relational database',
          proficiency: 'Intermediate'
        },
        { 
          name: 'MongoDB', 
          level: 75,
          description: 'NoSQL database',
          proficiency: 'Intermediate'
        },
      ],
      tools: ['Express', 'FastAPI', 'Prisma', 'Redis']
    },
    {
      title: 'DevOps',
      icon: <FiCloud />,
      description: 'AWS, Docker, Git, CI/CD',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { 
          name: 'AWS', 
          level: 70,
          description: 'Cloud infrastructure',
          proficiency: 'Intermediate'
        },
        { 
          name: 'Docker', 
          level: 75,
          description: 'Containerization',
          proficiency: 'Intermediate'
        },
        { 
          name: 'Git', 
          level: 95,
          description: 'Version control',
          proficiency: 'Expert'
        },
        { 
          name: 'CI/CD', 
          level: 70,
          description: 'Automated pipelines',
          proficiency: 'Intermediate'
        },
      ],
      tools: ['GitHub Actions', 'Nginx', 'Linux', 'PM2']
    },
    {
      title: 'UI/UX',
      icon: <FiLayers />,
      description: 'Figma, Prototyping, Wireframing',
      color: 'from-orange-500 to-red-500',
      skills: [
        { 
          name: 'Figma', 
          level: 85,
          description: 'Interface design',
          proficiency: 'Advanced'
        },
        { 
          name: 'Adobe XD', 
          level: 75,
          description: 'UX/UI design',
          proficiency: 'Intermediate'
        },
        { 
          name: 'Prototyping', 
          level: 80,
          description: 'Interactive prototypes',
          proficiency: 'Intermediate'
        },
        { 
          name: 'Wireframing', 
          level: 90,
          description: 'Layout planning',
          proficiency: 'Expert'
        },
      ],
      tools: ['Photoshop', 'Illustrator', 'User Testing', 'Accessibility']
    },
  ];

  const stats = [
    { label: 'Total Skills', value: '20+' },
    { label: 'Years Exp', value: '5+' },
    { label: 'Projects', value: '50+' },
    { label: 'Tech Stack', value: '15+' },
  ];

  const toggleCategory = (index) => {
    setExpandedCategory(expandedCategory === index ? null : index);
  };

  return (
    <section id="skills" className="py-8 md:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* COMPACT: Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-4xl font-bold mb-2">
            Technical Skills
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">
            Technologies and tools I use to build scalable solutions
          </p>
        </div>

        {/* COMPACT: Stats */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass-effect rounded-lg p-3 text-center border border-gray-700/30"
            >
              <div className="text-lg md:text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* COMPACT: Skill Categories - 4 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className={`glass-effect rounded-xl p-4 border border-gray-700/30 hover:border-gray-600/50 transition-colors cursor-pointer ${
                expandedCategory === catIndex ? 'ring-1 ring-blue-500/50' : ''
              }`}
              onClick={() => toggleCategory(catIndex)}
            >
              {/* Category Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-white`}>
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{category.title}</h3>
                    <p className="text-xs text-gray-400">{category.description}</p>
                  </div>
                </div>
                <FiChevronRight className={`text-gray-400 transition-transform ${
                  expandedCategory === catIndex ? 'rotate-90' : ''
                }`} />
              </div>

              {/* Skills Progress */}
              <div className="space-y-2 mb-3">
                {category.skills.slice(0, 3).map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group"
                    onMouseEnter={() => setActiveSkill({ catIndex, skillIndex })}
                    onMouseLeave={() => setActiveSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-medium text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-bold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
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
                  <div className="text-xs text-gray-500 text-center">
                    +{category.skills.length - 3} more skills
                  </div>
                )}
              </div>

              {/* Expanded Details */}
              {expandedCategory === catIndex && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 pt-3 border-t border-gray-700/30"
                >
                  <div className="mb-2">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                      <FiStar className="text-yellow-500 text-xs" />
                      Skills Breakdown
                    </div>
                    <div className="space-y-2">
                      {category.skills.map((skill, i) => (
                        <div key={i} className="flex justify-between items-center">
                          <div>
                            <div className="text-xs font-medium">{skill.name}</div>
                            <div className="text-[10px] text-gray-500">{skill.description}</div>
                          </div>
                          <div className="text-xs px-2 py-0.5 bg-gray-800/50 rounded">
                            {skill.proficiency}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Related Tools</div>
                    <div className="flex flex-wrap gap-1">
                      {category.tools.slice(0, 4).map((tool, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-800/30 rounded text-[10px]">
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

        {/* COMPACT: Learning Progress */}
        <div className="mt-6">
          <div className="glass-effect rounded-xl p-4 border border-gray-700/30">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold mb-1 flex items-center gap-2">
                  <FiZap className="text-yellow-500" />
                  Currently Learning
                </h3>
                <p className="text-xs text-gray-400">Skills I'm actively improving</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { name: 'GraphQL', progress: 60, color: 'from-pink-500 to-rose-500' },
                { name: 'React Native', progress: 50, color: 'from-blue-500 to-cyan-500' },
                { name: 'AWS Advanced', progress: 40, color: 'from-orange-500 to-yellow-500' },
              ].map((item, index) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-xs font-medium">{item.name}</span>
                    <span className="text-xs text-gray-400">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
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

        {/* COMPACT: CTA */}
        <div className="mt-6 text-center">
          <div className="glass-effect rounded-xl p-4 border border-gray-700/30 max-w-lg mx-auto">
            <h3 className="font-bold mb-2">Need Specific Expertise?</h3>
            <p className="text-gray-400 text-sm mb-3">
              I'm constantly expanding my skills to solve diverse technical challenges.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-sm font-medium hover:shadow-lg transition-shadow"
            >
              Discuss Technical Requirements
              <FiChevronRight />
            </motion.a>
          </div>
        </div>
      </div>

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

export default Skills;