import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, FiDownload, FiExternalLink, FiMail, 
  FiPhone, FiMapPin, FiGithub, FiLinkedin, FiPrinter, FiCheckCircle
} from 'react-icons/fi';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 relative my-auto flex flex-col"
        >
          {/* Top Control Action Bar */}
          <div className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
              <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                Abdi Abiot — Developer CV
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/Abdi_Abiot_FullStack_Resume.pdf"
                download="Abdi_Abiot_FullStack_Resume.pdf"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/25 hover:scale-105 active:scale-95 transition-all"
              >
                <FiDownload />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center text-sm cursor-pointer transition-colors"
                aria-label="Close CV preview"
              >
                <FiX />
              </button>
            </div>
          </div>

          {/* CV Document Container */}
          <div className="p-6 sm:p-10 font-sans text-xs sm:text-sm leading-relaxed space-y-6">
            
            {/* Header */}
            <div className="border-b-2 border-slate-900 dark:border-slate-100 pb-4">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                ABDI ABIOT
              </h1>
              <div className="text-sm sm:text-base font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                Software Engineer & Full-Stack Developer
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex flex-wrap gap-x-3 gap-y-1">
                <span>📍 Dire Dawa, Ethiopia</span>
                <span>•</span>
                <span>📞 +251 907571527</span>
                <span>•</span>
                <span>✉️ <a href="mailto:abdihope24@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">abdihope24@gmail.com</a></span>
                <span>•</span>
                <span>💻 <a href="https://github.com/AbdiHope364" target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">github.com/AbdiHope364</a></span>
                <span>•</span>
                <span>🔗 <a href="https://linkedin.com/in/abdihope" target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">linkedin.com/in/abdihope</a></span>
              </div>
            </div>

            {/* 2-Column CV Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Left Column (5 cols) */}
              <div className="md:col-span-5 space-y-6 md:border-r md:border-slate-200 dark:md:border-slate-800 md:pr-6">
                
                {/* Technical Skills */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-3">
                    TECHNICAL SKILLS
                  </h3>
                  
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Languages</div>
                      <div className="text-slate-600 dark:text-slate-400">
                        JavaScript (ES6+), TypeScript, Java, C++, Python, SQL, HTML5, CSS3
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Frontend</div>
                      <div className="text-slate-600 dark:text-slate-400">
                        React.js, Next.js (App Router), Tailwind CSS, Redux Toolkit, Framer Motion, Responsive UI/UX
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Backend & APIs</div>
                      <div className="text-slate-600 dark:text-slate-400">
                        Node.js, Express.js, RESTful APIs, WebSockets (Socket.io), JWT Authentication, Middleware
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Databases & ORM</div>
                      <div className="text-slate-600 dark:text-slate-400">
                        PostgreSQL, MongoDB (Mongoose), MySQL, Prisma ORM, Schema Design, Indexing
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Tools & Cloud</div>
                      <div className="text-slate-600 dark:text-slate-400">
                        Git, GitHub, Linux/Bash, Postman, Docker, Vite, Vercel, CI/CD Workflows
                      </div>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-3">
                    EDUCATION
                  </h3>
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-slate-900 dark:text-white">B.Sc. in Software Engineering</div>
                    <div className="font-semibold text-blue-600 dark:text-blue-400">(Senior / 4th Year)</div>
                    <div className="text-slate-600 dark:text-slate-400">Dire Dawa University (DDU)</div>
                    <div className="text-slate-500 dark:text-slate-500 font-mono text-[11px]">2021 – 2026/27</div>
                    <div className="text-slate-600 dark:text-slate-400 pt-1">
                      <strong>Focus:</strong> Software Architecture, Distributed Systems, Data Structures & Algorithms, OOP (Java/C++), DBMS.
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-2">
                    ACHIEVEMENTS
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    5+ public, production-grade web applications open-sourced on GitHub.
                  </p>
                </div>

                {/* Languages */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-2">
                    LANGUAGES
                  </h3>
                  <div className="text-xs space-y-1 text-slate-600 dark:text-slate-400">
                    <div><strong>English</strong> — Professional</div>
                    <div><strong>Amharic</strong> — Native</div>
                    <div><strong>Oromo</strong> — Fluent</div>
                  </div>
                </div>

              </div>

              {/* Right Column (7 cols) */}
              <div className="md:col-span-7 space-y-6">
                
                {/* Professional Summary */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-2">
                    PROFESSIONAL SUMMARY
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
                    4th-year Software Engineering student at Dire Dawa University and enthusiastic Full-Stack Developer with 2+ years of hands-on experience architecting scalable web applications, real-time collaboration engines, and robust REST APIs. Proficient across modern frontend frameworks (React, Next.js, TypeScript, Tailwind CSS) and backend ecosystems (Node.js, Express, PostgreSQL, MongoDB, Prisma ORM). Dedicated to writing clean, maintainable code that solves real-world business challenges.
                  </p>
                </div>

                {/* Featured Projects */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-3">
                    FEATURED PROJECTS
                  </h3>

                  <div className="space-y-4 text-xs">
                    {/* Project 1 */}
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        AxumMarket — Livestock & Agriculture E-Commerce Marketplace — 2026
                      </div>
                      <div className="text-blue-600 dark:text-blue-400 italic text-[11px]">
                        Tech Stack: Next.js, TypeScript, PostgreSQL, Prisma ORM, Tailwind CSS
                      </div>
                      <ul className="list-disc ml-4 space-y-1 text-slate-600 dark:text-slate-400 mt-1">
                        <li>Built an end-to-end marketplace connecting regional livestock producers with buyers, featuring multi-attribute geo-search.</li>
                        <li>Architected server-side rendered routes and Prisma ORM schemas on PostgreSQL, achieving sub-second catalog loads.</li>
                        <li>Implemented direct merchant WhatsApp/SMS lead routing and role-based seller analytics dashboards.</li>
                      </ul>
                    </div>

                    {/* Project 2 */}
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        WorkBridge Platform — Freelance Marketplace & Real-Time Collaboration — 2026
                      </div>
                      <div className="text-blue-600 dark:text-blue-400 italic text-[11px]">
                        Tech Stack: React.js, Node.js, Express.js, MongoDB, Socket.io, Tailwind CSS
                      </div>
                      <ul className="list-disc ml-4 space-y-1 text-slate-600 dark:text-slate-400 mt-1">
                        <li>Engineered a full-stack freelance platform with job proposal workflows, milestone tracking, and user rating systems.</li>
                        <li>Built persistent bi-directional WebSocket channels with Socket.io for live messaging (&lt;50ms latency) and unread counters.</li>
                        <li>Secured the platform with JWT authentication, password hashing, and role-based access control (RBAC).</li>
                      </ul>
                    </div>

                    {/* Project 3 */}
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        LuckyEthio / Raffle Draw Platform — Provably Fair Digital Ticket Engine — 2025 – 2026
                      </div>
                      <div className="text-blue-600 dark:text-blue-400 italic text-[11px]">
                        Tech Stack: Next.js / JavaScript (ES6+), Node.js, Express, HTML5 Canvas API, REST APIs
                      </div>
                      <ul className="list-disc ml-4 space-y-1 text-slate-600 dark:text-slate-400 mt-1">
                        <li>Designed a transparent digital lottery engine utilizing cryptographic randomization for verifiable fair winner selection.</li>
                        <li>Developed hardware-accelerated animated draw reveal wheels and celebration effects using HTML5 Canvas.</li>
                      </ul>
                    </div>

                    {/* Project 4 */}
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        DDU Focus Community — Campus Tech Portal & Knowledge Engine — 2026
                      </div>
                      <div className="text-blue-600 dark:text-blue-400 italic text-[11px]">
                        Tech Stack: React.js, Node.js, Express, MongoDB, Tailwind CSS, REST API
                      </div>
                      <ul className="list-disc ml-4 space-y-1 text-slate-600 dark:text-slate-400 mt-1">
                        <li>Created a centralized hub adopted by 100+ software engineering students with discussion channels and project showcases.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Practical Experience */}
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-100 pb-1 mb-3">
                    PRACTICAL EXPERIENCE
                  </h3>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        Full-Stack Web Developer — 2023 – Present
                      </div>
                      <div className="text-slate-500 italic text-[11px]">Freelance & Independent Projects</div>
                      <ul className="list-disc ml-4 space-y-1 text-slate-600 dark:text-slate-400 mt-1">
                        <li>Architected and delivered 5+ production-grade web applications for clients and community organizations.</li>
                        <li>Handled full lifecycle from UI/UX design to REST APIs, database schemas, and cloud deployment on Vercel.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        Peer Tech Mentor — 2025 – 2026
                      </div>
                      <div className="text-slate-500 italic text-[11px]">DDU Software Engineering Club</div>
                      <ul className="list-disc ml-4 space-y-1 text-slate-600 dark:text-slate-400 mt-1">
                        <li>Mentored 30+ peer developers in JavaScript, React component state management, and Git/GitHub collaboration.</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Download Banner */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <FiCheckCircle className="text-emerald-500" />
                <span>Available for Full-Time Roles, Remote Positions & Freelance Contracts</span>
              </div>

              <a
                href="/Abdi_Abiot_FullStack_Resume.pdf"
                download="Abdi_Abiot_FullStack_Resume.pdf"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-xs shadow-md shadow-blue-500/25 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <FiDownload />
                <span>Download Official PDF</span>
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
