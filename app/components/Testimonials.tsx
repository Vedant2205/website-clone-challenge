'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO, TechFlow Solutions',
      company: 'TechFlow',
      content: 'Kaleo transformed our digital presence completely. Their attention to detail and creative approach exceeded our expectations. The team delivered a stunning website that perfectly captures our brand essence.',
      rating: 5,
      image: '/api/placeholder/80/80'
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Founder, EcoVibe',
      company: 'EcoVibe',
      content: 'Working with Kaleo was an absolute pleasure. They understood our vision from day one and created a brand identity that truly resonates with our target audience. Highly recommended!',
      rating: 5,
      image: '/api/placeholder/80/80'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      position: 'Marketing Director, ShopSphere',
      company: 'ShopSphere',
      content: 'The e-commerce platform Kaleo built for us has significantly improved our conversion rates. Their user experience design is exceptional, and the technical execution is flawless.',
      rating: 5,
      image: '/api/placeholder/80/80'
    },
    {
      id: 4,
      name: 'David Thompson',
      position: 'Product Manager, FinanceFlow',
      company: 'FinanceFlow',
      content: 'Kaleo&apos;s team brought our complex financial app to life with an intuitive interface that our users love. Their expertise in both design and development is remarkable.',
      rating: 5,
      image: '/api/placeholder/80/80'
    }
  ];

  const clients = [
    { name: 'TechFlow', logo: 'TF' },
    { name: 'EcoVibe', logo: 'EV' },
    { name: 'ShopSphere', logo: 'SS' },
    { name: 'FinanceFlow', logo: 'FF' },
    { name: 'Mindful', logo: 'MF' },
    { name: 'FoodieFind', logo: 'FF' },
    { name: 'CreativeHub', logo: 'CH' },
    { name: 'DataViz', logo: 'DV' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background">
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
            Client Testimonials
          </motion.span>
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            className="text-lg lg:text-xl text-secondary max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
          </motion.p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-muted rounded-3xl p-8 lg:p-12 relative">
            {/* Quote Icon */}
            <motion.div
              className="absolute top-8 left-8 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Quote className="w-6 h-6 text-accent" />
            </motion.div>

            {/* Testimonial Content */}
            <motion.div
              key={currentTestimonial}
              className="text-center pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                  >
                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                  </motion.div>
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl lg:text-2xl text-primary mb-8 leading-relaxed italic">
  &ldquo;{testimonials[currentTestimonial].content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                {/* Avatar Placeholder */}
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-accent font-bold text-lg">
                    {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="text-left">
                  <div className="font-bold text-primary text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-secondary">
                    {testimonials[currentTestimonial].position}
                  </div>
                  <div className="text-accent font-semibold">
                    {testimonials[currentTestimonial].company}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Dots */}
            <div className="flex justify-center mt-8 gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? 'bg-accent' : 'bg-border'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-primary mb-2">
              Trusted by Industry Leaders
            </h3>
            <p className="text-secondary">
              Join the growing list of satisfied clients who trust us with their digital presence.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                className="flex items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center hover:bg-accent/10 transition-colors duration-200">
                  <span className="text-primary font-bold text-lg">
                    {client.logo}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-secondary mb-8">
            Ready to join our list of satisfied clients?
          </p>
          <motion.button
            className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent transition-colors duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Project Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;




