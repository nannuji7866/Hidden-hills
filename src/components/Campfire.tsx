import React from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Moon } from 'lucide-react';

export const Campfire = () => {
  return (
    <section id="campfire" className="relative py-32 px-6 overflow-hidden bg-forest">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&q=80&w=1920"
          alt="Campfire Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Animated Glows */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-burnt-orange/20 rounded-full blur-[120px] z-0"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden campfire-glow border-4 border-burnt-orange/30">
              <img
                src="https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&q=80&w=1200"
                alt="Bonfire Night"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Icons */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl"
            >
              <Flame className="w-8 h-8 text-burnt-orange" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Nightly Magic</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              Bonfire Nights <br />
              <span className="text-burnt-orange italic">Under the Stars</span>
            </h2>
            <p className="text-xl text-stone-300 font-light leading-relaxed mb-10">
              There's something primal and beautiful about gathering around a fire in the mountains. Share stories, roast marshmallows, and watch the Milky Way unfold above you.
            </p>
            
            <div className="glass-card bg-white/10 border-white/10 p-8 rounded-3xl mb-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-burnt-orange flex items-center justify-center">
                    <Moon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold">Campfire Setup</h4>
                    <p className="text-sm text-stone-400">Includes wood, seating & music</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold">₹500</span>
                  <p className="text-[10px] uppercase tracking-widest text-stone-400">Per Night</p>
                </div>
              </div>
              <label className="flex items-center gap-4 cursor-pointer group">
                <div className="relative">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-14 h-8 bg-white/20 rounded-full peer peer-checked:bg-burnt-orange transition-all"></div>
                  <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-all peer-checked:translate-x-6"></div>
                </div>
                <span className="text-sm font-medium group-hover:text-burnt-orange transition-colors">Add to my booking</span>
              </label>
            </div>

            <button className="bg-white text-forest px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-burnt-orange hover:text-white transition-all shadow-xl">
              Book Experience
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
