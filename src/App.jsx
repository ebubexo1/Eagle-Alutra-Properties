import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop'; // We will create this next
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const Footer = () => (
  <footer className="bg-brandBlue text-white py-12 px-6 text-center text-[10px] md:text-xs uppercase tracking-[0.2em] font-poppins">
    <p>&copy; {new Date().getFullYear()} EAGLES ALTURA PROPERTIES (EAP). All Rights Reserved.</p>
  </footer>
);

function App() {
  return (
    <Router>
      {/* Ensures page starts at top on every click */}
      <ScrollToTop /> 
      
      <div className="relative font-poppins text-slate-900 min-h-screen flex flex-col overflow-x-hidden">
        <Navbar />
        
        {/* flex-grow pushes the footer down if the page content is short */}
        <main className="flex-grow pt-20"> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;