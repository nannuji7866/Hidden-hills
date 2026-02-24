import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, Mail, Clock } from 'lucide-react';

export const HelpDesk = () => {
  return (
    <section className="py-24 px-6 bg-forest text-white overflow-hidden relative">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-burnt-orange/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-clay/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Support</span>
          <h2 className="text-4xl md:text-6xl mb-6">We’re Just a Call Away</h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            Need help with your booking or have questions about the local area? Our team is available to assist you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.a
            whileHover={{ y: -10 }}
            href="tel:+919876543210"
            className="glass-card bg-white/5 border-white/10 p-10 rounded-[2.5rem] text-center group"
          >
            <div className="w-16 h-16 bg-burnt-orange rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-2">Call Us</h4>
            <p className="text-stone-400 text-sm mb-6">Direct line for instant help</p>
            <span className="text-2xl font-display font-bold">+91 98765 43210</span>
          </motion.a>

          <motion.a
            whileHover={{ y: -10 }}
            href="https://wa.me/919876543210"
            className="glass-card bg-white/5 border-white/10 p-10 rounded-[2.5rem] text-center group"
          >
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-2">WhatsApp</h4>
            <p className="text-stone-400 text-sm mb-6">Chat with our local experts</p>
            <span className="text-2xl font-display font-bold">Message Now</span>
          </motion.a>

          <motion.div
            whileHover={{ y: -10 }}
            className="glass-card bg-white/5 border-white/10 p-10 rounded-[2.5rem] text-center group"
          >
            <div className="w-16 h-16 bg-clay rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-2">Availability</h4>
            <p className="text-stone-400 text-sm mb-6">When we are active</p>
            <span className="text-2xl font-display font-bold">08 AM - 10 PM</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
