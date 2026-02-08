const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h4 className="text-xl font-black mb-6">
            EAGLES <span className="text-amber-500">ALTURA</span> PROPERTIES
          </h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Where Real Estate Realities Are Birthed. We are dedicated to providing 
            secure, affordable, and well-documented land solutions across Nigeria.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#home" className="hover:text-amber-500">Home</a></li>
            <li><a href="#about" className="hover:text-amber-500">About Us</a></li>
            <li><a href="#projects" className="hover:text-amber-500">Our Estates</a></li>
            <li><a href="#contact" className="hover:text-amber-500">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Legal</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li>Verified Documentation</li>
            <li>Transparency Policy</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs uppercase tracking-widest">
        &copy; {new Date().getFullYear()} EAGLES ALTURA PROPERTIES (EAP). All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;