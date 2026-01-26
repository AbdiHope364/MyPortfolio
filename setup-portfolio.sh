#!/bin/bash

echo "🎨 Creating Professional Portfolio Structure..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install -D tailwindcss postcss autoprefixer @vitejs/plugin-react
npx tailwindcss init -p
npm install framer-motion react-icons react-intersection-observer react react-dom

# Create directory structure
echo "📁 Creating project structure..."
mkdir -p src/{assets,components,constants,styles} public/images

# Create package.json
cat > package.json << 'PACKAGE_EOF'
{
  "name": "personal-portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^10.16.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-icons": "^4.12.0",
    "react-intersection-observer": "^9.5.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "vite": "^5.0.8"
  }
}
PACKAGE_EOF

# Create Tailwind config
cat > tailwind.config.js << 'TW_EOF'
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#1E293B",
        accent: "#F59E0B",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
TW_EOF

# Create PostCSS config
cat > postcss.config.js << 'POSTCSS_EOF'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
POSTCSS_EOF

# Create Vite config
cat > vite.config.js << 'VITE_EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
VITE_EOF

# Create index.html
cat > index.html << 'HTML_EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>John Doe | Portfolio</title>
    <meta name="description" content="Professional portfolio of John Doe - Full Stack Developer">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
      * { font-family: 'Inter', sans-serif; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
HTML_EOF

# Create main.jsx
cat > src/main.jsx << 'MAIN_EOF'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
MAIN_EOF

# Create globals.css
cat > src/styles/globals.css << 'CSS_EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply bg-gradient-to-br from-gray-900 to-black text-gray-100;
  }
}

@layer components {
  .section-padding {
    @apply px-4 md:px-8 lg:px-16 py-12 md:py-20;
  }
  
  .gradient-text {
    @apply bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent;
  }
  
  .glass-effect {
    @apply backdrop-blur-md bg-white/5 border border-white/10;
  }
}
CSS_EOF

# Create App.jsx
cat > src/App.jsx << 'APP_EOF'
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/globals.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
APP_EOF

# Create Header component
cat > src/components/Header.jsx << 'HEADER_EOF'
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiHome, FiUser, FiCode, FiMail, FiFolder } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'Home', icon: <FiHome />, href: '#home' },
    { name: 'About', icon: <FiUser />, href: '#about' },
    { name: 'Skills', icon: <FiCode />, href: '#skills' },
    { name: 'Projects', icon: <FiFolder />, href: '#projects' },
    { name: 'Contact', icon: <FiMail />, href: '#contact' },
  ];

  const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com' },
    { icon: <FaLinkedin />, href: 'https://linkedin.com' },
    { icon: <FaTwitter />, href: 'https://twitter.com' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 \${
      scrolled ? 'glass-effect py-3' : 'py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <span className="font-bold text-xl">JP</span>
            </div>
            <span className="font-bold text-xl gradient-text">John Doe</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 hover:text-primary transition-colors duration-300 group"
              >
                <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all"
              >
                {link.icon}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 glass-effect rounded-lg p-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/10"
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              ))}
              <div className="flex justify-center space-x-4 pt-4 border-t border-white/10">
                {socialLinks.map((link, index) => (
                  <a key={index} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
HEADER_EOF

# Create Hero component
cat > src/components/Hero.jsx << 'HERO_EOF'
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen relative overflow-hidden section-padding flex items-center">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm <span className="gradient-text">John Doe</span>
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-300">
              Full Stack Developer
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl">
              I create exceptional digital experiences. With 5+ years of expertise in modern web technologies, 
              I transform ideas into performant and scalable applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-primary to-cyan-500 rounded-full font-semibold flex items-center space-x-2"
            >
              <span>Get In Touch</span>
              <FiArrowRight />
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              download
              className="px-8 py-3 glass-effect rounded-full font-semibold flex items-center space-x-2"
            >
              <FiDownload />
              <span>Download CV</span>
            </motion.a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8">
            {[
              { value: '50+', label: 'Projects' },
              { value: '5+', label: 'Years Exp' },
              { value: '100%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 glass-effect rounded-xl">
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-spin-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full"></div>
            </div>
            
            <div className="absolute inset-8 rounded-full border-2 border-cyan-500/30 animate-spin-slow" style={{ animationDirection: 'reverse' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-cyan-500 rounded-full"></div>
            </div>
            
            <div className="absolute inset-16 rounded-full overflow-hidden border-4 border-white/10 bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center">
              <span className="text-4xl font-bold">JD</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
HERO_EOF

# Create Skills component
cat > src/components/Skills.jsx << 'SKILLS_EOF'
import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiCloud, FiLayers } from 'react-icons/fi';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <FiCode />,
      skills: [
        { name: 'React', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Backend',
      icon: <FiDatabase />,
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 75 },
      ],
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="glass-effect rounded-2xl p-6"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br \${category.color} flex items-center justify-center text-2xl mb-6`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-6">{category.title}</h3>
              
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">{skill.name}</span>
                      <span className="text-sm gradient-text font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: \`\${skill.level}%\` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={\`h-full bg-gradient-to-r \${category.color} rounded-full\`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
SKILLS_EOF

# Create Footer component
cat > src/components/Footer.jsx << 'FOOTER_EOF'
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <span className="font-bold">JD</span>
              </div>
              <span className="font-bold text-lg">John Doe</span>
            </div>
            <p className="text-gray-400 text-sm">
              Full Stack Developer & Digital Creator
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center">
            Made with <FaHeart className="text-red-500 mx-2" /> by John Doe © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
FOOTER_EOF

# Create placeholder components
cat > src/components/About.jsx << 'ABOUT_EOF'
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Passionate developer with expertise in creating exceptional digital experiences
          </p>
        </motion.div>
        
        <div className="glass-effect rounded-2xl p-8 text-center">
          <p className="text-lg">About section content will go here</p>
        </div>
      </div>
    </section>
  );
};

export default About;
ABOUT_EOF

cat > src/components/Projects.jsx << 'PROJECTS_EOF'
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projects <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Some of my recent work that I'm proud of
          </p>
        </motion.div>
        
        <div className="glass-effect rounded-2xl p-8 text-center">
          <p className="text-lg">Projects section content will go here</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
PROJECTS_EOF

cat > src/components/Contact.jsx << 'CONTACT_EOF'
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Let's work together on your next project
          </p>
        </motion.div>
        
        <div className="glass-effect rounded-2xl p-8 text-center">
          <p className="text-lg">Contact form will go here</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
CONTACT_EOF

echo "✅ Portfolio structure created!"
echo ""
echo "📋 Next steps:"
echo "1. Install dependencies: npm install"
echo "2. Start development server: npm run dev"
echo "3. Open browser at: http://localhost:5173"
echo ""
echo "💡 Customize the components with your own content!"
