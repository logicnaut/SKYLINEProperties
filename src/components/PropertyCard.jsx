import React from 'react';
import { motion } from 'framer-motion';
import { Bed, Bath, Move, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property, index }) => {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(property.price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
    >
      <Link to={`/property/${property.id}`} className="block overflow-hidden relative">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-navy-900/80 backdrop-blur-md text-white px-3 py-1 text-[10px] uppercase tracking-widest font-semibold flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse"></span>
          Exclusive Listing
        </div>
        <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="bg-white text-navy-900 px-6 py-2 uppercase text-xs tracking-widest font-bold">View Details</span>
        </div>
      </Link>

      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-gold-600 text-[10px] uppercase tracking-[0.2em] font-bold mb-1 block">
              {property.type}
            </span>
            <h3 className="text-2xl font-serif text-navy-900">{property.title}</h3>
          </div>
          <p className="text-xl font-serif text-navy-900">{formattedPrice}</p>
        </div>

        <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
          <MapPin size={16} className="text-gold-500" />
          <span className="truncate">{property.address}</span>
        </div>

        <div className="grid grid-cols-3 border-t border-slate-100 pt-6">
          <div className="flex flex-col items-center gap-1">
            <Bed size={18} className="text-slate-400" />
            <span className="text-xs font-semibold">{property.beds} Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-slate-100">
            <Bath size={18} className="text-slate-400" />
            <span className="text-xs font-semibold">{property.baths} Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Move size={18} className="text-slate-400" />
            <span className="text-xs font-semibold">{property.sqft.toLocaleString()} Sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
