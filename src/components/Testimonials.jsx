import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight, FiMessageSquare } from 'react-icons/fi';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Yared Tesfaye',
      role: 'Frontend Collaborator & DDU Peer',
      content: 'Abdi is an exceptionally fast learner and dedicated developer. His work on community web apps and React components made our team deliverables smooth and on time.',
      rating: 5,
      project: 'DDU Focus Community & Web Apps'
    },
    {
      name: 'Biruk Hailu',
      role: 'Software Project Partner',
      content: 'Working with Abdi on the WorkBridge platform was great. He solved complex Socket.io state management challenges and crafted a responsive UI that works seamlessly across all phone screens.',
      rating: 5,
      project: 'WorkBridge Job Platform'
    },
    {
      name: 'Selamawit Bekele',
      role: 'Client & Restaurant Manager',
      content: 'The digital menu app Abdi developed for our dining service transformed our customer experience. Fast loading, beautiful design, and very intuitive for non-tech customers.',
      rating: 5,
      project: 'Restaurant Interactive Menu'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-50 dark:bg-yellow-950/50 border border-yellow-200 dark:border-yellow-800/50 text-yellow-600 dark:text-yellow-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <FiStar className="text-xs" /> Endorsements & Feedback
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            What Collaborators Say
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm max-w-md mx-auto mt-1">
            Feedback from team partners, peer engineers, and client projects
          </p>
        </div>

        {/* Carousel Card */}
        <div className="glass-effect rounded-2xl p-6 sm:p-8 relative border border-slate-200 dark:border-gray-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-1 text-yellow-400">
              {[...Array(current.rating)].map((_, i) => (
                <FiStar key={i} className="fill-current text-sm sm:text-base" />
              ))}
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/40">
              {current.project}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <p className="text-sm sm:text-base text-slate-700 dark:text-gray-200 italic leading-relaxed">
                "{current.content}"
              </p>

              <div className="pt-2 border-t border-slate-200/70 dark:border-gray-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {current.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    {current.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-end gap-2 mt-4">
            <button
              onClick={handlePrev}
              aria-label="Previous review"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next review"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
