import React from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black text-brandBlue mb-6">Let's Talk Property</h2>
          <p className="text-slate-600 mb-10 leading-relaxed">
            Ready to secure your land? Our consultants are available to guide you through verification, site tours, and payment planning.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-brandGold/10 flex items-center justify-center rounded-lg text-brandGold text-2xl">
                <HiLocationMarker />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Office Location</p>
                <p className="font-bold text-brandBlue">Lagos, Nigeria</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-brandGold/10 flex items-center justify-center rounded-lg text-brandGold text-2xl">
                <HiPhone />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Call Us</p>
                <p className="font-bold text-brandBlue">+234 807 221 7552</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-brandGold/10 flex items-center justify-center rounded-lg text-brandGold text-2xl">
                <HiMail />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email Us</p>
                <p className="font-bold text-brandBlue">info@eaglesaltura.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-brandSlate p-8 rounded-3xl space-y-4 border border-slate-100 shadow-sm"
          onSubmit={(e) => e.preventDefault()}
        >
          <input type="text" placeholder="Full Name" className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-brandGold outline-none" required />
          <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-brandGold outline-none" required />
          <input type="tel" placeholder="Phone Number" className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-brandGold outline-none" required />
          <textarea placeholder="How can we help you?" rows="4" className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-brandGold outline-none resize-none" required></textarea>
          <button type="submit" className="w-full py-4 bg-brandBlue text-white font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all shadow-lg">
            Send Inquiry
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;