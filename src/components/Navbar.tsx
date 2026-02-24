import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/about' },
    { name: 'Rooms', href: '/rooms' },
    { name: 'Campfire', href: '/campfire' },
    { name: 'Bikes', href: '/bikes' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  const navTextColor = (!isHome || isScrolled) ? 'text-forest' : 'text-white';
  const navBgColor = (!isHome || isScrolled) ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBgColor}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className={`text-2xl font-display font-bold tracking-tighter ${navTextColor}`}>
          HIDDEN HILLS
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium uppercase tracking-widest transition-colors hover:text-burnt-orange ${navTextColor} ${location.pathname === link.href ? 'text-burnt-orange' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/rooms"
            className="bg-burnt-orange text-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-clay transition-all hover:scale-105 active:scale-95"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 ${navTextColor}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-lg font-display font-medium hover:text-burnt-orange ${location.pathname === link.href ? 'text-burnt-orange' : 'text-forest'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/rooms"
                className="bg-burnt-orange text-white px-6 py-3 rounded-xl text-center font-bold uppercase tracking-widest"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Your Stay
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
