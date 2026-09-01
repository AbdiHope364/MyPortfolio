import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiCopy, 
  FiExternalLink, FiClock, FiMessageSquare, FiUser, FiMessageCircle
} from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedText, setCopiedText] = useState(null);

  const contactInfo = [
    {
      type: 'email',
      label: 'Email',
      value: 'abdihope24@gmail.com',
      icon: <FiMail />,
      action: 'mailto:abdihope24@gmail.com'
    },
    {
      type: 'phone',
      label: 'Phone / WhatsApp',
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
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    setTimeout(() => setSubmitSuccess(false), 3000);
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
    <section id="contact" className="py-10 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            Get In Touch
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Talk
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm max-w-md mx-auto mt-1">
            Have a project or job opportunity? Send a quick message or chat on WhatsApp!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Column: Direct Contacts */}
          <div className="space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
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
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{info.value}</div>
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

              {/* Instant WhatsApp CTA */}
              <a
                href="https://wa.me/251907571527?text=Hi%20Abdi,%20I%20saw%20your%20portfolio%20and%20wanted%20to%20reach%20out!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-500/60 transition-all text-emerald-700 dark:text-emerald-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-base">
                    <FiMessageCircle />
                  </div>
                  <div>
                    <div className="font-bold text-xs">Direct WhatsApp Chat</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Fast response</div>
                  </div>
                </div>
                <FiExternalLink className="text-xs" />
              </a>

              {/* Location Badge */}
              <div className="glass-effect rounded-2xl p-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-sm shrink-0">
                  <FiMapPin />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-gray-400">Location</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Dire Dawa, Ethiopia (Remote Friendly)</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Fast Form */}
          <div className="glass-effect rounded-2xl p-5 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-3">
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
                  className="w-full px-3 py-2 bg-slate-50/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="w-full px-3 py-2 bg-slate-50/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-700 dark:text-gray-300">
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Your message or project inquiry..."
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : submitSuccess ? (
                  <span className="flex items-center gap-1"><FiCheckCircle /> Sent Successfully!</span>
                ) : (
                  <span className="flex items-center gap-1"><FiSend /> Send Message</span>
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
