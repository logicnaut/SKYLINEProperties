import React, { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../context/PropertyContext';
import { Search, SlidersHorizontal } from 'lucide-react';

const ListingPage = () => {
  const { properties } = useProperties();
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Modern Estate', 'Penthouse', 'Oceanfront', 'Modern Lodge'];
  
  const filteredProperties = filter === 'All' 
    ? properties 
    : properties.filter(p => p.type === filter);

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div className="mb-8 md:mb-0">
            <span className="text-gold-600 uppercase tracking-[0.4em] text-xs font-bold mb-2 block">Our Collection</span>
            <h1 className="text-5xl font-serif text-navy-900">Curated Portfolio</h1>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Street, City, Zip..." 
                  className="bg-white border border-slate-200 py-3 pl-12 pr-6 outline-none focus:border-gold-500 w-full md:w-64 transition-all"
                />
             </div>
             <button className="flex items-center gap-2 bg-navy-900 text-white px-6 py-3 uppercase text-[10px] font-bold tracking-[0.2em] hover:bg-gold-500 transition-colors">
                <SlidersHorizontal size={14} />
                Advanced Filters
             </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-4 mb-16 border-b border-slate-200 pb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full uppercase text-[10px] font-bold tracking-widest transition-all ${
                  filter === cat 
                  ? 'bg-gold-500 text-white' 
                  : 'bg-white text-slate-500 hover:text-gold-500'
                }`}
              >
                {cat}
              </button>
            ))}
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((prop, idx) => (
              <PropertyCard key={prop.id} property={prop} index={idx} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="font-serif text-2xl text-slate-400 italic">No properties matching your criteria in this region.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListingPage;
