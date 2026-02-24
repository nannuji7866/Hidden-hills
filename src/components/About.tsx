import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-beige overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200"
                alt="Mountain Escape"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <motion.div
              animate={{ rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -right-6 bg-burnt-orange text-white p-8 rounded-full shadow-xl hidden md:block"
            >
              <p className="font-accent text-2xl leading-none">Chamba's<br />Best Kept<br />Secret</p>
            </motion.div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Welcome to Chamba</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              Your Hidden Escape <br />
              <span className="text-clay italic">in the Himalayas</span>
            </h2>
            <div className="space-y-6 text-lg text-forest/80 leading-relaxed">
              <p>
                Nestled in the heart of Chamba, Hidden Hills Homestay is more than just a place to sleep. It's a sanctuary where the air is pure, the views are endless, and the hospitality is as warm as a mountain bonfire.
              </p>
              <p>
                Whether you're looking for peaceful mountain vibes to recharge your soul, or an adventure experience that gets your heart racing, we've crafted every detail to make your stay unforgettable.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-display font-bold text-forest">100%</span>
                  <span className="text-xs uppercase tracking-widest text-stone-400">Peaceful Vibes</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-display font-bold text-forest">24/7</span>
                  <span className="text-xs uppercase tracking-widest text-stone-400">Local Hospitality</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
