import React from 'react';
import { Landmark, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <Landmark className="text-gold-500 w-8 h-8" />
              <div className="flex flex-col">
                <span className="text-white text-xl font-serif tracking-widest uppercase">Skyline</span>
                <span className="text-gold-500 text-[10px] tracking-[0.3em] font-medium uppercase">Properties</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              The premier destination for the world's most luxurious residential properties. Where architecture meets lifestyle.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center rounded-full hover:border-gold-500 hover:text-gold-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center rounded-full hover:border-gold-500 hover:text-gold-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center rounded-full hover:border-gold-500 hover:text-gold-500 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-8 text-gold-500">Global Locations</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>New York City, NY</li>
              <li>Beverly Hills, CA</li>
              <li>Miami Beach, FL</li>
              <li>London, UK</li>
              <li>Dubai, UAE</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-8 text-gold-500">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/listings" className="hover:text-gold-500 transition-colors">Browse Portfolio</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-500 transition-colors">Visual Gallery</Link></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Cookie Choice</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-8 text-gold-500">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">Receive exclusive off-market listings and luxury insights.</p>
            <div className="flex border-b border-slate-700 pb-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent text-sm w-full outline-none"
              />
              <button className="text-gold-500 uppercase text-[10px] font-bold tracking-widest">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:row justify-between items-center text-slate-500 text-[10px] uppercase font-bold tracking-[0.2em]">
          <p>© 2024 Skyline Properties Global. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 flex gap-6">
              <span>Privacy Excellence</span>
              <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
