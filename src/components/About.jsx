import { motion } from 'framer-motion';
import { FiUser, FiAward, FiBookOpen, FiCode, FiCheckCircle, FiChevronRight, FiMapPin, FiLayers } from 'react-icons/fi';

const About = () => {
  const highlights = [
    {
      icon: <FiBookOpen className="text-blue-500" />,
      title: 'Dire Dawa University (DDU)',
      subtitle: '4th Year Software Engineering',
      desc: 'Deep focus on software architecture, algorithms, OOP, and full-stack systems.'
    },
    {
      icon: <FiCode className="text-emerald-500" />,
      title: 'Full-Stack Developer',
      subtitle: 'React, Node.js & Databases',
      desc: 'Building responsive web platforms with modern state management and clean REST APIs.'
    },
    {
      icon: <FiAward className="text-purple-500" />,
      title: 'Real-World Production Apps',
      subtitle: '5+ Shipped Applications',
      desc: 'Created WorkBridge, DDU Focus Community, Smart Restaurant Ordering, and more.'
    },
  ];

  return (
    <section id="about" className="py-10 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Profile Overview
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <p className="text-slate-600 dark:text-gray-400 max-w-xl mx-auto text-xs sm:text-sm mt-1.5">
            4th-year Software Engineering student and full-stack engineer passionate about crafting high-impact digital solutions.
          </p>
        </div>

        {/* 2-Column Clean Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Column: Background & Bio */}
          <div className="glass-effect rounded-2xl p-5 sm:p-6 space-y-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
                  <FiUser />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Academic & Technical Background
                </h3>
              </div>

              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-3">
                I am a <strong>4th-year Software Engineering student at Dire Dawa University (DDU)</strong> with 2+ years of hands-on experience developing web applications.
              </p>

              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
                My passion lies in bridging clean architecture with delightful user experiences — from building community platforms like <strong>DDU Focus</strong> and freelance marketplaces like <strong>WorkBridge</strong> to high-converting interactive web apps.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/80 dark:border-gray-800 flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 font-medium">
                📍 Dire Dawa, Ethiopia
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold">
                🟢 Open for Remote & Onsite Roles
              </span>
            </div>
          </div>

          {/* Right Column: 3 Key Pillar Cards */}
          <div className="space-y-3">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass-effect rounded-2xl p-4 sm:p-4.5 transition-all hover:border-blue-400/40 dark:hover:border-blue-500/30"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-gray-800 flex items-center justify-center text-base shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mb-0.5">
                      {item.subtitle}
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
