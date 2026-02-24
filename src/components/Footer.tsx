import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowUpRight, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="text-3xl font-display font-bold tracking-tighter mb-8 block">
              HIDDEN HILLS
            </Link>
            <p className="text-stone-400 max-w-sm leading-relaxed mb-10">
              More than a stay — it’s a mountain story. Experience the authentic Himalayan lifestyle in the heart of Chamba.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-burnt-orange transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-burnt-orange transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-burnt-orange transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-stone-500">Quick Links</h4>
            <ul className="space-y-4">
              {['About', 'Rooms', 'Campfire', 'Bikes', 'Gallery', 'Contact'].map(link => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase()}`} className="text-stone-300 hover:text-burnt-orange transition-colors flex items-center gap-2 group">
                    {link} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-stone-500">Contact</h4>
            <ul className="space-y-6">
              <li>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Call Us</p>
                <a href="tel:+919876543210" className="text-lg font-bold hover:text-burnt-orange transition-colors">+91 98765 43210</a>
              </li>
              <li>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Email</p>
                <a href="mailto:hello@hiddenhills.com" className="text-lg font-bold hover:text-burnt-orange transition-colors">hello@hiddenhills.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-xs text-stone-500 uppercase tracking-widest font-bold">
          <div className="flex items-center gap-2">
            © {currentYear} Hidden Hills Homestay. Made with <Heart className="w-3 h-3 text-burnt-orange fill-burnt-orange" /> in Chamba.
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
