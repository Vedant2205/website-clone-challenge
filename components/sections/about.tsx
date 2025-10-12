'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Lightbulb, 
  Award,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const stats = [
    { number: '500+', label: 'Projects Delivered', icon: Target },
    { number: '98%', label: 'Client Retention', icon: Users },
    { number: '50+', label: 'Team Members', icon: Award },
    { number: '5+', label: 'Years Experience', icon: Lightbulb },
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We stay ahead of trends and embrace cutting-edge technologies to deliver solutions that set you apart from the competition.',
      icon: Lightbulb
    },
    {
      title: 'Client-Centric',
      description: 'Your success is our success. We work closely with you to understand your goals and deliver results that exceed expectations.',
      icon: Users
    },
    {
      title: 'Quality Focused',
      description: 'We never compromise on quality. Every project is delivered with meticulous attention to detail and the highest standards.',
      icon: Award
    }
  ];

  const achievements = [
    'Award-winning design team',
    'Certified development experts',
    'ISO 9001 quality certified',
    '24/7 customer support',
    '99.9% uptime guarantee',
    'Free consultation sessions'
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Users className="h-4 w-4" />
              About Kaleo
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              We&apos;re a{' '}
              <span className="text-gradient bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Creative Agency
              </span>{' '}
              with a Mission
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded in 2019, Kaleo has been at the forefront of digital innovation, helping businesses transform their ideas into powerful digital experiences. We combine creativity with technology to deliver solutions that not only look amazing but also drive real business results.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team of designers, developers, and strategists work together to create digital solutions that are both beautiful and functional. We believe in the power of great design and clean code to solve complex business challenges.
            </p>

            {/* Values */}
            <div className="space-y-6 mb-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{value.title}</h4>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.div>

          {/* Right Column - Stats & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg text-center group hover:shadow-xl transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Why Choose Kaleo?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;