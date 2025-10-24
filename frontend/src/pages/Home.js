import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code2, Database, Layers, Wrench } from 'lucide-react';
import { mockData } from '../mock';

const Home = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'skills', 'experience', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#151515] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#151515]/80 backdrop-blur-md border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-semibold"
            >
              ADL
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-8"
            >
              {['Home', 'Projects', 'Skills', 'Experience', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm hover:text-white transition-colors ${
                    activeSection === item.toLowerCase() ? 'text-white' : 'text-[#aaa]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
            >
              {mockData.hero.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-2xl md:text-3xl text-[#aaa] mb-4"
            >
              {mockData.hero.title}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg text-[#717171] max-w-2xl mx-auto mb-12"
            >
              {mockData.hero.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex gap-4 justify-center"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-white text-[#151515] px-8 py-3 rounded-full font-medium hover:bg-[#e0e0e0] transition-colors"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-[#151515] transition-colors"
              >
                Contact Me
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12"
          >
            Featured Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="rounded-lg p-6 cursor-pointer group"
                style={{ backgroundColor: project.bgColor, color: project.textColor }}
              >
                <h3 className="text-xl font-semibold mb-3 group-hover:underline">
                  {project.title}
                </h3>
                <p className="opacity-70 mb-4 text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((cat, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full border"
                      style={{ borderColor: project.textColor }}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={16} />
                  <span className="text-sm">View Project</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12"
          >
            Skills & Technologies
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.skills.map((skillGroup, index) => {
              const icons = [Code2, Layers, Database, Wrench];
              const Icon = icons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-[#151515] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#4a4a4a] transition-colors"
                >
                  <Icon className="mb-4" size={32} />
                  <h3 className="text-xl font-semibold mb-4">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-sm px-3 py-1 bg-[#2a2a2a] rounded-full text-[#aaa]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12"
          >
            Work Experience
          </motion.h2>
          <div className="space-y-8">
            {mockData.experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="border-l-2 border-[#2a2a2a] pl-6 pb-8 hover:border-white transition-colors"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-2xl font-semibold">{exp.title}</h3>
                  <span className="text-[#aaa] text-sm">{exp.period}</span>
                </div>
                <p className="text-[#aaa] mb-3">{exp.company}</p>
                <p className="text-[#717171]">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#aaa] mb-8 leading-relaxed"
          >
            {mockData.about.bio}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {mockData.about.highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-[#151515] p-4 rounded-lg"
              >
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-[#aaa]">{highlight}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#aaa] mb-12"
          >
            Feel free to reach out for collaborations or just a friendly hello
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            <a
              href={`mailto:${mockData.contact.email}`}
              className="flex flex-col items-center gap-3 p-6 bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a] transition-colors"
            >
              <Mail size={32} />
              <span className="text-[#aaa]">{mockData.contact.email}</span>
            </a>
            <a
              href={`tel:${mockData.contact.phone}`}
              className="flex flex-col items-center gap-3 p-6 bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a] transition-colors"
            >
              <Phone size={32} />
              <span className="text-[#aaa]">{mockData.contact.phone}</span>
            </a>
            <div className="flex flex-col items-center gap-3 p-6 bg-[#1a1a1a] rounded-lg">
              <MapPin size={32} />
              <span className="text-[#aaa]">{mockData.contact.location}</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex gap-6 justify-center"
          >
            <a
              href={mockData.contact.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#1a1a1a] rounded-full hover:bg-white hover:text-[#151515] transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href={mockData.contact.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#1a1a1a] rounded-full hover:bg-white hover:text-[#151515] transition-colors"
            >
              <Linkedin size={24} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto text-center text-[#717171]">
          <p>&copy; 2025 Ari Dwi Lesmana. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;