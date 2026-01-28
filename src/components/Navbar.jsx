import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Landmark } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-navy-900/95 py-4 shadow-2xl backdrop-blur-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <Landmark className="text-gold-500 w-8 h-8 group-hover:scale-110 transition-transform" />
          <div className="flex flex-col">
            <span className="text-white text-xl font-serif tracking-widest leading-none">SKYLINE</span>
            <span className="text-gold-500 text-[10px] tracking-[0.3em] font-medium leading-none mt-1 uppercase">Properties</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/listings" className="nav-link">Listings</NavLink>
          <NavLink to="/gallery" className="nav-link">Gallery</NavLink>
          <div className="h-4 w-[1px] bg-slate-700"></div>
          <Link to="/contact" className="px-6 py-2 border border-gold-500 text-gold-500 text-xs tracking-widest uppercase font-semibold hover:bg-gold-500 hover:text-white transition-all duration-300">
            Enquire
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-slate-800 p-8 space-y-6 flex flex-col items-center animate-in fade-in slide-in-from-top-4">
          <Link onClick={() => setIsMenuOpen(false)} to="/" className="text-xl text-white font-serif uppercase tracking-widest">Home</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/listings" className="text-xl text-white font-serif uppercase tracking-widest">Listings</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/gallery" className="text-xl text-white font-serif uppercase tracking-widest">Gallery</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/contact" className="luxury-btn w-full justify-center">Schedule a Viewing</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
