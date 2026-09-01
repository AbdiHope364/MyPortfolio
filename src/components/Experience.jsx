import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBriefcase, FiBookOpen, FiAward, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const Experience = () => {
  const [activeTab, setActiveTab] = useState('all');

  const timelineData = [
    {
      type: 'work',
      title: 'Full-Stack Web Developer',
      organization: 'Independent / Freelance',
      period: '2023 - Present',
      location: 'Dire Dawa, Ethiopia / Remote',
      description: 'Architecting and deploying end-to-end full-stack web solutions for local clients and online platforms.',
      highlights: [
        'Built modern full-stack web platforms using React, Node.js, Express, MongoDB, and Tailwind CSS.',
        'Designed real-time interactive systems including WebSocket event systems and live ordering interfaces.',
        'Engineered responsive, mobile-first designs with 98+ Lighthouse performance and accessibility benchmarks.'
      ],
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'Vercel']
    },
    {
      type: 'work',
      title: 'Community Lead & Core Developer',
      organization: 'DDU Focus Community',
      period: '2023 - 2024',
      location: 'Dire Dawa University',
      description: 'Founded and developed the student developer portal connecting campus peers with coding resources and discussions.',
      highlights: [
        'Created central platform with authentication, discussion boards, and event scheduling.',
        'Mentored 30+ peer developers in JavaScript, React component design, and Git version control.',
        'Organized coding workshops, hack sessions, and project demo showcases.'
      ],
      tech: ['React', 'JavaScript', 'Node.js', 'Git / GitHub', 'Community Building']
    },
    {
      type: 'education',
      title: 'B.Sc. in Software Engineering (4th Year / Senior)',
      organization: 'Dire Dawa University (DDU)',
      period: '2021 - Present',
      location: 'Dire Dawa, Ethiopia',
      description: 'Rigorous 5-year/4th-year engineering curriculum covering advanced software architecture, systems programming, algorithms, and full-stack web systems.',
      highlights: [
        'Advanced coursework in Software Architecture, Distributed Systems, OOP (Java & C++), and Database Design (SQL/NoSQL).',
        'Built real-world university community web platforms and full-stack capstone projects.',
        'Core member and mentor in university software clubs and peer programming workshops.'
      ],
      tech: ['Software Engineering', 'System Architecture', 'Java', 'C++', 'Data Structures', 'Algorithms', 'DBMS']
    },
    {
      type: 'award',
      title: 'Top Open Source Contributor & Builder',
      organization: 'Campus & Dev Community',
      period: '2023 - 2024',
      location: 'Online / Ethiopia',
      description: 'Recognized for active creation and open-sourcing of full-stack projects on GitHub.',
      highlights: [
        'Built 5+ production-grade web applications with fully documented public repositories.',
        'Continuous learning advocate across modern tech stacks (TypeScript, Next.js, and Cloud Deployment).'
      ],
      tech: ['Open Source', 'GitHub', 'System Architecture']
    }
  ];

  const filteredTimeline = activeTab === 'all'
    ? timelineData
    : timelineData.filter(item => item.type === activeTab);

  return (
    <section id="experience" className="py-12 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Career Journey
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Experience & Education
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            My academic foundation, real-world development experience, and community leadership
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Journey' },
            { id: 'work', label: 'Work & Projects' },
            { id: 'education', label: 'Education' },
            { id: 'award', label: 'Achievements' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white/80 dark:bg-gray-800/80 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Timeline Items */}
        <div className="relative border-l-2 border-blue-500/30 dark:border-blue-500/20 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredTimeline.map((item, index) => (
              <motion.div
                key={item.title + index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Timeline node icon */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 dark:border-blue-500 flex items-center justify-center text-blue-600 dark:text-blue-400 text-sm shadow-md group-hover:scale-110 transition-transform">
                  {item.type === 'work' && <FiBriefcase />}
                  {item.type === 'education' && <FiBookOpen />}
                  {item.type === 'award' && <FiAward />}
                </div>

                {/* Content Card */}
                <div className="glass-effect rounded-2xl p-5 sm:p-6 transition-all hover:border-blue-400/50 dark:hover:border-blue-500/30">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 mb-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <div className="text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm">
                        {item.organization}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-gray-400 font-medium">
                      <span className="flex items-center gap-1 bg-slate-100 dark:bg-gray-800 px-2.5 py-1 rounded-full border border-slate-200/60 dark:border-gray-700">
                        <FiCalendar className="text-blue-500" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1 bg-slate-100 dark:bg-gray-800 px-2.5 py-1 rounded-full border border-slate-200/60 dark:border-gray-700">
                        <FiMapPin className="text-purple-500" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm mb-3">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-4">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 flex items-start gap-2">
                        <FiCheckCircle className="text-emerald-500 text-xs mt-1 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/60 dark:border-gray-800">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
