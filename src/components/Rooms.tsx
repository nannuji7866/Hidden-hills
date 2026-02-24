import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ROOMS } from '../constants';
import { CheckCircle2, Calendar, Users } from 'lucide-react';

export const Rooms = () => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  return (
    <section id="rooms" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Stay With Us</span>
          <h2 className="text-4xl md:text-6xl mb-6">Choose Your Retreat</h2>
          <p className="text-forest/60 max-w-2xl mx-auto text-lg">
            Each room is designed to bring you closer to nature while providing the comfort of a premium home.
          </p>
        </div>

        {/* Booking Bar */}
        <div className="glass-card rounded-3xl p-6 mb-16 -mt-8 relative z-10 max-w-5xl mx-auto grid md:grid-cols-4 gap-6 items-end">
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-2">Check-In</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-100 focus:ring-2 focus:ring-burnt-orange outline-none text-sm"
                onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-2">Check-Out</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-100 focus:ring-2 focus:ring-burnt-orange outline-none text-sm"
                onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-2">Guests</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <select 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-100 focus:ring-2 focus:ring-burnt-orange outline-none text-sm appearance-none"
                onChange={(e) => setBookingData({...bookingData, guests: parseInt(e.target.value)})}
              >
                {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
              </select>
            </div>
          </div>
          <button className="bg-forest text-white py-3.5 rounded-xl font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95">
            Check Availability
          </button>
        </div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ROOMS.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 shadow-lg">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                  <span className="text-forest font-bold">₹{room.price}</span>
                  <span className="text-stone-400 text-xs font-medium"> / night</span>
                </div>
              </div>
              <h3 className="text-2xl mb-4 group-hover:text-burnt-orange transition-colors">{room.name}</h3>
              <ul className="space-y-2 mb-8">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2 text-stone-500 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-burnt-orange" />
                    {amenity}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-2xl border-2 border-forest text-forest font-bold uppercase tracking-widest hover:bg-forest hover:text-white transition-all active:scale-95">
                Check Availability
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
