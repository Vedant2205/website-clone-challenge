'use client';

import { motion } from 'framer-motion';
import { 
  Star, 
  Quote, 
  ArrowLeft, 
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      company: 'TechStart Inc.',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Kaleo transformed our digital presence completely. Their attention to detail and innovative approach helped us increase our online engagement by 300%. The team is professional, creative, and delivers beyond expectations.',
      project: 'E-commerce Platform Redesign'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Founder, GreenEnergy Co.',
      company: 'GreenEnergy Co.',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Working with Kaleo was a game-changer for our business. They understood our vision and brought it to life with stunning design and flawless functionality. Our conversion rates have improved dramatically.',
      project: 'Brand Identity & Website'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Marketing Director, Fashion Forward',
      company: 'Fashion Forward',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'The mobile app Kaleo developed for us exceeded all our expectations. The user experience is seamless, and our customers love the new features. Highly recommend their services!',
      project: 'Mobile App Development'
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'CTO, DataViz Solutions',
      company: 'DataViz Solutions',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Kaleo\'s technical expertise and creative vision combined perfectly for our analytics dashboard. The result is both beautiful and highly functional. They truly understand the balance between design and performance.',
      project: 'Analytics Dashboard'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '50+', label: 'Awards Won' },
    { number: '24/7', label: 'Support Available' }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const currentTestimonialData = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-gray-50">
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
            <Star className="h-4 w-4" />
            Client Testimonials
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            What Our{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm lg:text-base text-gray-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl relative overflow-hidden"
        >
          {/* Background Quote */}
          <div className="absolute top-8 right-8 text-gray-100 text-8xl font-serif">
            <Quote />
          </div>

          <div className="relative z-10">
            {/* Rating */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(currentTestimonialData.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-accent fill-current" />
              ))}
            </div>

            {/* Testimonial Text */}
            <blockquote className="text-lg lg:text-xl text-gray-700 mb-8 leading-relaxed">
              &ldquo;{currentTestimonialData.text}&rdquo;
            </blockquote>

            {/* Client Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {currentTestimonialData.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {currentTestimonialData.name}
                  </div>
                  <div className="text-gray-600">
                    {currentTestimonialData.role}
                  </div>
                  <div className="text-sm text-primary font-medium">
                    {currentTestimonialData.project}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevTestimonial}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-300"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextTestimonial}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-300"
                >
                  <ArrowRight className="h-5 w-5 text-gray-600" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-primary scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-8">
            Trusted by Industry Leaders
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {['TechStart Inc.', 'GreenEnergy Co.', 'Fashion Forward', 'DataViz Solutions'].map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-gray-500 font-medium text-lg"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 lg:mt-20"
        >
          <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-4xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-lg lg:text-xl mb-8 opacity-90">
              Let&apos;s work together to create something amazing for your business.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Start Your Project
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;