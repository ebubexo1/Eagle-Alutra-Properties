import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <section id="home" className="relative h-screen flex items-center bg-brandBlue pt-20 overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80')] bg-cover bg-center" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.h1 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="text-5xl md:text-8xl font-black text-white leading-tight"
        >
          Where Real Estate <br /> 
          <span className="text-brandGold">Realities Are Birthed</span>
        </motion.h1>
        <p className="mt-6 text-slate-300 text-xl max-w-2xl border-l-4 border-brandGold pl-4">
          Securing your future through verified land ownership and strategic growth.
        </p>
        <div className="mt-10">
          <a href="#projects" className="px-8 py-4 bg-brandGold text-white font-bold rounded uppercase tracking-widest text-sm inline-block">
            Explore Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;