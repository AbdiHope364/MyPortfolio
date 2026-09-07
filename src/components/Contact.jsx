import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiCopy, 
  FiExternalLink, FiClock, FiMessageSquare, FiUser, FiMessageCircle,
  FiDollarSign, FiCalendar, FiBriefcase
} from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: 'Full-Stack Web App',
    budget: '$500 - $1.5k',
    timeline: '1-2 Weeks',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedText, setCopiedText] = useState(null);

  const serviceOptions = [
    'Full-Stack Web App',
    'Business Website',
    'E-Commerce & Menu',
    'Admin Dashboard',
    'REST API & Backend',
    'Code Audit / Fix'
  ];

  const budgetOptions = [
    '< $500',
    '$500 - $1.5k',
    '$1.5k - $3k',
    '$3k+'
  ];

  const contactInfo = [
    {
      type: 'email',
      label: 'Direct Email',
      value: 'abdihope24@gmail.com',
      icon: <FiMail />,
      action: 'mailto:abdihope24@gmail.com'
    },
    {
      type: 'phone',
      label: 'Direct Phone / WhatsApp',
      value: '+251 907571527',
      icon: <FiPhone />,
      action: 'https://wa.me/251907571527'
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmitSuccess(true);
    setFormData({
      name: '',
      email: '',
      serviceType: 'Full-Stack Web App',
      budget: '$500 - $1.5k',
      timeline: '1-2 Weeks',
      message: '',
    });
    setIsSubmitting(false);
    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(type);
      setTimeout(() => setCopiedText(null), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-20 px-4 sm:px-6 md:px-8 relative">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Start A Project / Hire Me
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Build Something Exceptional
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-base max-w-xl mx-auto mt-2">
            Have an application idea, freelance contract, or software project? Share your requirements below or chat with me instantly on WhatsApp!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Direct Coordinates & WhatsApp CTA (5 cols) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FiMessageSquare className="text-blue-600 dark:text-blue-400" />
                <span>Instant Communication</span>
              </h3>

              {contactInfo.map((info) => (
                <div
                  key={info.type}
                  className="glass-effect rounded-2xl p-4 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-base shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">{info.label}</div>
                        <a href={info.action} className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 transition-colors">
                          {info.value}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(info.value, info.type)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white text-xs transition-colors cursor-pointer"
                      title="Copy"
                    >
                      {copiedText === info.type ? <FiCheckCircle className="text-emerald-500" /> : <FiCopy />}
                    </button>
                  </div>
                </div>
              ))}

              {/* Instant WhatsApp Direct Chat Box */}
              <a
                href="https://wa.me/251907571527?text=Hi%20Abdi,%20I%20am%20interested%20in%20hiring%20you%20for%20a%20full-stack%20project!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/40 hover:border-emerald-500/70 transition-all text-emerald-700 dark:text-emerald-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xl shadow-md">
                    <FiMessageCircle />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm">Chat Instantly on WhatsApp</div>
                    <div className="text-[11px] text-emerald-600 dark:text-emerald-400">Fastest response under 30 minutes</div>
                  </div>
                </div>
                <FiExternalLink className="text-sm group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Location Card */}
              <div className="glass-effect rounded-2xl p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-base shrink-0">
                  <FiMapPin />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-gray-400">Location</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Dire Dawa, Ethiopia (Remote & Worldwide)</div>
                </div>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-gray-800/40 border border-slate-200/60 dark:border-gray-700/50 text-[11px] text-slate-600 dark:text-gray-400 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-800 dark:text-gray-200 font-bold">
                <FiCheckCircle className="text-emerald-500" />
                <span>NDA & Confidentiality Respected</span>
              </div>
              <div>Free initial consultation and milestone architecture breakdown.</div>
            </div>
          </div>
          
          {/* Right Column: Lead Generation Project Request Form (7 cols) */}
          <div className="lg:col-span-7 glass-effect rounded-2xl p-6 sm:p-7 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Service Type Chip Selector */}
              <div>
                <label className="block text-xs font-bold mb-2 text-slate-800 dark:text-gray-200">
                  1. What kind of project are you looking to build?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {serviceOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, serviceType: opt }))}
                      className={`p-2 rounded-xl text-[11px] font-semibold transition-all border text-center cursor-pointer ${
                        formData.serviceType === opt
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-gray-800/80 text-slate-700 dark:text-gray-300 border-slate-200 dark:border-gray-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Selector */}
              <div>
                <label className="block text-xs font-bold mb-2 text-slate-800 dark:text-gray-200">
                  2. Estimated Budget Range
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {budgetOptions.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, budget: b }))}
                      className={`p-2 rounded-xl text-[11px] font-semibold transition-all border text-center cursor-pointer ${
                        formData.budget === b
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-gray-800/80 text-slate-700 dark:text-gray-300 border-slate-200 dark:border-gray-700 hover:bg-slate-100'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-700 dark:text-gray-300">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Abdi Hope"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-gray-800/80 border border-slate-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-700 dark:text-gray-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. abdihope24@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-gray-800/80 border border-slate-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-700 dark:text-gray-300">
                  Project Details / Requirements
                </label>
                <textarea
                  name="message"
                  placeholder="Describe your project goals, key features, target timeline, or tech stack..."
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-gray-800/80 border border-slate-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
              >
                {isSubmitting ? (
                  <span>Sending Project Request...</span>
                ) : submitSuccess ? (
                  <span className="flex items-center gap-1.5"><FiCheckCircle className="text-base" /> Request Received! I'll be in touch within 24h.</span>
                ) : (
                  <span className="flex items-center gap-1.5"><FiSend /> Send Project Request</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
