import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center">
        
        {/* LOGO SECTION - FIXED PATH */}
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="logo.png" 
            alt="EAP Logo" 
            className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-105" 
            onError={(e) => { 
              console.error("Logo failed to load at:", e.target.src);
              // Fallback: If image fails, show a placeholder or just the text
            }} 
          />
          <div className="flex flex-col leading-none">
            <span className="text-lg md:text-xl font-poppins font-black tracking-tighter text-brandBlue uppercase">
              Eagles <span className="text-brandGold">Altura</span>
            </span>
            <span className="text-[9px] font-bold tracking-[0.3em] text-slate-400 uppercase">
              Properties
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map(link => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="font-poppins font-bold text-xs uppercase tracking-widest text-slate-700 hover:text-brandGold transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="bg-brandBlue text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider hover:bg-brandGold transition-all"
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-3xl text-brandBlue" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col space-y-4 md:hidden shadow-xl overflow-hidden"
          >
            {links.map(link => (
              <Link 
                key={link.name} 
                to={link.href} 
                onClick={() => setIsOpen(false)} 
                className="font-poppins font-bold uppercase text-sm tracking-widest text-brandBlue py-2 border-b border-slate-50 last:border-none"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;