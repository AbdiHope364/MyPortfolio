import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiMinimize2, FiMaximize2, FiX, FiCornerDownLeft, FiCopy, FiCheck } from 'react-icons/fi';

const DevTerminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Welcome to Abdi Abiot\'s interactive terminal v2.5' },
    { type: 'system', text: 'Type "help" or click the quick command chips below to explore.' },
  ]);
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  const availableCommands = [
    { cmd: 'help', desc: 'List all commands' },
    { cmd: 'about', desc: 'Brief bio and background' },
    { cmd: 'projects', desc: 'Show featured projects' },
    { cmd: 'skills', desc: 'Core technical stack' },
    { cmd: 'contact', desc: 'Get contact links' },
    { cmd: 'education', desc: 'University & studies' },
    { cmd: 'hire', desc: 'Why hire Abdi?' },
    { cmd: 'clear', desc: 'Clear terminal screen' },
  ];

  const handleCommand = (commandText) => {
    const cleanCmd = commandText.trim().toLowerCase();
    if (!cleanCmd) return;

    const newHistory = [...history, { type: 'user', text: `$ ${cleanCmd}` }];

    switch (cleanCmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `Available Commands:
  • about       - Who is Abdi Abiot?
  • projects    - Top 5 projects with tech stack
  • skills      - Frontend, Backend, Database skills
  • education   - University & academic background
  • contact     - Email, Phone & Social accounts
  • hire        - Key strengths & availability
  • sudo hire   - Instant hire shortcut 🚀
  • clear       - Clean terminal screen`
        });
        break;
      case 'about':
        newHistory.push({
          type: 'output',
          text: `Abdi Abiot - 4th Year Software Engineering Student @ Dire Dawa University (DDU) & Full-Stack Developer.
Based in Dire Dawa, Ethiopia.
Passionate about building highly responsive, scalable, and high-performance web applications using React, Next.js, Node.js, Express, MongoDB, and Tailwind CSS.`
        });
        break;
      case 'projects':
        newHistory.push({
          type: 'output',
          text: `Featured Projects:
1. [WorkBridge] - Freelance job matching platform with Socket.io & MongoDB
2. [DDU Focus Community] - University student developer community platform
3. [Restaurant Menu] - Interactive dining menu with real-time cart ordering
4. [Raffle Draw System] - Provably fair digital raffle & prize drawing platform
5. [Travel Guide & Booking] - Multi-day tour discovery & itinerary booking app`
        });
        break;
      case 'skills':
        newHistory.push({
          type: 'output',
          text: `Tech Stack:
• Frontend: React, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Framer Motion, Redux
• Backend:  Node.js, Express.js, RESTful APIs, Socket.io, Java, C++
• Database: MongoDB (Mongoose), MySQL, Prisma
• Tools:    Git, GitHub, VS Code, Linux, Postman, Vercel`
        });
        break;
      case 'education':
        newHistory.push({
          type: 'output',
          text: `🎓 Education:
• Dire Dawa University (DDU) - B.Sc. in Software Engineering (4th Year / Senior)
• Focus: Software Architecture, Distributed Systems, Algorithms, Full-Stack Web Development, DBMS`
        });
        break;
      case 'contact':
        newHistory.push({
          type: 'output',
          text: `📫 Contact Coordinates:
• Email:    abdihope24@gmail.com
• Phone:    +251 907571527 (WhatsApp enabled)
• GitHub:   https://github.com/AbdiHope364
• LinkedIn: https://linkedin.com/in/abdihope
• Location: Dire Dawa, Ethiopia`
        });
        break;
      case 'hire':
      case 'sudo hire':
      case 'sudo hire abdi':
        newHistory.push({
          type: 'output',
          text: `🎉 ACCESS GRANTED: 100% Ready to Deliver!
Why hire Abdi?
✓ Fast learner with 2+ years building real production apps
✓ Strong command of modern React, Node.js, and Tailwind
✓ Focus on clean code, responsive UX, and prompt communication
✓ Available immediately for full-time, contract, or remote roles!`
        });
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        newHistory.push({
          type: 'error',
          text: `zsh: command not found: "${cleanCmd}". Type "help" for a list of available commands.`
        });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
  };

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Terminal Header Card */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <FiTerminal className="text-sm" /> Interactive Shell
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Developer Terminal
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm max-w-md mx-auto mt-1">
            Prefer CLI? Execute commands below to explore my profile like a developer.
          </p>
        </div>

        {/* Terminal Window */}
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800 bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm">
          {/* Top Window Bar */}
          <div className="bg-slate-950/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/90 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/90 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/90 inline-block"></span>
              <span className="ml-2 text-xs text-slate-400 font-medium hidden sm:inline">
                abdi@portfolio-shell: ~/abdi-abiot
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-emerald-400 font-semibold">
                bash 5.2
              </span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-5 h-72 sm:h-80 overflow-y-auto space-y-3 bg-slate-950/95">
            {history.map((item, idx) => (
              <div key={idx} className="leading-relaxed">
                {item.type === 'system' && (
                  <p className="text-slate-400 italic">{item.text}</p>
                )}
                {item.type === 'user' && (
                  <p className="text-emerald-400 font-bold">{item.text}</p>
                )}
                {item.type === 'output' && (
                  <pre className="text-slate-200 whitespace-pre-wrap font-mono pl-2 border-l-2 border-blue-500/40 my-1">
                    {item.text}
                  </pre>
                )}
                {item.type === 'error' && (
                  <p className="text-red-400 font-semibold">{item.text}</p>
                )}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Interactive Command Input */}
          <form onSubmit={handleSubmit} className="border-t border-slate-800 bg-slate-900/90 p-3 flex items-center gap-2">
            <span className="text-emerald-400 font-bold select-none pl-2">abdi@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help', 'projects', 'skills'..."
              className="flex-1 bg-transparent border-none text-white text-xs sm:text-sm focus:outline-none placeholder-slate-500"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <span>Run</span>
              <FiCornerDownLeft className="text-xs" />
            </button>
          </form>

          {/* Quick Command Chips */}
          <div className="bg-slate-950/80 px-4 py-2.5 border-t border-slate-800/60 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400 font-medium mr-1">Quick chips:</span>
            {availableCommands.map((c) => (
              <button
                key={c.cmd}
                type="button"
                onClick={() => handleCommand(c.cmd)}
                className="px-2.5 py-1 rounded bg-slate-800/80 hover:bg-blue-600/30 hover:text-blue-300 text-slate-300 text-[11px] font-mono border border-slate-700/60 transition-all cursor-pointer"
                title={c.desc}
              >
                {c.cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevTerminal;
