import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-beige">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Guest Stories</span>
          <h2 className="text-4xl md:text-6xl mb-6">What Our Guests Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-10 rounded-[2.5rem] relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-stone-100" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? 'text-burnt-orange fill-burnt-orange' : 'text-stone-200'}`}
                  />
                ))}
              </div>
              <p className="text-forest/80 italic leading-relaxed mb-8 relative z-10">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm">{review.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Verified Guest</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
