import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const Footer = () => (
  <footer className="bg-brandBlue text-white py-12 text-center text-xs uppercase tracking-widest">
    <p>&copy; {new Date().getFullYear()} EAGLES ALTURA PROPERTIES (EAP). All Rights Reserved.</p>
  </footer>
);

function App() {
  return (
    <div className="relative font-sans text-slate-900 scroll-smooth">
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;