import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiCopy, FiExternalLink, FiClock, FiMessageSquare, FiUser, FiChevronRight } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [focusedElement, setFocusedElement] = useState(null);
  const [copiedText, setCopiedText] = useState(null);
  const [activeContact, setActiveContact] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [typingEffect, setTypingEffect] = useState('');
  const formRef = useRef(null);

  const contactInfo = [
    {
      type: 'email',
      label: 'Email',
      value: 'hello@abdiabiot.dev',
      icon: <FiMail className="text-lg" />,
      color: 'blue',
      description: 'Usually respond within 24 hours',
      actionLabel: 'Send Email',
      actionLink: 'mailto:hello@abdiabiot.dev'
    },
    {
      type: 'phone',
      label: 'Phone',
      value: '+251 9XX XXX XXX',
      icon: <FiPhone className="text-lg" />,
      color: 'green',
      description: 'Available Mon-Fri, 9AM-6PM',
      actionLabel: 'Call Now',
      actionLink: 'tel:+2519XXXXXX'
    },
    {
      type: 'location',
      label: 'Location',
      value: 'Addis Ababa, Ethiopia',
      icon: <FiMapPin className="text-lg" />,
      color: 'purple',
      description: 'Open to remote & onsite opportunities',
      actionLabel: 'View on Map',
      actionLink: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia'
    },
    {
      type: 'availability',
      label: 'Availability',
      value: 'Currently Available',
      icon: <FiClock className="text-lg" />,
      color: 'orange',
      description: 'Accepting new projects',
      actionLabel: 'Check Calendar',
      actionLink: '#'
    },
  ];

  const contactMethods = [
    {
      platform: 'LinkedIn',
      handle: '@abdihope',
      icon: '💼',
      color: 'from-blue-600 to-blue-800',
      link: 'https://linkedin.com/in/abdihope'
    },
    {
      platform: 'GitHub',
      handle: '@Abdi-Hope',
      icon: '💻',
      color: 'from-gray-700 to-gray-900',
      link: 'https://github.com/Abdi-Hope'
    },
    {
      platform: 'Twitter',
      handle: '@abdihope_dev',
      icon: '🐦',
      color: 'from-sky-500 to-blue-600',
      link: 'https://twitter.com/abdihope_dev'
    },
  ];

  // Typing effect for heading
  useEffect(() => {
    const text = "Let's Connect";
    let index = 0;
    
    const interval = setInterval(() => {
      setTypingEffect(text.substring(0, index));
      index++;
      if (index > text.length) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Handle focus management
  useEffect(() => {
    const handleFocus = (e) => {
      const id = e.target.closest('[data-interactive]')?.dataset.id;
      if (id) {
        setFocusedElement(id);
      }
    };

    const handleBlur = () => {
      setTimeout(() => {
        if (!document.activeElement.closest('[data-interactive]')) {
          setFocusedElement(null);
        }
      }, 100);
    };

    document.addEventListener('focusin', handleFocus);
    document.addEventListener('focusout', handleBlur);

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('focusout', handleBlur);
    };
  }, []);

  const handleFocus = (id) => {
    setFocusedElement(id);
  };

  const handleBlur = () => {
    setTimeout(() => {
      if (!document.activeElement?.closest('[data-interactive]')) {
        setFocusedElement(null);
      }
    }, 100);
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted:', formData);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setFormErrors({});
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(type);
      
      setTimeout(() => {
        setCopiedText(null);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const createRipple = (e) => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      transform: scale(0);
      animation: ripple 0.6s linear;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
    `;
    
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <section id="contact" className="py-12 md:py-16 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 relative inline-block"
            whileHover={{ scale: 1.02 }}
            tabIndex={0}
            onFocus={() => handleFocus('heading')}
            onBlur={handleBlur}
            style={{ outline: 'none' }}
          >
            {typingEffect}
            <span className="animate-pulse">|</span>
            <motion.div
              className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-opacity ${
                focusedElement === 'heading' ? 'opacity-100' : 'opacity-80'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8 }}
            />
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg lg:text-xl"
          >
            Have a project in mind? Let's discuss how we can{' '}
            <span className="text-blue-400 font-medium">bring your ideas to life</span>
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
                <FiMessageSquare className="text-blue-400" />
                Get in Touch
              </h3>
              
              <p className="text-gray-400 mb-6">
                Feel free to reach out through any of these channels. I'm always open to discussing new opportunities and creative ideas.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.type}
                  data-interactive="true"
                  data-id={`contact-${info.type}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileFocus={{ scale: 1.02, y: -2 }}
                  onMouseEnter={() => setActiveContact(info.type)}
                  onMouseLeave={() => setActiveContact(null)}
                  onFocus={() => handleFocus(`contact-${info.type}`)}
                  onBlur={handleBlur}
                  className={`glass-effect rounded-xl p-4 backdrop-blur-sm border border-gray-700/30 relative overflow-hidden group transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                    focusedElement === `contact-${info.type}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                  }`}
                  tabIndex={0}
                  style={{ outline: 'none' }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-${info.color}-500/5 to-transparent transition-opacity duration-300 ${
                    focusedElement === `contact-${info.type}` || activeContact === info.type ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg bg-${info.color}-500/20 flex items-center justify-center text-${info.color}-500`}>
                          {info.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{info.label}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <p className="text-gray-300">{info.value}</p>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(info.value, info.type)}
                              onFocus={() => handleFocus(`copy-${info.type}`)}
                              onBlur={handleBlur}
                              className={`w-6 h-6 rounded flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                                copiedText === info.type ? 'text-green-500' : 'text-gray-500 hover:text-gray-300'
                              }`}
                              aria-label={`Copy ${info.label}`}
                            >
                              <FiCopy className="text-sm" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <AnimatePresence>
                        {copiedText === info.type && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1"
                          >
                            <FiCheckCircle className="text-xs" />
                            Copied!
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-3">{info.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <a
                        href={info.actionLink}
                        target={info.actionLink.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className={`text-sm font-medium flex items-center gap-2 transition-colors ${
                          focusedElement === `contact-${info.type}` ? 'text-blue-400' : 'text-blue-500 hover:text-blue-400'
                        }`}
                      >
                        {info.actionLabel}
                        <FiExternalLink className="text-xs" />
                      </a>
                      
                      <div className={`w-2 h-2 rounded-full bg-${info.color}-500 ${activeContact === info.type ? 'animate-pulse' : ''}`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="font-bold text-lg mb-4">Connect on Social</h4>
              <div className="grid grid-cols-3 gap-3">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={method.platform}
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileFocus={{ scale: 1.05, y: -2 }}
                    onFocus={() => handleFocus(`social-${method.platform}`)}
                    onBlur={handleBlur}
                    className={`glass-effect rounded-lg p-3 text-center backdrop-blur-sm border border-gray-700/30 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                      focusedElement === `social-${method.platform}` ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                    }`}
                    tabIndex={0}
                  >
                    <div className="text-2xl mb-2">{method.icon}</div>
                    <div className="text-xs font-medium">{method.platform}</div>
                    <div className="text-xs text-gray-400 truncate">{method.handle}</div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
                <FiSend className="text-purple-400" />
                Send a Message
              </h3>
              
              <p className="text-gray-400 mb-6">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </div>

            <div className="glass-effect backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-gray-700/50">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    <FiUser className="inline mr-2 text-blue-400" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name-input')}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-gray-900/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      formErrors.name ? 'border-red-500/50' : 'border-gray-700/50 focus:border-transparent'
                    } ${
                      focusedElement === 'name-input' ? 'ring-2 ring-blue-500' : ''
                    }`}
                    required
                    tabIndex={0}
                    aria-invalid={!!formErrors.name}
                    aria-describedby={formErrors.name ? 'name-error' : undefined}
                  />
                  {formErrors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm mt-2 flex items-center gap-2"
                      id="name-error"
                    >
                      <FiCheckCircle className="text-xs" />
                      {formErrors.name}
                    </motion.p>
                  )}
                </div>
                
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    <FiMail className="inline mr-2 text-green-400" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email-input')}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-gray-900/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      formErrors.email ? 'border-red-500/50' : 'border-gray-700/50 focus:border-transparent'
                    } ${
                      focusedElement === 'email-input' ? 'ring-2 ring-blue-500' : ''
                    }`}
                    required
                    tabIndex={0}
                    aria-invalid={!!formErrors.email}
                    aria-describedby={formErrors.email ? 'email-error' : undefined}
                  />
                  {formErrors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm mt-2 flex items-center gap-2"
                      id="email-error"
                    >
                      <FiCheckCircle className="text-xs" />
                      {formErrors.email}
                    </motion.p>
                  )}
                </div>
                
                {/* Message Field */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    <FiMessageSquare className="inline mr-2 text-purple-400" />
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message-input')}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-gray-900/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${
                      formErrors.message ? 'border-red-500/50' : 'border-gray-700/50 focus:border-transparent'
                    } ${
                      focusedElement === 'message-input' ? 'ring-2 ring-blue-500' : ''
                    }`}
                    required
                    tabIndex={0}
                    aria-invalid={!!formErrors.message}
                    aria-describedby={formErrors.message ? 'message-error' : undefined}
                  />
                  {formErrors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm mt-2 flex items-center gap-2"
                      id="message-error"
                    >
                      <FiCheckCircle className="text-xs" />
                      {formErrors.message}
                    </motion.p>
                  )}
                </div>
                
                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02, y: -2 }}
                  whileFocus={{ scale: isSubmitting ? 1 : 1.02, y: -2 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  onClick={createRipple}
                  onFocus={() => handleFocus('submit-button')}
                  onBlur={handleBlur}
                  className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 ${
                    isSubmitting
                      ? 'bg-gray-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-blue-500/25'
                  }`}
                  tabIndex={0}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : submitSuccess ? (
                      <>
                        <FiCheckCircle className="text-xl" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <FiSend />
                        Send Message
                      </>
                    )}
                  </span>
                </motion.button>
              </form>

              {/* Success Message */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: 20, height: 0 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <FiCheckCircle className="text-green-500 text-xl" />
                        <div>
                          <h4 className="font-bold text-green-400">Message Sent Successfully!</h4>
                          <p className="text-green-300 text-sm mt-1">
                            Thank you for your message. I'll get back to you within 24 hours.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Response Time */}
              <div className="mt-6 pt-6 border-t border-gray-700/30">
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <FiClock className="text-blue-400" />
                    <span>Average Response Time:</span>
                  </div>
                  <span className="font-medium text-gray-300">24 Hours</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 text-center"
        >
          <div className="glass-effect rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/30">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Let's schedule a call to discuss your requirements and explore how we can work together.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileFocus={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                createRipple(e);
                // Scroll to form
                formRef.current?.scrollIntoView({ behavior: 'smooth' });
                document.getElementById('name-input')?.focus();
              }}
              onFocus={() => handleFocus('schedule-call')}
              onBlur={handleBlur}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full font-semibold text-white relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              tabIndex={0}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10">Schedule a Call</span>
              <FiChevronRight className="relative z-10" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;