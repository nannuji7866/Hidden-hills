import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=1920"
          alt="Peaceful Mountain Sunset"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 mountain-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-accent text-3xl md:text-4xl text-burnt-orange mb-4 block">
            More Than a Stay — It’s a Mountain Story.
          </span>
          <h1 className="text-5xl md:text-8xl text-white mb-6 leading-[1.1] tracking-tight">
            Escape the Noise.<br />
            <span className="text-beige">Live the Hills.</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 font-light mb-10 tracking-widest uppercase">
            Stay. Ride. Unwind.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/rooms"
                className="inline-block bg-burnt-orange text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-clay transition-all shadow-lg"
              >
                Book Your Stay
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/bikes"
                className="inline-block bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white/20 transition-all"
              >
                Rent a Bike
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Explore</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};
