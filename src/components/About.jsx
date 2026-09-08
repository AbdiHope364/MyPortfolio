import { motion } from 'framer-motion';
import { 
  FiUser, FiAward, FiBookOpen, FiCode, FiCheckCircle, 
  FiShield, FiTrendingUp, FiMessageCircle, FiFileText, FiArrowRight
} from 'react-icons/fi';

const About = () => {
  const whyWorkWithMe = [
    {
      icon: <FiCode className="text-blue-500" />,
      title: 'Clean & Scalable Architecture',
      desc: 'Modular React/Next.js frontends and clean Node.js backends built with industry best practices and thorough documentation.'
    },
    {
      icon: <FiTrendingUp className="text-emerald-500" />,
      title: 'Business & Conversion Focused',
      desc: 'I do not just write code — I build digital products designed to increase client engagement, speed up workflows, and drive revenue.'
    },
    {
      icon: <FiMessageCircle className="text-purple-500" />,
      title: 'Transparent Communication',
      desc: 'Fast responses via WhatsApp, Telegram, or Email with clear sprint demos and progress updates at every development stage.'
    },
    {
      icon: <FiShield className="text-amber-500" />,
      title: 'End-to-End Ownership',
      desc: 'From initial UI/UX planning and database schema design to automated cloud deployment and post-launch maintenance.'
    },
  ];

  return (
    <section id="about" className="py-12 md:py-20 px-4 sm:px-6 md:px-8 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Professional Profile
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Me & Working Philosophy
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-base max-w-xl mx-auto mt-2">
            Combining rigorous software engineering principles with modern freelance agility to build top-tier digital products.
          </p>
        </div>

        {/* Bio & Background Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Bio Card (7 cols) */}
          <div className="lg:col-span-7 glass-effect rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg font-bold">
                  <FiUser />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Abdi Abiot — Full-Stack Engineer
                  </h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                    4th-Year Software Engineering Student @ Dire Dawa University
                  </span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
                I am a dedicated full-stack web developer and software engineering senior at Dire Dawa University (DDU). Over the past 2+ years, I have engineered and deployed full-stack web applications across e-commerce, agriculture marketplaces, real-time messaging, and student platforms.
              </p>

              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
                My approach blends strong computer science fundamentals (algorithms, relational databases, distributed systems) with modern developer velocity using <strong>React, Next.js, TypeScript, Node.js, Express, PostgreSQL, and MongoDB</strong>.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-gray-300">
                <span>📍 Dire Dawa, Ethiopia</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">🟢 Remote Friendly</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/Abdi_Abiot_FullStack_Resume.pdf"
                  download="Abdi_Abiot_FullStack_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-800 dark:text-white font-bold text-xs border border-slate-200/80 dark:border-gray-700 transition-all shadow-sm"
                >
                  <FiFileText className="text-blue-500" />
                  <span>Download CV</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Let's collaborate</span>
                  <FiArrowRight />
                </a>
              </div>
            </div>
          </div>

          {/* Right Highlights (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="glass-effect rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                <FiBookOpen />
                <span>Academic Rigor</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                B.Sc. in Software Engineering (Senior)
              </h4>
              <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed">
                Advanced studies in Software Architecture, Distributed Systems, Database Management Systems, and Object-Oriented Engineering at DDU.
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <FiAward />
                <span>Production Portfolio</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                5+ Production Web Applications
              </h4>
              <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed">
                Created AxumMarket, WorkBridge, DDU Focus Community, Smart Restaurant Ordering, and Provably Fair Draw engines with public codebases.
              </p>
            </div>
          </div>
        </div>

        {/* Why Work With Me Section */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Why Work With Me?
            </h3>
            <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
              What sets my freelance engineering services apart
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyWorkWithMe.map((item, idx) => (
              <div
                key={idx}
                className="glass-effect rounded-2xl p-5 transition-all hover:border-blue-400/40 dark:hover:border-blue-500/30 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-gray-800/80 flex items-center justify-center text-xl mb-3">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed">
                    {item.desc}
                  </p>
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
