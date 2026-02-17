import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { coreValues } from '../data/staticData';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title="About Eagles Altura Properties" subtitle="Our Identity" />
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p className="text-lg font-medium text-slate-900 italic">
              "The name Altura, meaning height, elevation, and growth, reflects our vision of building real estate opportunities that rise above uncertainty and deliver long-term value and sustainable growth."
            </p>
            <p>
              Eagles Altura Properties (EAP) is a Nigerian real estate development and land investment company committed to delivering secure, affordable, and value-driven property solutions across Nigeria.
            </p>
            
            <div className="bg-brandSlate p-6 border-l-4 border-brandBlue rounded-r-xl">
              <h4 className="font-bold text-brandBlue uppercase text-xs tracking-widest mb-2 font-poppins">Our Mission</h4>
              <p className="text-sm">To provide secure, well-documented land solutions by operating with integrity and professional excellence, while creating sustainable long-term value for individuals, families, investors, and communities.</p>
            </div>

            <div className="bg-brandSlate p-6 border-l-4 border-brandBlue rounded-r-xl">
              <h5 className="font-bold text-brandBlue uppercase text-xs tracking-widest mb-2 font-poppins">Our Vision</h5>
              <p className="text-sm">To become a trusted and leading real estate brand in Nigeria, recognized for transforming undeveloped land into secure, livable, and valuable estates, while restoring confidence in property ownership.</p>
            </div>

            <div className="bg-brandSlate p-6 border-l-4 border-brandBlue rounded-r-xl">
              <h6 className="font-bold text-brandBlue uppercase text-xs tracking-widest mb-2 font-poppins">What We Do</h6>
              <ul className="text-sm space-y-1 list-disc ml-4">
                <li>Land acquisition and development</li>
                <li>Sales of verified residential land estates</li>
                <li>Real estate investment advisory</li>
                <li>Structured estate planning and layout development</li>
              </ul>
              <p className="text-sm mt-4 italic">
                Our projects are carefully selected within high-potential growth corridors, ensuring that every investment is positioned for future appreciation and practical use.
              </p>
            </div>
          </div>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreValues.map((v, i) => (
              <div key={i} className="p-5 border border-slate-100 rounded-xl bg-brandSlate shadow-sm hover:shadow-md transition-shadow">
                <h5 className="font-bold text-brandGold mb-2 font-poppins">{v.title}</h5>
                <p className="text-sm text-slate-700 leading-snug">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;