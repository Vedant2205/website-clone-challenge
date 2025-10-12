'use client';

import { motion } from 'framer-motion';
import { 
  Palette, 
  Code, 
  Smartphone, 
  Search, 
  BarChart3, 
  Zap,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Brand Design',
      description: 'Create memorable brand identities that resonate with your audience and stand out in the market.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Build fast, responsive, and scalable websites that deliver exceptional user experiences.',
      features: ['Frontend Development', 'Backend Development', 'E-commerce', 'CMS Integration'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Develop native and cross-platform mobile applications that engage users on every device.',
      features: ['iOS Development', 'Android Development', 'React Native', 'Flutter'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Search,
      title: 'SEO & Marketing',
      description: 'Boost your online visibility and drive qualified traffic with data-driven marketing strategies.',
      features: ['SEO Optimization', 'Content Marketing', 'Social Media', 'PPC Campaigns'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Make informed decisions with comprehensive analytics and performance tracking solutions.',
      features: ['Data Analysis', 'Performance Tracking', 'Custom Dashboards', 'Reporting'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Zap,
      title: 'Consulting',
      description: 'Get expert guidance on digital strategy, technology choices, and business optimization.',
      features: ['Digital Strategy', 'Technology Audit', 'Process Optimization', 'Team Training'],
      color: 'from-yellow-500 to-amber-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Zap className="h-4 w-4" />
            Our Services
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            What We{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Do Best
            </span>
          </h2>
          
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive digital solutions to help your business thrive in the modern world. From design to development, we&apos;ve got you covered.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="h-8 w-8" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* Learn More Button */}
              <motion.button
                whileHover={{ x: 4 }}
                className="flex items-center gap-2 text-primary font-medium group-hover:text-primary/80 transition-colors duration-300"
              >
                Learn More
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 lg:mt-20"
        >
          <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg lg:text-xl mb-8 opacity-90">
              Let&apos;s discuss how we can help you achieve your digital goals.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;