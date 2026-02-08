import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }} 
      className="bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col h-full"
    >
      <div className="relative h-64 bg-slate-200">
        <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-brandBlue text-white px-3 py-1 rounded text-xs font-bold uppercase">
          {project.status}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-brandGold font-bold text-xs uppercase tracking-widest mb-1">{project.location}</p>
        <h4 className="text-xl font-extrabold text-brandBlue mb-3">{project.name}</h4>
        <div className="flex justify-between text-sm text-slate-500 mb-4 pb-4 border-b font-medium">
          <span>Size: {project.size}</span>
          <span>Title: {project.title}</span>
        </div>
        
      </div>
    </motion.div>
  );
};

export default ProjectCard;