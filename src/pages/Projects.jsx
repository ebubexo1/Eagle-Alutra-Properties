import React from 'react';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/staticData';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-brandSlate">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="Our Premium Property Portfolio" 
          subtitle="Featured Estates" 
          centered={true}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;