import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiCheckBadge, HiShieldCheck, HiHomeModern } from 'react-icons/hi2';

const Home = () => {
  const stats = [
    { label: "Verified Acres", value: "50+" },
    { label: "Happy Clients", value: "1,00+" },
    { label: "Years Experience", value: "20+" },
  ];

  const features = [
    { 
      icon: <HiCheckBadge className="w-10 h-10" />, 
      title: "100% Verified", 
      desc: "Every plot is double-checked for legal titles and government approval." 
    },
    { 
      icon: <HiShieldCheck className="w-10 h-10" />, 
      title: "Secure Investment", 
      desc: "We ensure your land banking grows safely with documented market trends." 
    },
    { 
      icon: <HiHomeModern className="w-10 h-10" />, 
      title: "Strategic Locations", 
      desc: "Our properties are situated in high-growth corridors across Nigeria." 
    }
  ];

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-brandBlue overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black text-white leading-tight font-poppins"
          >
            Where Real Estate <br /> 
            <span className="text-brandGold">Realities Are Birthed</span>
          </motion.h1>
          
          <p className="mt-6 text-slate-300 text-lg md:text-xl max-w-2xl border-l-4 border-brandGold pl-4 font-poppins">
            Securing your future through verified land ownership and strategic growth in the heart of Nigeria.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/projects" className="px-8 py-4 bg-brandGold text-white font-bold rounded uppercase tracking-widest text-sm text-center transition-transform hover:scale-105">
              Explore Projects
            </Link>
            <Link to="/contact" className="px-8 py-4 border border-white text-white font-bold rounded uppercase tracking-widest text-sm text-center hover:bg-white hover:text-brandBlue transition-all">
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>

      {/* STATS STRIP - Adds credibility */}
      <section className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <span className="text-5xl font-black text-brandBlue">{stat.value}</span>
                <span className="text-slate-500 uppercase tracking-widest text-xs font-bold mt-2">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - Fills the page body */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-brandGold uppercase tracking-[0.3em] mb-3">The EAP Advantage</h2>
            <h3 className="text-3xl md:text-5xl font-black text-brandBlue">Why Choose Us?</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                <div className="text-brandGold mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h4 className="text-xl font-bold text-brandBlue mb-3 font-poppins">{f.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINI CALL TO ACTION */}
      <section className="py-20 bg-brandBlue text-center px-6">
        <h2 className="text-white text-2xl md:text-4xl font-bold mb-8">Ready to secure your piece of the earth?</h2>
        <Link to="/contact" className="px-10 py-4 bg-white text-brandBlue font-bold rounded-full uppercase tracking-widest text-sm hover:bg-brandGold hover:text-white transition-colors">
          Get Started Today
        </Link>
      </section>
    </div>
  );
};

export default Home;