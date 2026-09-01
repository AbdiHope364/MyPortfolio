import { FiCode, FiDatabase, FiLayers, FiCpu, FiCheckCircle } from 'react-icons/fi';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <FiCode />,
      color: 'from-blue-600 to-indigo-600',
      skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Framer Motion', 'Redux', 'HTML5/CSS3']
    },
    {
      title: 'Backend & APIs',
      icon: <FiDatabase />,
      color: 'from-purple-600 to-pink-600',
      skills: ['Node.js', 'Express.js', 'Socket.io', 'RESTful APIs', 'Java', 'JWT Auth', 'Middleware Architecture']
    },
    {
      title: 'Databases & Cloud',
      icon: <FiCpu />,
      color: 'from-emerald-500 to-teal-600',
      skills: ['MongoDB', 'Mongoose', 'MySQL', 'Prisma ORM', 'Schema Design', 'Indexing & Aggregation', 'Vercel']
    },
    {
      title: 'Tools & Workflow',
      icon: <FiLayers />,
      color: 'from-amber-500 to-orange-600',
      skills: ['Git & GitHub', 'VS Code', 'Postman', 'Linux / Bash', 'C++', 'Data Structures & Algorithms']
    },
  ];

  return (
    <section id="skills" className="py-10 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Tech Arsenal
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills & Stack
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm max-w-md mx-auto mt-1">
            Technologies and frameworks I use to build scalable, full-stack web applications
          </p>
        </div>

        {/* 4 Clean Compact Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="glass-effect rounded-2xl p-4 sm:p-5 transition-all hover:border-blue-400/40 dark:hover:border-blue-500/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white text-sm shadow-sm shrink-0`}>
                    {cat.icon}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-gray-800/80 rounded-lg text-xs font-medium text-slate-700 dark:text-gray-300 border border-slate-200/60 dark:border-gray-700/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
