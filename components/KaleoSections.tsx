'use client';

import { motion } from 'framer-motion';

const KaleoSections = () => {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* The Land, The Spirit, The Vision - Full width sections */}
        <div className="space-y-20 mb-20">
          {[{
            title: 'The Land',
            body: 'Kaleo begins with the land — the rolling fields, still mornings, and the quiet rhythms of nature. This is a place where sheep graze under golden light, where time slows, and the earth reminds us what it means to be rooted.',
            image: '/images/land.jpg',
            alt: 'Kaleo Image - The Land'
          }, {
            title: 'The Spirit',
            body: 'There\'s a spirit here that lives in the details — the warmth of shared meals, the honesty of hard work, the echo of footsteps on wooden floors. It\'s in the stories passed down, in the breath between tasks, in the care behind every simple act.',
            image: '/images/spirit.jpg',
            alt: 'Kaleo Image - The Spirit'
          }, {
            title: 'The Vision',
            body: 'Our vision is to protect what matters — space, silence, beauty, and belonging. Kaleo is not just a place to visit, but a way of being. We invite those who seek intention, wonder, and a deeper kind of wealth to return to what truly nourishes.',
            image: '/images/vision.jpg',
            alt: 'Kaleo Image - The Vision'
          }].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <img src={item.image} alt={item.alt} className="w-full h-96 object-cover rounded-2xl" />
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h3 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6 font-[var(--font-display)]">{item.title}</h3>
                <p className="text-lg text-neutral-700 leading-relaxed">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Western Beauty blurb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[var(--muted)] rounded-3xl p-10 lg:p-16 text-center mb-20"
        >
          <h3 className="text-xl uppercase tracking-widest text-neutral-700 mb-3">western beauty</h3>
          <p className="text-lg lg:text-xl text-neutral-800 max-w-3xl mx-auto">
            Some moments speak louder than words — a trail through morning mist, a hand on a horse’s mane, the shadow of trees dancing on an old wooden floor.
          </p>
        </motion.div>

        {/* Events, Directions, Houses */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="events">
          {[{
            id: 'events',
            title: 'Events',
            body: 'Gather with intention — retreats, small weddings, and quiet celebrations in the open air.',
          }, {
            id: 'directions',
            title: 'Directions',
            body: 'Set among quiet hills and endless skies near Fredericksburg, Texas. Plan your route to the ranch.',
          }, {
            id: 'houses',
            title: 'Houses',
            body: 'Thoughtfully designed stays with warm materials and generous light — made for rest and presence.',
          }].map((item, index) => (
            <motion.div
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-3xl border border-[var(--border)] p-0 bg-white overflow-hidden"
            >
              <picture>
                <source srcSet={`/images/${item.id}.jpg`} type="image/jpeg" />
                <img src="/images/hero-ranch.svg" alt={item.title + ' image'} className="w-full h-40 object-cover" />
              </picture>
              <div className="p-8">
                <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
                <p className="text-neutral-700 mb-4">{item.body}</p>
                <a className="text-primary-700 font-medium" href={`/${item.id}`}>Learn more →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KaleoSections;


