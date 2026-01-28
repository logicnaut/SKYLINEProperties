import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PropertyProvider } from './context/PropertyContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ListingPage from './pages/ListingPage';
import PropertyDetail from './pages/PropertyDetail';
import Gallery from './components/Gallery';

const App = () => {
  return (
    <PropertyProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/listings" element={<ListingPage />} />
              <Route path="/property/:id" element={<PropertyDetail />} />
              <Route path="/gallery" element={<div className="pt-24 min-h-screen bg-slate-50"><Gallery /></div>} />
              <Route path="/contact" element={<div className="pt-40 pb-20 max-w-3xl mx-auto px-6"><Home /></div>} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </PropertyProvider>
  );
};

export default App;
