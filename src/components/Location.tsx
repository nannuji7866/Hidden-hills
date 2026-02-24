import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Compass, Mountain } from 'lucide-react';

export const Location = () => {
  const attractions = [
    { name: 'Chaugan Ground', distance: '2.5 km', icon: <Compass className="w-4 h-4" /> },
    { name: 'Laxmi Narayan Temple', distance: '3.0 km', icon: <Mountain className="w-4 h-4" /> },
    { name: 'Chamera Lake', distance: '25 km', icon: <Navigation className="w-4 h-4" /> },
    { name: 'Khajjiar (Mini Switzerland)', distance: '22 km', icon: <Mountain className="w-4 h-4" /> },
  ];

  return (
    <section id="location" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-burnt-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Find Us</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">In the Heart of <br /> Chamba Valley</h2>
            
            <div className="flex items-start gap-4 mb-12">
              <div className="w-12 h-12 rounded-2xl bg-beige flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-burnt-orange" />
              </div>
              <div>
                <p className="text-lg font-medium mb-1">Hidden Hills Homestay</p>
                <p className="text-stone-500 leading-relaxed">
                  Village Upper Chamba, Near Old Bridge,<br />
                  Chamba, Himachal Pradesh 176310
                </p>
              </div>
            </div>

            <h4 className="text-sm uppercase tracking-widest font-bold mb-6 text-stone-400">Nearby Attractions</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {attractions.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-4 rounded-2xl bg-beige/50 border border-stone-100">
                  <div className="flex items-center gap-3">
                    <div className="text-burnt-orange">{item.icon}</div>
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <span className="text-[10px] font-bold text-stone-400">{item.distance}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
          >
            {/* Google Map Placeholder */}
            <div className="absolute inset-0 bg-stone-100 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-burnt-orange mx-auto mb-4 animate-bounce" />
                <p className="font-display font-bold text-xl mb-2">Google Maps View</p>
                <p className="text-stone-400 text-sm mb-6">Interactive map would be embedded here</p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  className="bg-forest text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs"
                >
                  Open in Maps
                </a>
              </div>
              {/* Simulated Map Background */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Map View"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
