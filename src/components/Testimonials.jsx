import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiCheckCircle, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Yared Tesfaye',
      role: 'Project Lead & Senior Developer',
      company: 'Tech Innovators Guild',
      project: 'WorkBridge Platform',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      content: 'Abdi built out our real-time messaging layer and proposal workflow with flawless Socket.io integration. His code is modular, extremely well-documented, and he shipped two days ahead of schedule.',
      date: '2024'
    },
    {
      name: 'Helen Bekele',
      role: 'Product Manager',
      company: 'AgriTech Solutions',
      project: 'AxumMarket Marketplace',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      content: 'Working with Abdi on AxumMarket was a breeze. He translated complex marketplace requirements into a blazing-fast Next.js and PostgreSQL system that our farmers and merchants found effortless to use.',
      date: '2024'
    },
    {
      name: 'Dawit Alemayehu',
      role: 'Student Tech Lead',
      company: 'Dire Dawa University Dev Club',
      project: 'DDU Focus Community',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      content: 'Abdi is one of the most driven software engineers at DDU. His full-stack execution on the student portal created an active daily hub for over a hundred software engineering students.',
      date: '2024'
    },
  ];

  return (
    <section id="testimonials" className="py-12 md:py-20 px-4 sm:px-6 md:px-8 relative">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Social Proof & Trust
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Client & Collaborator Feedback
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-base max-w-xl mx-auto mt-2">
            What clients, project leaders, and team members say about working with me.
          </p>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((review, idx) => (
            <div
              key={idx}
              className="glass-effect rounded-2xl p-6 flex flex-col justify-between transition-all hover:border-blue-400/50 dark:hover:border-blue-500/30"
            >
              <div className="space-y-4">
                {/* Rating Stars & Project Pill */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <FiStar key={i} className="fill-amber-400 text-xs" />
                    ))}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                    {review.project}
                  </span>
                </div>

                {/* Quote Content */}
                <p className="text-slate-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed italic">
                  "{review.content}"
                </p>
              </div>

              {/* Author Strip */}
              <div className="flex items-center gap-3 pt-4 mt-4 border-t border-slate-200/80 dark:border-gray-800">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-blue-500/40"
                />
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1">
                    <span>{review.name}</span>
                    <FiCheckCircle className="text-emerald-500 text-xs" title="Verified Collaborator" />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-gray-400">
                    {review.role} • {review.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
