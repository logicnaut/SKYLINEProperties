import React from "react";
import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?fm=jpg&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600607687940-4e524d54103e?fm=jpg&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?fm=jpg&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?fm=jpg&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?fm=jpg&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d216f5?fm=jpg&fit=crop&q=80&w=800",
];

function SafeImg({ src, alt, fallbackSrc, className }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        // evita loop infinito
        e.currentTarget.onerror = null;

        if (fallbackSrc && e.currentTarget.src !== fallbackSrc) {
          e.currentTarget.src = fallbackSrc;
          return;
        }

        // último fallback: remove imagem quebrada sem estragar o layout
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

const Gallery = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-600 uppercase tracking-[0.4em] text-xs font-bold mb-2 block">
            Visual Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-navy-900">
            Architectural Grandeur
          </h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative overflow-hidden group cursor-pointer"
            >
              <SafeImg
                src={img}
                fallbackSrc={images[(idx + 1) % images.length]}
                alt={`Gallery ${idx}`}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-gold-500 uppercase tracking-widest text-[10px] font-bold mb-1">
                    View Concept
                  </p>
                  <p className="text-white font-serif text-xl italic">
                    Modern Mastery
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
