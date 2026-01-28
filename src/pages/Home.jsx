import React from 'react';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import LeadForm from '../components/LeadForm';
import Gallery from '../components/Gallery';
import { useProperties } from '../context/PropertyContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const { properties } = useProperties();
  const featured = properties.slice(0, 3);

  return (
    <main>
      <Hero />
      
      {/* Featured Listings Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-gold-600 uppercase tracking-[0.4em] text-xs font-bold mb-2 block">Selective Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-serif text-navy-900">Premier Modern Residences</h2>
            </div>
            <Link to="/listings" className="hidden md:inline-block border-b-2 border-gold-500 pb-1 text-gold-500 uppercase tracking-widest text-xs font-bold hover:text-gold-600 hover:border-gold-600 transition-all">
              Explore All Listings
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((prop, idx) => (
              <PropertyCard key={prop.id} property={prop} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values Section */}
      <section className="py-24 bg-navy-900 overflow-hidden relative">
         {/* Decorative letters */}
         <div className="absolute top-1/2 left-0 transform -translate-y-1/2 text-[20vw] font-serif text-white opacity-[0.02] pointer-events-none select-none">
            S K Y L I N E
         </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=1200" 
                alt="Brand Ethos" 
                className="w-full shadow-3xl grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
            
            <div className="text-white">
              <span className="text-gold-500 uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Our Philosophie</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Beyond Real Estate, <br /> We Curate Legacy.</h2>
              <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed mb-10">
                At Skyline Properties, we believe that the luxury home is a masterwork of art. 
                Our team meticulously selects properties that offer more than just square footage 
                – we look for soul, craftsmanship, and a commitment to architectural excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-gold-500 text-lg font-serif mb-2">Exclusivity</h4>
                  <p className="text-sm text-slate-500">Access to unlisted inventory in global prime markets.</p>
                </div>
                <div>
                  <h4 className="text-gold-500 text-lg font-serif mb-2">Expertise</h4>
                  <p className="text-sm text-slate-500">Industry leading valuation and legal advisory.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Gallery />

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <div className="flex flex-col justify-center">
               <span className="text-gold-600 uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Private Consultation</span>
               <h2 className="text-4xl md:text-6xl font-serif text-navy-900 mb-8 leading-tight">Secure Your Vision of Elevated Living.</h2>
               <div className="space-y-8">
                  <div className="flex gap-4">
                     <span className="w-12 h-[1px] bg-gold-500 mt-3"></span>
                     <p className="text-slate-600 italic font-serif text-lg">"The skyline isn't a limit, it's a beginning. Let our team show you the height of modern luxury."</p>
                  </div>
                  <div className="flex flex-col gap-2 uppercase tracking-widest text-[10px] font-bold text-slate-400">
                     <p>Phone: +1 888 LUX SKYLINE</p>
                     <p>HQ: 10 Hudson Yards, Suite 40, NY</p>
                  </div>
               </div>
            </div>
            
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
