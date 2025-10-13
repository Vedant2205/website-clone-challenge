'use client';

import { motion } from 'framer-motion';

const BrandIcon = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img 
            src="/images/kaleo-icon.svg" 
            alt="Kaleo Icon" 
            className="w-16 h-16"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default BrandIcon;
