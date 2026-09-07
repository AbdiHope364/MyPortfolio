import { motion } from 'framer-motion';
import { 
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, 
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, 
  SiTailwindcss, SiPrisma, SiSocketdotio, SiGit
} from 'react-icons/si';

const TechStrip = () => {
  const technologies = [
    { name: 'React', icon: <SiReact className="text-[#61DAFB]" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="dark:text-white text-slate-900" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="text-[#339933]" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#4169E1]" /> },
    { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" /> },
    { name: 'Express.js', icon: <SiExpress className="dark:text-white text-slate-800" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
    { name: 'Prisma ORM', icon: <SiPrisma className="dark:text-white text-slate-900" /> },
    { name: 'Socket.io', icon: <SiSocketdotio className="dark:text-white text-slate-800" /> },
  ];

  const highlights = [
    { value: '5+', label: 'Shipped Production Projects' },
    { value: '100%', label: 'Delivery & Quality Commitment' },
    { value: '2+ Yrs', label: 'Full-Stack Web Experience' },
    { value: '<24h', label: 'Fast Response & Turnaround' },
  ];

  return (
    <div className="border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-slate-900/40 backdrop-blur-md py-6 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Strip Header */}
        <p className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">
          Powering scalable digital products with industry-standard technologies
        </p>

        {/* Tech Logos & Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-gray-800/80 border border-slate-200/60 dark:border-gray-700/60 shadow-sm text-xs font-semibold text-slate-800 dark:text-gray-200 hover:scale-105 transition-transform cursor-default"
            >
              <span className="text-sm">{tech.icon}</span>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>

        {/* Quick Trust Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          {highlights.map((item, idx) => (
            <div 
              key={idx}
              className="glass-effect rounded-xl p-3 text-center"
            >
              <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white gradient-text">
                {item.value}
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-gray-400">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStrip;
