'use client';

import { motion } from 'framer-motion';

const BreathSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-[var(--background)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* BREATH Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-12 font-[var(--font-display)] tracking-wide"
        >
          BREATH
        </motion.h2>

        {/* Philosophy Statements */}
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl lg:text-2xl text-neutral-700 leading-relaxed"
          >
            Kaleo was born from the desire to return — to the land, to meaning, to something deeper than speed and noise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl text-neutral-400 my-8"
          >
            —
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl lg:text-2xl text-neutral-700 leading-relaxed"
          >
            Kaleo invites you to slow down — to move with purpose, to remember what life feels like when it breathes with meaning.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default BreathSection;
