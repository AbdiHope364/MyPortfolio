import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiCopy, 
  FiExternalLink, FiClock, FiMessageSquare, FiUser, FiMessageCircle, FiSmile
} from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Freelance Web App',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedText, setCopiedText] = useState(null);

  const projectTypes = [
    'Freelance Web App',
    'Full-Time Role',
    'Frontend / UI Redesign',
    'Consulting / Coffee Chat'
  ];

  const contactInfo = [
    {
      type: 'email',
      label: 'Email Address',
      value: 'abdihope24@gmail.com',
      icon: <FiMail />,
      description: 'Quick 24-hour turnaround',
      action: 'mailto:abdihope24@gmail.com'
    },
    {
      type: 'phone',
      label: 'Direct Phone / WhatsApp',
      value: '+251 907571527',
      icon: <FiPhone />,
      description: 'Call or WhatsApp chat',
      action: 'https://wa.me/251907571527'
    },
  ];

  const socialLinks = [
    {
      platform: 'GitHub',
      handle: 'AbdiHope364',
      icon: '💻',
      link: 'https://github.com/AbdiHope364'
    },
    {
      platform: 'LinkedIn',
      handle: 'abdihope',
      icon: '💼',
      link: 'https://linkedin.com/in/abdihope'
    },
    {
      platform: 'Twitter',
      handle: 'abdihope_dev',
      icon: '🐦',
      link: 'https://twitter.com/abdihope_dev'
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulated submission delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', projectType: 'Freelance Web App', message: '' });
    setIsSubmitting(false);
    
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(type);
      setTimeout(() => setCopiedText(null), 1800);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Let's Collaborate
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Start a Conversation
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Got an idea, a freelance project, or an engineering role? Fill in the form or reach out directly!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Left Column: Direct Contacts & Channels */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <FiMessageSquare className="text-blue-600 dark:text-blue-400" />
              Direct Coordinates
            </h3>
            
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <motion.div
                  key={info.type}
                  whileHover={{ scale: 1.01 }}
                  className="glass-effect rounded-2xl p-4 sm:p-5 transition-all"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg shrink-0">
                      {info.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <div className="font-semibold text-xs text-slate-500 dark:text-gray-400">{info.label}</div>
                        <button
                          onClick={() => copyToClipboard(info.value, info.type)}
                          className="text-slate-400 hover:text-slate-700 dark:hover:text-gray-200 text-xs flex items-center gap-1 transition-colors p-1 cursor-pointer"
                          aria-label={`Copy ${info.label}`}
                          title="Copy to clipboard"
                        >
                          {copiedText === info.type ? (
                            <span className="text-emerald-500 text-xs flex items-center gap-1 font-medium"><FiCheckCircle /> Copied!</span>
                          ) : (
                            <FiCopy className="text-xs" />
                          )}
                        </button>
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">{info.value}</div>
                      <div className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">{info.description}</div>
                      <a
                        href={info.action}
                        target={info.action.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 mt-2"
                      >
                        <span>{info.type === 'phone' ? 'Chat on WhatsApp' : 'Open in Email Client'}</span>
                        <FiExternalLink className="text-[10px]" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Instant WhatsApp Quick Button */}
            <a
              href="https://wa.me/251907571527?text=Hi%20Abdi,%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-500/60 transition-all text-emerald-700 dark:text-emerald-300"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-lg shadow-sm">
                  <FiMessageCircle />
                </div>
                <div>
                  <div className="font-bold text-sm">Instant WhatsApp Message</div>
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400">Usually replies in under 1 hour</div>
                </div>
              </div>
              <FiExternalLink className="text-sm" />
            </a>

            {/* Location Info */}
            <div className="glass-effect rounded-2xl p-4 sm:p-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-lg shrink-0">
                  <FiMapPin />
                </div>
                <div>
                  <div className="font-semibold text-xs text-slate-500 dark:text-gray-400 mb-0.5">Location & Availability</div>
                  <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Dire Dawa, Ethiopia</div>
                  <div className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Available for full-time remote positions, contracts, and hybrid opportunities globally.</div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-2">
              <h4 className="font-bold text-xs sm:text-sm text-slate-700 dark:text-gray-300 mb-3">Connect on Social Media</h4>
              <div className="grid grid-cols-3 gap-2.5">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.platform}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="glass-effect rounded-xl p-3 text-center transition-all hover:border-blue-400/50 dark:hover:border-blue-500/30 hover:shadow-md cursor-pointer"
                  >
                    <div className="text-lg mb-0.5">{social.icon}</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-gray-200">{social.platform}</div>
                    <div className="text-[10px] text-slate-500 dark:text-gray-400 truncate">@{social.handle}</div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column: Interactive Form */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <FiSend className="text-indigo-600 dark:text-purple-400" />
              Send a Direct Message
            </h3>
            
            <div className="glass-effect rounded-2xl p-5 sm:p-6 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Project Type Chips */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-slate-700 dark:text-gray-300">
                    What can I help you with?
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, projectType: type }))}
                        className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                          formData.projectType === type
                            ? 'bg-blue-50 dark:bg-blue-900/40 border-blue-500 text-blue-700 dark:text-blue-300 font-bold'
                            : 'bg-slate-50/80 dark:bg-gray-800/40 border-slate-200 dark:border-gray-700 text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Field */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-slate-700 dark:text-gray-300">
                    <FiUser className="inline mr-1 text-blue-600 dark:text-blue-400" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Abdi Hope"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
                
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-slate-700 dark:text-gray-300">
                    <FiMail className="inline mr-1 text-emerald-600 dark:text-green-400" />
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. abdihope24@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
                
                {/* Message Field */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300">
                      <FiMessageSquare className="inline mr-1 text-purple-600 dark:text-purple-400" />
                      Message Details
                    </label>
                    <span className="text-[10px] text-slate-400">
                      {formData.message.length} chars
                    </span>
                  </div>
                  <textarea
                    name="message"
                    placeholder="Describe your project, goals, timeline, or inquiries..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                    required
                  />
                </div>
                
                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                  className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 text-white shadow-lg transition-all cursor-pointer ${
                    isSubmitting
                      ? 'bg-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/25'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending Your Message...</span>
                    </>
                  ) : submitSuccess ? (
                    <>
                      <FiCheckCircle className="text-base" />
                      <span>Message Sent Successfully!</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="text-base" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </motion.button>

                {/* Response Time Notice */}
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-gray-400 pt-2 border-t border-slate-200/80 dark:border-gray-800">
                  <div className="flex items-center gap-1.5">
                    <FiClock className="text-blue-600 dark:text-blue-400" />
                    <span>Average Response:</span>
                  </div>
                  <span className="font-semibold text-slate-800 dark:text-gray-200">Within 24 Hours</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
