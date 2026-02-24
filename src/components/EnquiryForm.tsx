import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';

export const EnquiryForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-beige">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Have Questions? <br /> Send an Enquiry</h2>
            <p className="text-forest/60 text-lg mb-12">
              Whether it's about a long stay, group booking, or custom bike tours, we're here to help you plan your perfect mountain story.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                  <Send className="w-6 h-6 text-burnt-orange" />
                </div>
                <div>
                  <h4 className="font-bold">Fast Response</h4>
                  <p className="text-stone-400 text-sm">We usually reply within 2 hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-8 md:p-12 rounded-[3rem]"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Full Name</label>
                        <input required type="text" className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 outline-none focus:border-burnt-orange transition-colors" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Phone Number</label>
                        <input required type="tel" className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 outline-none focus:border-burnt-orange transition-colors" placeholder="+91 00000 00000" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Email Address</label>
                      <input required type="email" className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 outline-none focus:border-burnt-orange transition-colors" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Type of Enquiry</label>
                      <select className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 outline-none focus:border-burnt-orange transition-colors appearance-none">
                        <option>Stay Booking</option>
                        <option>Campfire Experience</option>
                        <option>Bike Rental</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Your Message</label>
                      <textarea required rows={4} className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 outline-none focus:border-burnt-orange transition-colors resize-none" placeholder="How can we help you?"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-forest text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95">
                      Send Message
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-12 rounded-[3rem] text-center flex flex-col items-center justify-center min-h-[500px]"
                >
                  <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle className="w-12 h-12 text-emerald-500" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">Message Sent!</h3>
                  <p className="text-stone-500 leading-relaxed mb-8">
                    Thanks for reaching out! Our team will contact you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-burnt-orange font-bold uppercase tracking-widest text-sm border-b-2 border-burnt-orange pb-1"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
