import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Architecture" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-gold-500 tracking-[0.4em] text-sm font-semibold uppercase mb-4 block">
            Redefining High-End Living
          </span>
          <h1 className="text-5xl md:text-8xl text-white font-serif leading-tight mb-6">
            Elegance <br /> 
            <span className="italic text-gold-500">Above All.</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl mb-10 font-light max-w-lg">
            A curated portfolio of the world's most prestigious residences. 
            Exclusivity, privacy, and architectural majesty in every detail.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/listings" className="luxury-btn group">
              View Collection
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="luxury-btn-outline group backdrop-blur-sm">
              Schedule a Viewing
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Stats overlay */}
      <div className="absolute bottom-0 right-0 hidden lg:flex bg-white/5 backdrop-blur-md border-t border-l border-white/10 p-12 gap-16">
        <div>
          <p className="text-gold-500 font-serif text-3xl mb-1">$4.2B+</p>
          <p className="text-slate-400 text-xs uppercase tracking-widest">Total Sales</p>
        </div>
        <div>
          <p className="text-gold-500 font-serif text-3xl mb-1">12+</p>
          <p className="text-slate-400 text-xs uppercase tracking-widest">Countries</p>
        </div>
        <div>
          <p className="text-gold-500 font-serif text-3xl mb-1">580</p>
          <p className="text-slate-400 text-xs uppercase tracking-widest">Active Listings</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
