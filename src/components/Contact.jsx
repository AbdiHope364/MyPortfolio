import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiCopy, FiExternalLink, FiClock, FiMessageSquare, FiUser, FiChevronRight } from 'react-icons/fi';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedText, setCopiedText] = useState(null);

  // COMPACT: Reduced contact info
  const contactInfo = [
    {
      type: 'email',
      label: 'Email',
      value: 'abdihope24@gmail.com',
      icon: <FiMail />,
      color: 'blue',
      description: '24-hour response',
      action: 'mailto:abdihope24@gmail.com'
    },
    {
      type: 'phone',
      label: 'Phone',
      value: '+251 907571527',
      icon: <FiPhone />,
      color: 'green',
      description: 'Available for calls',
      action: 'tel:+251907571527'
    },
  ];

  const socialLinks = [
    {
      platform: 'LinkedIn',
      handle: 'abdihope',
      icon: '💼',
      color: 'blue',
      link: 'https://linkedin.com/in/abdihope'
    },
    {
      platform: 'GitHub',
      handle: 'Abdi-Hope',
      icon: '💻',
      color: 'gray',
      link: 'https://github.com/Abdi-Hope'
    },
    {
      platform: 'Twitter',
      handle: 'abdihope_dev',
      icon: '🐦',
      color: 'sky',
      link: 'https://twitter.com/abdihope_dev'
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', formData);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 3000);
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
      setTimeout(() => setCopiedText(null), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section id="contact" className="py-8 md:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* COMPACT: Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-4xl font-bold mb-2">
            Let's Connect
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">
            Ready to discuss your project? Get in touch below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact Info - COMPACT */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FiMessageSquare className="text-blue-400" />
              Quick Contact
            </h3>
            
            {/* Contact Cards */}
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <motion.div
                  key={info.type}
                  whileHover={{ scale: 1.02 }}
                  className="glass-effect rounded-lg p-3 border border-gray-700/30"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-${info.color}-500/20 flex items-center justify-center text-${info.color}-500 flex-shrink-0`}>
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-medium text-sm">{info.label}</div>
                        <button
                          onClick={() => copyToClipboard(info.value, info.type)}
                          className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
                          aria-label={`Copy ${info.label}`}
                        >
                          {copiedText === info.type ? (
                            <FiCheckCircle className="text-green-500" />
                          ) : (
                            <FiCopy />
                          )}
                        </button>
                      </div>
                      <div className="text-sm text-gray-300 truncate">{info.value}</div>
                      <div className="text-xs text-gray-500 mt-1">{info.description}</div>
                      <a
                        href={info.action}
                        className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-2"
                      >
                        Contact via {info.label}
                        <FiExternalLink className="text-xs" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location Info */}
            <div className="glass-effect rounded-lg p-3 border border-gray-700/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-500 flex-shrink-0">
                  <FiMapPin />
                </div>
                <div>
                  <div className="font-medium text-sm mb-1">Location</div>
                  <div className="text-sm text-gray-300">Dire Dawa, Ethiopia</div>
                  <div className="text-xs text-gray-500 mt-1">Open to remote & onsite work</div>
                </div>
              </div>
            </div>

            {/* COMPACT: Social Links */}
            <div className="mt-4">
              <h4 className="font-bold text-sm mb-3">Social Links</h4>
              <div className="grid grid-cols-3 gap-2">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.platform}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className={`glass-effect rounded p-2 text-center border border-gray-700/30 hover:border-${social.color}-500/30 transition-colors`}
                  >
                    <div className="text-lg mb-1">{social.icon}</div>
                    <div className="text-xs truncate">{social.handle}</div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Contact Form - COMPACT */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FiSend className="text-purple-400" />
              Send Message
            </h3>
            
            <div className="glass-effect rounded-lg p-4 border border-gray-700/30">
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Name Field */}
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-300">
                    <FiUser className="inline mr-1 text-blue-400" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/50 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    required
                  />
                </div>
                
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-300">
                    <FiMail className="inline mr-1 text-green-400" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/50 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    required
                  />
                </div>
                
                {/* Message Field */}
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-300">
                    <FiMessageSquare className="inline mr-1 text-purple-400" />
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/50 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                    required
                  />
                </div>
                
                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className={`w-full py-2.5 rounded text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                    isSubmitting
                      ? 'bg-gray-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : submitSuccess ? (
                    <>
                      <FiCheckCircle />
                      Sent Successfully!
                    </>
                  ) : (
                    <>
                      <FiSend />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Response Time */}
                <div className="flex items-center justify-between text-xs text-gray-400 mt-3 pt-3 border-t border-gray-700/30">
                  <div className="flex items-center gap-1">
                    <FiClock className="text-blue-400" />
                    <span>Avg Response:</span>
                  </div>
                  <span className="font-medium text-gray-300">24 Hours</span>
                </div>
              </form>
            </div>

            {/* Quick Call CTA */}
            <div className="glass-effect rounded-lg p-4 border border-gray-700/30">
              <h4 className="font-bold text-sm mb-2">Schedule a Call</h4>
              <p className="text-gray-400 text-xs mb-3">
                Prefer a quick chat? Let's schedule a 15-minute call.
              </p>
              <motion.a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full text-sm font-medium hover:shadow-lg transition-shadow"
              >
                Book a Call
                <FiChevronRight />
              </motion.a>
            </div>
          </div>
        </div>

       

      </div>
    </section>
  );
};

export default Contact;