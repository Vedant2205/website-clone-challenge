'use client';

import { motion } from 'framer-motion';
import { Users, Award, Target, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: '500+', label: 'Happy Clients' },
    { icon: Award, number: '50+', label: 'Awards Won' },
    { icon: Target, number: '99%', label: 'Success Rate' },
    { icon: Heart, number: '24/7', label: 'Support' },
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We stay ahead of the curve with cutting-edge technologies and creative solutions.',
    },
    {
      title: 'Quality',
      description: 'Every project is crafted with meticulous attention to detail and excellence.',
    },
    {
      title: 'Collaboration',
      description: 'We work closely with our clients to ensure their vision becomes reality.',
    },
    {
      title: 'Results',
      description: 'Our focus is on delivering measurable results that drive business growth.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main heading and description */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-8 font-[var(--font-display)] leading-tight">
            Kaleo is more than a home — it's a living rhythm.
          </h2>
          <p className="text-xl lg:text-2xl text-neutral-700 max-w-4xl mx-auto leading-relaxed">
            Open fields. Wooden fences weathered by time. Horses grazing at dawn. Smoke curling from the hearth as dusk settles in.
          </p>
        </div>
        
        {/* Introduction Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img src="/images/intro1.jpg" alt="Ranch Photo 1" className="w-full h-80 object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img src="/images/intro2.jpg" alt="Ranch Photo 2" className="w-full h-80 object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img src="/images/intro3.jpg" alt="Ranch Photo 3" className="w-full h-80 object-cover" />
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6"
            >
              About Us
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
              We&apos;re Passionate About Creating{' '}
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Digital Excellence
              </span>
            </h2>

            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              Founded in 2019, Kaleo has been at the forefront of digital innovation,
              helping businesses transform their ideas into powerful digital experiences.
              Our team of designers, developers, and strategists work together to create
              solutions that not only look amazing but also drive real business results.
            </p>

            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              We believe in the power of great design and seamless user experiences.
              Every project we undertake is an opportunity to push boundaries and create
              something truly exceptional that our clients can be proud of.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-sm text-neutral-600">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Work With Us
            </motion.button>
          </motion.div>

          {/* Right Column - Stats & Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl transform rotate-3"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-primary-200 to-accent-200 rounded-3xl transform -rotate-3"></div>
            
            {/* Main Content Card */}
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <stat.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div className="text-2xl font-bold text-neutral-900 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-neutral-600 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Team Image Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="relative h-64 bg-gradient-to-br from-primary-200 to-accent-200 rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/20"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-lg font-semibold mb-1">Our Amazing Team</h4>
                  <p className="text-sm opacity-90">Creative minds working together</p>
                </div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute top-8 left-8 w-6 h-6 bg-white/30 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                  className="absolute bottom-8 right-8 w-4 h-4 bg-white/25 rounded-full"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;