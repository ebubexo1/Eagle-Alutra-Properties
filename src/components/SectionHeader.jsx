import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle, centered = false }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}
    >
      <h2 className="text-brandGold font-bold tracking-widest uppercase text-sm mb-2">
        {subtitle}
      </h2>
      <h3 className="text-3xl md:text-4xl font-black text-brandBlue leading-tight">
        {title}
      </h3>
      <div className={`h-1 w-20 bg-brandGold mt-4 ${centered ? 'mx-auto' : ''}`} />
    </motion.div>
  );
};

export default SectionHeader;