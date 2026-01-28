import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProperties } from '../context/PropertyContext';
import LeadForm from '../components/LeadForm';
import { Bed, Bath, Move, MapPin, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const PropertyDetail = () => {
  const { id } = useParams();
  const { properties } = useProperties();
  const property = properties.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) return (
    <div className="h-screen flex items-center justify-center">
      <p className="text-navy-900 font-serif text-2xl">Property not found.</p>
    </div>
  );

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(property.price);

  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <Link to="/listings" className="inline-flex items-center gap-2 text-slate-500 hover:text-gold-500 text-xs uppercase tracking-widest font-bold mb-12 transition-colors">
          <ArrowLeft size={16} />
          Return to Collection
        </Link>

        {/* Hero Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 h-[400px] md:h-[600px] gap-4 mb-20 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-2 md:row-span-2 overflow-hidden"
          >
            <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden md:block overflow-hidden"
          >
            <img src={property.images[1]} alt={property.title} className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden md:block overflow-hidden"
          >
            <img src={property.images[2]} alt={property.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <span className="text-gold-600 uppercase tracking-[0.4em] text-xs font-bold mb-2 block">{property.type}</span>
                <h1 className="text-5xl font-serif text-navy-900 mb-2">{property.title}</h1>
                <div className="flex items-center gap-2 text-slate-500">
                  <MapPin size={18} className="text-gold-500" />
                  <span className="text-lg">{property.address}</span>
                </div>
              </div>
              <div className="text-3xl font-serif text-navy-900">
                {formattedPrice}
              </div>
            </div>

            <div className="grid grid-cols-3 bg-white border border-slate-100 py-10 px-8 mb-12">
               <div className="text-center md:text-left">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Bedrooms</p>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                     <Bed className="text-gold-500" size={24} />
                     <span className="text-2xl font-serif text-navy-900">{property.beds}</span>
                  </div>
               </div>
               <div className="text-center md:text-left border-x border-slate-100 px-8">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Bathrooms</p>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                     <Bath className="text-gold-500" size={24} />
                     <span className="text-2xl font-serif text-navy-900">{property.baths}</span>
                  </div>
               </div>
               <div className="text-center md:text-left px-8">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Total Space</p>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                     <Move className="text-gold-500" size={24} />
                     <span className="text-2xl font-serif text-navy-900">{property.sqft.toLocaleString()} <span className="text-sm font-sans uppercase">Sqft</span></span>
                  </div>
               </div>
            </div>

            <div className="prose max-w-none text-slate-600 text-lg leading-relaxed mb-16">
               <h3 className="text-2xl font-serif text-navy-900 mb-4">The Narrative</h3>
               <p>{property.description}</p>
            </div>

            <div className="mb-16">
              <h3 className="text-2xl font-serif text-navy-900 mb-8 uppercase tracking-widest text-[14px] font-bold">Refined Amenities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-4 py-4 border-b border-slate-100">
                    <CheckCircle size={20} className="text-gold-500" />
                    <span className="text-slate-700 font-medium tracking-wide">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <LeadForm 
                title="Arrange Visit" 
                subtitle="Exclusive Access" 
              />
              <div className="mt-8 bg-slate-100 p-8">
                <p className="text-navy-900 font-serif text-lg mb-4">Dedicated Agent</p>
                <div className="flex items-center gap-4">
                   <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100" className="w-16 h-16 object-cover rounded-full" alt="Agent" />
                   <div>
                      <p className="font-bold text-sm uppercase tracking-widest">James Sterling</p>
                      <p className="text-xs text-gold-600 font-bold uppercase tracking-widest">Senior Director</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
