'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Design' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'branding', label: 'Branding' },
    { id: 'ecommerce', label: 'E-commerce' }
  ];

  const projects = [
    {
      id: 1,
      title: 'TechFlow Dashboard',
      category: 'web',
      description: 'A comprehensive analytics dashboard for SaaS companies with real-time data visualization.',
      image: '/api/placeholder/600/400',
      tags: ['React', 'TypeScript', 'D3.js'],
      link: '#',
      github: '#'
    },
    {
      id: 2,
      title: 'Mindful Mobile',
      category: 'mobile',
      description: 'Meditation and wellness app with personalized content and progress tracking.',
      image: '/api/placeholder/600/400',
      tags: ['React Native', 'Firebase', 'UI/UX'],
      link: '#',
      github: '#'
    },
    {
      id: 3,
      title: 'EcoVibe Brand Identity',
      category: 'branding',
      description: 'Complete brand identity for sustainable fashion startup including logo and guidelines.',
      image: '/api/placeholder/600/400',
      tags: ['Brand Design', 'Logo', 'Guidelines'],
      link: '#',
      github: null
    },
    {
      id: 4,
      title: 'ShopSphere E-commerce',
      category: 'ecommerce',
      description: 'Modern e-commerce platform with advanced filtering and seamless checkout experience.',
      image: '/api/placeholder/600/400',
      tags: ['Next.js', 'Stripe', 'Tailwind'],
      link: '#',
      github: '#'
    },
    {
      id: 5,
      title: 'FinanceFlow Web App',
      category: 'web',
      description: 'Personal finance management tool with budget tracking and investment insights.',
      image: '/api/placeholder/600/400',
      tags: ['Vue.js', 'Node.js', 'MongoDB'],
      link: '#',
      github: '#'
    },
    {
      id: 6,
      title: 'FoodieFind Mobile',
      category: 'mobile',
      description: 'Restaurant discovery app with AR features and social sharing capabilities.',
      image: '/api/placeholder/600/400',
      tags: ['Flutter', 'AR Core', 'Firebase'],
      link: '#',
      github: '#'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Portfolio
          </motion.span>
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-lg lg:text-xl text-secondary max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Explore our latest work and see how we&apos;ve helped businesses achieve their digital goals.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-secondary hover:text-primary hover:shadow-md'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              layout
            >
              {/* Project Image */}
              <div className="relative overflow-hidden bg-gradient-to-br from-accent/10 to-primary/10 aspect-[4/3]">
                {/* Placeholder for project image */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-accent" />
                    </div>
                    <p className="text-primary font-semibold">{project.title}</p>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="flex gap-4">
                    <motion.a
                      href={project.link}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                    {project.github && (
                      <motion.a
                        href={project.github}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github className="w-5 h-5" />
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-secondary mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-muted text-secondary text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-secondary mb-8">
            Like what you see? Let&apos;s create something amazing together.
          </p>
          <motion.button
            className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent transition-colors duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;




