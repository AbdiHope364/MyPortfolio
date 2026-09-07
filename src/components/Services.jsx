import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiLayers, FiGlobe, FiShoppingCart, FiCpu, 
  FiDatabase, FiZap, FiCheck, FiArrowRight, FiShield
} from 'react-icons/fi';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'fullstack',
      icon: <FiLayers />,
      title: 'Full-Stack Web Development',
      badge: 'Core Specialty',
      gradient: 'from-blue-600 to-indigo-600',
      tagline: 'End-to-end custom web applications built for scale and performance.',
      whatIBuild: 'Custom SaaS platforms, client portals, and responsive web platforms using React, Next.js, Node.js, and Express.',
      whatYouReceive: 'Complete modular codebase, automated CI/CD setup, authenticated REST/GraphQL APIs, and responsive mobile-first UI.',
      businessImpact: 'Faster launch timelines, reduced technical debt, and a scalable foundation ready for thousands of active users.'
    },
    {
      id: 'business',
      icon: <FiGlobe />,
      title: 'Business Websites & Landing Pages',
      badge: 'High Conversion',
      gradient: 'from-cyan-500 to-blue-600',
      tagline: 'High-converting, ultra-fast showcase websites that turn visitors into paying clients.',
      whatIBuild: 'Startup landing pages, corporate agency websites, portfolio platforms, and dynamic marketing sites with Tailwind CSS.',
      whatYouReceive: 'Lighthouse 95+ performance scores, on-page SEO optimization, contact/lead-capture forms, and smooth micro-animations.',
      businessImpact: 'Builds instant brand credibility and drives higher inbound client conversion rates.'
    },
    {
      id: 'ecommerce',
      icon: <FiShoppingCart />,
      title: 'E-commerce & Ordering Systems',
      badge: 'Revenue Focused',
      gradient: 'from-emerald-500 to-teal-600',
      tagline: 'Frictionless shopping, dynamic digital menus, and streamlined checkout workflows.',
      whatIBuild: 'Custom online storefronts, digital restaurant menus with real-time cart calculations, raffle/ticket engines, and payment flows.',
      whatYouReceive: 'Product catalog filtering, cart state management, order status webhooks, and payment gateway integration.',
      businessImpact: 'Increases average order value and delivers a delightful purchasing journey.'
    },
    {
      id: 'admin',
      icon: <FiCpu />,
      title: 'Admin Dashboards & Internal Tools',
      badge: 'Efficiency',
      gradient: 'from-purple-600 to-pink-600',
      tagline: 'Command centers and analytics panels to operate your business effortlessly.',
      whatIBuild: 'Role-based access control (RBAC) portals, real-time metrics dashboards, CRM tools, and content management systems (CMS).',
      whatYouReceive: 'Protected administrative routes, data tables with pagination/filters, CSV export capabilities, and audit logs.',
      businessImpact: 'Saves hundreds of manual hours and gives leadership instant visibility into business metrics.'
    },
    {
      id: 'api',
      icon: <FiZap />,
      title: 'REST API & Real-Time WebSocket Services',
      badge: 'Scalable Backends',
      gradient: 'from-amber-500 to-orange-600',
      tagline: 'High-throughput APIs and live bi-directional messaging architectures.',
      whatIBuild: 'RESTful API endpoints, Socket.io chat infrastructure, third-party webhook integrations, and authentication microservices.',
      whatYouReceive: 'Clean Postman API documentation, JWT token security, rate limiting, and robust input validation schemas.',
      businessImpact: 'Powers seamless multi-platform communication between web, mobile, and external services.'
    },
    {
      id: 'database',
      icon: <FiDatabase />,
      title: 'Database Architecture & Optimization',
      badge: 'Reliability',
      gradient: 'from-rose-500 to-red-600',
      tagline: 'Rock-solid relational and NoSQL database modeling with sub-second queries.',
      whatIBuild: 'PostgreSQL, MongoDB, MySQL, and Prisma ORM schemas designed for high integrity and rapid reads.',
      whatYouReceive: 'Normalized relational schemas, aggregation pipelines, query indexing strategies, and automated migration scripts.',
      businessImpact: 'Guarantees zero data corruption and lightning-fast database responses under heavy loads.'
    },
  ];

  return (
    <section id="services" className="py-12 md:py-20 px-4 sm:px-6 md:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Services & Solutions
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How I Can Help Your Business
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-base max-w-xl mx-auto mt-2">
            Clear deliverables, production-grade engineering, and measurable business value for every project.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <div
              key={service.id}
              className="glass-effect rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all hover:border-blue-400/50 dark:hover:border-blue-500/30 hover:scale-[1.01] group"
            >
              <div>
                {/* Header Strip */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-r ${service.gradient} text-white flex items-center justify-center text-xl shadow-md shrink-0`}>
                    {service.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/60 dark:border-blue-800/50 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                    {service.badge}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {service.tagline}
                </p>

                {/* Three Core Value Breakdown Pillars */}
                <div className="space-y-2.5 pt-3 border-t border-slate-200/80 dark:border-gray-800/80 text-xs">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-gray-100 flex items-center gap-1.5 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span>What I Build:</span>
                    </div>
                    <p className="text-slate-600 dark:text-gray-400 text-[11px] leading-relaxed pl-3">
                      {service.whatIBuild}
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-slate-900 dark:text-gray-100 flex items-center gap-1.5 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>What You Receive:</span>
                    </div>
                    <p className="text-slate-600 dark:text-gray-400 text-[11px] leading-relaxed pl-3">
                      {service.whatYouReceive}
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-slate-900 dark:text-gray-100 flex items-center gap-1.5 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      <span>Business Impact:</span>
                    </div>
                    <p className="text-slate-600 dark:text-gray-400 text-[11px] leading-relaxed pl-3">
                      {service.businessImpact}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Request CTA */}
              <div className="pt-4 mt-4 border-t border-slate-200/80 dark:border-gray-800">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  <span>Request this service</span>
                  <FiArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Service Bottom Guarantee Banner */}
        <div className="mt-8 glass-effect rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-blue-500/20">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg shrink-0">
              <FiShield />
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                Client Satisfaction & Code Guarantee
              </div>
              <div className="text-[11px] text-slate-500 dark:text-gray-400">
                Clean git repository, fully documented setup, and post-launch support included with all deliverables.
              </div>
            </div>
          </div>

          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md hover:scale-105 transition-all shrink-0"
          >
            Start Your Project →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
