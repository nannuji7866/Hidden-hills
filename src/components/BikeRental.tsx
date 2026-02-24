import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BIKES } from '../constants';
import { Shield, Fuel, Clock, Upload, CreditCard } from 'lucide-react';

export const BikeRental = () => {
  const [selectedBike, setSelectedBike] = useState<string | null>(null);

  return (
    <section id="bikes" className="py-24 px-6 bg-beige">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Adventure Awaits</span>
            <h2 className="text-4xl md:text-6xl mb-6 leading-tight">Explore Chamba <br /> on Two Wheels</h2>
            <p className="text-forest/60 text-lg">
              The best way to experience the winding mountain roads and hidden trails is on a motorcycle. Choose your ride and start your journey.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-stone-100">
              <Shield className="w-4 h-4 text-burnt-orange" />
              <span className="text-xs font-bold uppercase tracking-widest">Helmet Included</span>
            </div>
          </div>
        </div>

        {/* Bike Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {BIKES.map((bike, index) => (
            <motion.div
              key={bike.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card rounded-[2.5rem] p-8 transition-all duration-500 cursor-pointer group ${selectedBike === bike.id ? 'ring-4 ring-burnt-orange' : 'hover:shadow-2xl'}`}
              onClick={() => setSelectedBike(bike.id)}
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-8 shadow-inner bg-stone-100">
                <img
                  src={bike.image}
                  alt={bike.model}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">{bike.model}</h3>
                  <div className="flex items-center gap-2 text-stone-400 text-xs uppercase tracking-widest font-bold">
                    <Fuel className="w-3 h-3" /> {bike.fuelPolicy}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-burnt-orange">₹{bike.price}</span>
                  <p className="text-[10px] uppercase tracking-widest text-stone-400">/ Day</p>
                </div>
              </div>
              <button className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest transition-all ${selectedBike === bike.id ? 'bg-burnt-orange text-white' : 'bg-forest text-white hover:bg-black'}`}>
                {selectedBike === bike.id ? 'Selected' : 'Book Now'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Rental Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-forest rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden"
        >
          {/* Decorative Element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-burnt-orange/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl mb-12 text-center">Reserve Your Ride</h3>
            <form className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-end">
              <div className="space-y-4">
                <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400">Pickup Date</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 outline-none focus:border-burnt-orange transition-colors" />
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400">Pickup Time</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-burnt-orange transition-colors appearance-none">
                  <option className="bg-forest">09:00 AM</option>
                  <option className="bg-forest">11:00 AM</option>
                  <option className="bg-forest">02:00 PM</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400">ID Proof (Aadhar/DL)</label>
                <button type="button" className="w-full bg-white/5 border border-white/10 border-dashed rounded-2xl px-6 py-4 flex items-center justify-center gap-3 hover:bg-white/10 transition-colors">
                  <Upload className="w-4 h-4 text-stone-400" />
                  <span className="text-sm">Upload ID</span>
                </button>
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400">Security Deposit</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input type="text" readOnly value="₹2000 (Refundable)" className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 outline-none text-stone-300" />
                </div>
              </div>
              <div className="md:col-span-2 lg:col-span-4 mt-8">
                <button className="w-full bg-burnt-orange py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-clay transition-all shadow-xl active:scale-95">
                  Confirm Rental Booking
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
