'use client';

import { motion } from 'framer-motion';
import { Award, Users, Target, Lightbulb } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, number: '25+', label: 'Awards Won', description: 'Industry recognition' },
    { icon: Users, number: '150+', label: 'Happy Clients', description: 'Worldwide partnerships' },
    { icon: Target, number: '500+', label: 'Projects', description: 'Successfully delivered' },
    { icon: Lightbulb, number: '8+', label: 'Years', description: 'Of innovation' }
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We push boundaries and explore new possibilities to deliver cutting-edge solutions that set you apart from the competition.'
    },
    {
      title: 'Client-Centric',
      description: 'Your success is our priority. We work closely with you to understand your goals and deliver results that exceed expectations.'
    },
    {
      title: 'Quality Driven',
      description: 'We maintain the highest standards in everything we do, from initial concept to final delivery and ongoing support.'
    },
    {
      title: 'Collaborative Spirit',
      description: 'We believe in the power of teamwork, both within our agency and in partnership with our clients.'
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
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
              About Kaleo
            </motion.span>
            
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
            >
              Crafting Digital Excellence Since 2016
            </motion.h2>
            
            <motion.div
              className="space-y-4 text-lg text-secondary leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p>
                At Kaleo, we believe that great design has the power to transform businesses and create meaningful connections between brands and their audiences. Founded with a passion for innovation and creativity, we&apos;ve grown into a leading creative agency that specializes in delivering exceptional digital experiences.
              </p>
              <p>
                Our team of talented designers, developers, and strategists work collaboratively to bring your vision to life. We combine artistic creativity with technical expertise to create solutions that not only look stunning but also drive real business results.
              </p>
              <p>
                From startups to Fortune 500 companies, we&apos;ve helped businesses across industries establish their digital presence and achieve their goals through thoughtful design and strategic thinking.
              </p>
            </motion.div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <button className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-accent transition-colors duration-300 shadow-lg hover:shadow-xl">
                Learn More About Us
              </button>
            </motion.div>
          </motion.div>

          {/* Image/Visual Content */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl p-8 lg:p-12">
              {/* Placeholder for team image or office photo */}
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-accent/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-accent" />
                  </div>
                  <p className="text-primary font-semibold text-lg">Our Creative Team</p>
                  <p className="text-secondary">Passionate professionals dedicated to your success</p>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <stat.icon className="w-8 h-8 text-accent" />
              </motion.div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-primary mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-secondary">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <motion.h3
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Core Values
            </motion.h3>
            <motion.p
              className="text-lg text-secondary max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
            >
              The principles that guide everything we do and shape our approach to every project.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-muted rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
              >
                <h4 className="text-xl font-bold text-primary mb-4">
                  {value.title}
                </h4>
                <p className="text-secondary leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;