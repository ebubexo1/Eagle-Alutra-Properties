import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { coreValues } from '../data/staticData';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title="About Eagles Altura Properties" subtitle="Our Identity" />
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p className="text-lg font-medium text-slate-900 italic">"The name Altura, meaning height, elevation, and growth, reflect our vision of building real estate opportunities that rise above uncertainty and deliver long term value, peace of mind sustainable growth"</p>
            <p>Eagles Altura Properties (EAP) is a Nigerian real estate development and land investment company committed to delivering secure, affordable, and value-driven property solutions across Nigeria.</p>
            <div className="bg-brandSlate p-6 border-l-4 border-brandBlue rounded-r-xl">
              <h4 className="font-bold text-brandBlue uppercase text-xs tracking-widest mb-2">Our Mission</h4>
              <p className="text-sm">To provide secure, well-documented land solutions by operating with integrity and professional excellence, while creating sustainable long-time values for individuals, families, investors, and communities.</p>
            </div>
            <div className="bg-brandSlate p-6 border-l-4 border-brandBlue rounded-r-xl">
              <h5 className="font-bold text-brandBlue uppercase text-xs tracking-widest mb-2">Our Vision</h5>
              <p className="text-sm">To become a trusted and leading real estate brand in Nigeria, recognized for transforming undeveloped land into secure, livable, and valuable estate, while restoring confidence in propety ownership.</p>
            </div>
            <div className="bg-brandSlate p-6 border-l-4 border-brandBlue rounded-r-xl">
              <h6 className="font-bold text-brandBlue uppercase text-xs tracking-widest mb-2">What We Do</h6>
              <p className="text-sm">
                Eagle Aultura Properties specializes in:
                .Land acquisition and development <br />
                .Sales of verified residential land estates <br />
                .Real estate investment advisory <br />
                .Structured estate planning and layout development <br />

                <br />Our projects are carefully selected within high-potentail growth corridors, ensuring that every investment is positioned for future appreciation and pratical use
                .</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {coreValues.map((v, i) => (
              <div key={i} className="p-5 border border-slate-100 rounded-xl bg-brandSlate shadow-sm">
                <h5 className="font-bold text-brandGold mb-2">{v.title}</h5>
                <p className="text-sm text-slate-1000 whitespace-pre-line">{v.desc}</p>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;